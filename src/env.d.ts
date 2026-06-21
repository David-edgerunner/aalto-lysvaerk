/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare module 'splitting' {
  export interface SplittingResult {
    words?: HTMLElement[];
    chars?: HTMLElement[];
  }

  export default function Splitting(options: {
    target: HTMLElement;
    by?: string;
  }): SplittingResult[];
}
