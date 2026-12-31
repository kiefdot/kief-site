declare module "page-flip" {
  export class PageFlip {
    constructor(el: HTMLElement, settings: Record<string, unknown>);
    loadFromHTML(pages: HTMLElement[]): void;
    on(event: "flip" | "changeState" | "changeOrientation", fn: (e: { data: unknown }) => void): this;
    getOrientation(): "portrait" | "landscape";
    flipNext(): void;
    flipPrev(): void;
    update(): void;
    destroy(): void;
  }
}
