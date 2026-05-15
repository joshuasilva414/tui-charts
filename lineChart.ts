import {
  RGBA,
  type ColorInput,
  type OptimizedBuffer,
  type RenderContext,
  parseColor,
} from "@opentui/core";
import { h } from "@opentui/core";
import { ChartRenderable, type ChartOptions } from "./chart";

export interface LineChartOptions<DataPointType> extends ChartOptions {
  foregroundColor?: ColorInput;
  data: DataPointType[];
}

export class LineChartRenderable<DataPointType> extends ChartRenderable<
  LineChartOptions<DataPointType>
> {
  constructor(ctx: RenderContext, options: LineChartOptions<DataPointType>) {
    super(ctx, options);
  }

  protected override renderSelf(buffer: OptimizedBuffer): void {
    super.renderSelf(buffer);

    buffer.drawText(
      "Line Chart",
      10,
      10,
      parseColor(this.options.foregroundColor || RGBA.defaultForeground()),
    );
  }
}

export function LineChart<DataPointType>(
  props: LineChartOptions<DataPointType>,
) {
  return h(LineChartRenderable<DataPointType>, props);
}
