const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const electronExe = path.join(root, "node_modules", "electron", "dist", process.platform === "win32" ? "electron.exe" : "electron");
const debugPort = 9339;
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "live2d-pet-e2e-"));
const failures = [];

function expect(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function waitForExit(child, timeoutMs = 3000) {
  if (child.exitCode !== null) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const timeout = setTimeout(resolve, timeoutMs);
    child.once("exit", () => {
      clearTimeout(timeout);
      resolve();
    });
  });
}

function approximatelyEqual(actual, expected, tolerance = 2) {
  return Math.abs(actual - expected) <= tolerance;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`GET ${url} failed: ${response.status}`);
  }
  return response.json();
}

async function waitForDebugTarget() {
  const startedAt = Date.now();
  while (Date.now() - startedAt < 15000) {
    try {
      const targets = await fetchJson(`http://127.0.0.1:${debugPort}/json`);
      const target = targets.find((entry) => entry.type === "page" && entry.webSocketDebuggerUrl);
      if (target) {
        return target;
      }
    } catch {
      // Electron may still be starting.
    }
    await delay(250);
  }
  throw new Error("Timed out waiting for Electron debug target.");
}

function createCdpClient(socketUrl) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(socketUrl);
    let nextId = 1;
    const pending = new Map();

    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (!message.id) {
        return;
      }
      const request = pending.get(message.id);
      if (!request) {
        return;
      }
      pending.delete(message.id);
      if (message.error) {
        request.reject(new Error(`${request.method} failed: ${message.error.message}`));
      } else {
        request.resolve(message.result);
      }
    });

    socket.addEventListener("error", () => reject(new Error("Unable to connect to Electron debug WebSocket.")), { once: true });
    socket.addEventListener("open", () => {
      resolve({
        call(method, params = {}) {
          const id = nextId;
          nextId += 1;
          socket.send(JSON.stringify({ id, method, params }));
          return new Promise((requestResolve, requestReject) => {
            pending.set(id, { method, resolve: requestResolve, reject: requestReject });
          });
        },
        close() {
          socket.close();
        }
      });
    }, { once: true });
  });
}

async function evaluate(client, expression, awaitPromise = true) {
  const result = await client.call("Runtime.evaluate", {
    expression,
    awaitPromise,
    returnByValue: true
  });
  if (result.exceptionDetails) {
    const details = result.exceptionDetails;
    const exception = details.exception?.description || details.exception?.value || details.text;
    throw new Error(`Evaluation failed: ${exception}`);
  }
  return result.result.value;
}

async function waitFor(client, expression, timeoutMs = 10000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    const value = await evaluate(client, expression);
    if (value) {
      return value;
    }
    await delay(200);
  }
  throw new Error(`Timed out waiting for expression: ${expression}`);
}

async function main() {
  expect(fs.existsSync(electronExe), `Electron executable not found: ${electronExe}`);
  if (failures.length > 0) {
    throw new Error(failures.join("\n"));
  }

  const child = spawn(electronExe, [".", `--remote-debugging-port=${debugPort}`, `--user-data-dir=${userDataDir}`], {
    cwd: root,
    env: {
      ...process.env,
      PET_E2E: "1"
    },
    stdio: ["ignore", "pipe", "pipe"]
  });

  let stderr = "";
  child.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  let client;
  try {
    const target = await waitForDebugTarget();
    client = await createCdpClient(target.webSocketDebuggerUrl);
    await client.call("Runtime.enable");

    await waitFor(client, "document.querySelector('#pet-canvas')?.dataset.petLoaded === 'true'");
    const initial = await evaluate(client, "({ debug: window.__PET_DEBUG__, size: { width: window.innerWidth, height: window.innerHeight }, hasTestApi: Boolean(window.petTestAPI) })");
    expect(initial.hasTestApi === true, "petTestAPI should be available in PET_E2E mode.");
    expect(initial.debug?.loaded === true, "Pet debug state should report loaded=true.");
    expect(initial.debug?.imageComplete === true, "Pet images should finish loading.");
    expect(
      approximatelyEqual(initial.size.width, 380) && approximatelyEqual(initial.size.height, 360),
      `Compact window expected about 380x360, got ${initial.size.width}x${initial.size.height}.`
    );

    expect(await evaluate(client, "window.petTestAPI.sendUtilityAction('toggle-cultivation')"), "toggle-cultivation e2e action should be accepted.");
    await waitFor(client, "window.__PET_DEBUG__?.cultivation?.visible === true");
    const expanded = await evaluate(client, "({ debug: window.__PET_DEBUG__, size: { width: window.innerWidth, height: window.innerHeight } })");
    expect(expanded.debug?.cultivation?.visible === true, "Cultivation panel should be visible after toggle.");
    expect(
      approximatelyEqual(expanded.size.width, 1020) && approximatelyEqual(expanded.size.height, 492),
      `Expanded window expected about 1020x492, got ${expanded.size.width}x${expanded.size.height}.`
    );

    expect(await evaluate(client, "window.petTestAPI.sendUtilityAction('open-gm')"), "open-gm e2e action should be accepted.");
    await waitFor(client, "window.__PET_DEBUG__?.cultivation?.dialog === 'gm'");
    await waitFor(client, "Boolean(document.querySelector('.cult-dialog-gm .cult-gm-input, .cult-dialog-gm .cult-gm-actions'))");
    const needsPassword = await evaluate(client, "Boolean(document.querySelector('.cult-dialog-gm .cult-gm-input'))");
    if (needsPassword) {
      await evaluate(client, `(() => {
        const input = document.querySelector('.cult-dialog-gm .cult-gm-input');
        input.value = 'QAQ1887415157';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        document.querySelector('.cult-dialog-gm .cult-gm-password button').click();
        return true;
      })()`);
    }
    await waitFor(client, "window.__PET_DEBUG__?.cultivation?.state && document.querySelector('.cult-gm-actions')", 5000);
    expect(await evaluate(client, "Boolean(document.querySelector('.cult-gm-actions'))"), "GM action buttons should render after password verification.");

    const goldBefore = await evaluate(client, "window.__PET_DEBUG__?.cultivation?.state?.gold ?? 0");
    await evaluate(client, "document.querySelector('.cult-gm-actions button')?.click()");
    await waitFor(client, `window.__PET_DEBUG__?.cultivation?.state?.gold >= ${goldBefore + 1000}`, 5000);

    if (failures.length > 0) {
      throw new Error(failures.join("\n"));
    }

    console.log("Electron runtime verification passed: pet load, cultivation toggle, GM auth, and window sizing are working.");
  } finally {
    client?.close();
    child.kill();
    await waitForExit(child);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Windows can keep Electron's temporary profile locked briefly after process exit.
    }
    if (stderr.trim()) {
      const relevant = stderr.split(/\r?\n/).filter((line) => !line.includes("DevTools listening")).slice(0, 8);
      if (relevant.length > 0) {
        console.warn(relevant.join("\n"));
      }
    }
  }
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
