// Minimal types for the Kiro Crew SDK, which the host provides at runtime.
declare module '@kirocrew/app-sdk' {
  export function useChatLauncher(): (opts?: { agent?: string; message?: string }) => void;
  export function useNotify(): (text: string, opts?: unknown) => void;
}
