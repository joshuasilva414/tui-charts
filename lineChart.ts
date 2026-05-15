import {
  RGBA,
  type ColorInput,
  type OptimizedBuffer,
  type RenderContext,
  parseColor,
} from "@opentui/core";
import { h } from "@opentui/core";
import { ChartRenderable, type ChartOptions } from "./chart";

/** Resolved horizontal value: numbers scale by range; strings use unique-label spacing. */
export type LineChartX = number | string;

export interface LineChartOptions<
  DataPointType = unknown,
> extends ChartOptions {
  foregroundColor?: ColorInput;
  data: DataPointType[];
  /** Horizontal value; omit to read `datum.x` when present. */
  x?: (datum: DataPointType) => LineChartX;
  /** Vertical numeric value; omit to read `datum.y` when present. */
  y?: (datum: DataPointType) => number;
}

function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  if (inMax === inMin) {
    return (outMin + outMax) / 2;
  }
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
}

function stableKey(x: LineChartX): string {
  return typeof x === "number" ? `\0n\0${x}` : `\0s\0${x}`;
}

function defaultResolveX(datum: unknown): LineChartX {
  if (datum !== null && typeof datum === "object" && "x" in datum) {
    const v = (datum as { x: unknown }).x;
    if (typeof v === "number" && Number.isFinite(v)) return v;
    if (typeof v === "string") return v;
  }
  throw new TypeError(
    "LineChart: set options.x(datum) or use data points with .x as number | string",
  );
}

function defaultResolveY(datum: unknown): number {
  if (datum !== null && typeof datum === "object" && "y" in datum) {
    const v = (datum as { y: unknown }).y;
    if (typeof v === "number" && Number.isFinite(v)) return v;
  }
  throw new TypeError(
    "LineChart: set options.y(datum) or use data points with numeric .y",
  );
}

function allNumericX(xs: LineChartX[]): xs is number[] {
  return xs.every((v) => typeof v === "number");
}

export class LineChartRenderable<
  DataPointType = unknown,
> extends ChartRenderable<LineChartOptions<DataPointType>> {
  constructor(ctx: RenderContext, options: LineChartOptions<DataPointType>) {
    super(ctx, options);
  }

  // protected override renderSelf(buffer: OptimizedBuffer): void {
  //   super.renderSelf(buffer);

  //   const { data } = this.options;
  //   const w = buffer.width;
  //   const h = buffer.height;
  //   if (w <= 0 || h <= 0 || data.length === 0) {
  //     return;
  //   }

  //   const getX = this.options.x ?? defaultResolveX;
  //   const getY = this.options.y ?? defaultResolveY;

  //   const xs: LineChartX[] = [];
  //   const ys: number[] = [];
  //   for (const d of data) {
  //     xs.push(getX(d));
  //     ys.push(getY(d));
  //   }

  //   let minY = ys[0]!;
  //   let maxY = ys[0]!;
  //   for (let i = 1; i < ys.length; i++) {
  //     const y = ys[i]!;
  //     minY = Math.min(minY, y);
  //     maxY = Math.max(maxY, y);
  //   }

  //   let xToColumn: (xv: LineChartX) => number;

  //   if (allNumericX(xs)) {
  //     let minX = xs[0]!;
  //     let maxX = xs[0]!;
  //     for (let i = 1; i < xs.length; i++) {
  //       const x = xs[i]!;
  //       minX = Math.min(minX, x);
  //       maxX = Math.max(maxX, x);
  //     }
  //     xToColumn = (xv) =>
  //       Math.round(mapRange(xv as number, minX, maxX, 0, w - 1));
  //   } else {
  //     const indexByKey = new Map<string, number>();
  //     let next = 0;
  //     for (const xv of xs) {
  //       const key = stableKey(xv);
  //       if (!indexByKey.has(key)) {
  //         indexByKey.set(key, next++);
  //       }
  //     }
  //     const n = indexByKey.size;
  //     const hi = Math.max(0, n - 1);
  //     xToColumn = (xv) => {
  //       const idx = indexByKey.get(stableKey(xv)) ?? 0;
  //       return Math.round(mapRange(idx, 0, hi, 0, w - 1));
  //     };
  //   }

  //   const fg = parseColor(
  //     this.options.foregroundColor || RGBA.defaultForeground(),
  //   );
  //   const bg = parseColor(
  //     this.options.backgroundColor || RGBA.defaultBackground(),
  //   );

  //   const dot = "•";

  //   for (let i = 0; i < data.length; i++) {
  //     const sx = xToColumn(xs[i]!);
  //     const sy = Math.round(mapRange(ys[i]!, minY, maxY, h - 1, 0));
  //     const x = Math.max(0, Math.min(w - 1, sx));
  //     const y = Math.max(0, Math.min(h - 1, sy));
  //     buffer.setCell(x, y, dot, fg, bg);
  //   }
  // }
}

export function LineChart<DataPointType = unknown>(
  props: LineChartOptions<DataPointType>,
) {
  return h(LineChartRenderable<DataPointType>, props);
}
