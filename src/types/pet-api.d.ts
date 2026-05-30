export {};

type PetUtilityAction =
  | "toggle-cultivation"
  | "toggle-achievements"
  | "random-expression"
  | "reset-cultivation"
  | "open-gm"
  | "open-story";

type WindowLayout = "compact" | "expanded";

declare global {
  interface Window {
    petAPI: {
      getCursorPoint(): Promise<{ x: number; y: number }>;
      moveWindow(dx: number, dy: number): Promise<boolean>;
      setWindowLayout(layout: WindowLayout): Promise<boolean>;
      showMenu(): Promise<void>;
      notify(options: { title: string; body: string }): Promise<boolean>;
      onUtilityAction(listener: (action: PetUtilityAction) => void): () => void;
      quit(): Promise<void>;
    };
    petTestAPI?: {
      sendUtilityAction(action: PetUtilityAction): Promise<boolean>;
    };
  }
}
