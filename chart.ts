import {
  FrameBufferRenderable,
  type RenderContext,
  type OptimizedBuffer,
  type FrameBufferOptions,
  Renderable,
  type ColorInput,
  RGBA,
  parseColor,
  BoxRenderable,
  type BoxOptions,
  FrameBuffer,
} from "@opentui/core";

export abstract class ChartRenderable<
  T extends ChartOptions = ChartOptions,
> extends BoxRenderable {
  private chart: FrameBufferRenderable;
  options: T;
  constructor(ctx: RenderContext, options: T) {
    super(ctx, {
      flexDirection: "column",
      alignItems: "stretch",
      justifyContent: "stretch",
      ...options,
    });
    this.options = options;

    this.chart = new FrameBufferRenderable(this.ctx, {
      width: this.width - 2,
      height: this.height - 2,
    });

    this.renderChart();
    this.add(this.chart);
  }

  protected override renderSelf(buffer: OptimizedBuffer): void {
    super.renderSelf(buffer);
    // this.renderChart();
  }

  protected renderChart() {
    this.chart.frameBuffer.setCell(
      0,
      0,
      "•",
      RGBA.defaultForeground(),
      RGBA.defaultBackground(),
    );
  }
}

export interface ChartOptions extends BoxOptions {
  backgroundColor?: ColorInput;
}
