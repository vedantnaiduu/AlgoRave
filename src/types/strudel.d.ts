/**
 * Type declarations for @strudel/web
 * Strudel is a live coding music library based on TidalCycles
 */

declare module '@strudel/web' {
  export interface InitOptions {
    prebake?: () => Promise<void> | void;
  }

  /**
   * Initialize Strudel with optional configuration
   */
  export function initStrudel(options?: InitOptions): Promise<void>;

  /**
   * Evaluate Strudel code and start playing
   */
  export function evaluate(code: string): Promise<void>;

  /**
   * Stop all playback (silence)
   */
  export function hush(): void;

  /**
   * Load sample banks from URLs
   */
  export function samples(url: string): void;
}


