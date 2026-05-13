import { RGBA, type OptimizedBuffer, type RenderContext} from "@opentui/core";
import {h} from "@opentui/core";
import { ChartRenderable, type ChartOptions } from "./chart";

export interface LineChartOptions extends ChartOptions {
    foregroundColor?: RGBA
}

export class LineChartRenderable extends ChartRenderable<LineChartOptions> {
    constructor(ctx: RenderContext, options: LineChartOptions) {
        super(ctx, options)
    }

    protected override renderSelf(buffer: OptimizedBuffer): void {
        super.renderSelf(buffer);
        buffer.drawText("hello, world", 0, 0, this.options.foregroundColor || RGBA.defaultForeground())
    }
}

export function LineChart(props: LineChartOptions) {
  return h(LineChartRenderable, props);
};