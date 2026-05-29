declare module "animejs" {
  export function animate(
    targets: string | Element | Element[] | NodeList | null,
    parameters: Record<string, unknown>,
    options?: Record<string, unknown>
  ): { remove: () => void };

  export function stagger(
    value: number | number[],
    options?: Record<string, unknown>
  ): (index: number, total: number) => number;

  export function createTimeline(
    options?: Record<string, unknown>
  ): {
    add: (targets: string | Element | Element[], parameters: Record<string, unknown>, options?: Record<string, unknown>) => unknown;
    play: () => void;
    pause: () => void;
    remove: () => void;
  };

  export const utils: {
    random: (min: number, max: number) => number;
    snap: (snapTo: number) => (value: number) => number;
  };
}
