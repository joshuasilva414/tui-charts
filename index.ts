import { createCliRenderer, Text, Box, FrameBufferRenderable, RGBA } from "@opentui/core";

const renderer = await createCliRenderer({
    exitOnCtrlC: true,
});

const CHART_WIDTH = 50;
const CHART_HEIGHT = 20;

const canvas = new FrameBufferRenderable(renderer, {
    id: "chart",
    width: CHART_WIDTH,
    height: CHART_HEIGHT,
});

// Line experiment
for (let i = 0; i < Math.min(CHART_WIDTH, CHART_HEIGHT); i++) {
    canvas.frameBuffer.setCell(i, i, "▀", RGBA.fromHex("#FF0000"), RGBA.fromHex("#0000FF"));
}

renderer.root.add(Box({
    width: CHART_WIDTH,
    height: CHART_HEIGHT,
}, canvas));