import {
    FrameBufferRenderable,
    type RenderContext,
    type OptimizedBuffer,
    type FrameBufferOptions,
    Renderable,
    RGBA,
} from "@opentui/core";

export abstract class ChartRenderable<T extends ChartOptions=ChartOptions> extends FrameBufferRenderable {
    options: T;
    constructor(ctx: RenderContext, options: T) {
        super(ctx, options);
        this.options = options;
    }

    protected override renderSelf(buffer: OptimizedBuffer): void {
        buffer.clear(this.options.backgroundColor);
    }
}

export interface ChartOptions extends FrameBufferOptions{
    backgroundColor?: RGBA
}