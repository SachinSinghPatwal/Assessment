export interface GenerateOptions {
  variant?:
    | "ui"
    | "text"
    | "small-text"
    | "image"
    | "auto"
    | "transform"
    | "generation"
    | "scan"
    | "analyze";
  mode?: "skeleton" | "skeleton-texts";
  delay?: number;
  build?: number;
}

export interface GenerateRun {
  finished: Promise<void>;
  cancel: () => void;
}

export function generate(el: Element, options?: GenerateOptions): GenerateRun;
