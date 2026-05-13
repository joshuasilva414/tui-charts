#!/usr/bin/env bun
import { createCliRenderer, Box, FrameBufferRenderable, RGBA } from "@opentui/core";
import { LineChart } from "./lineChart.ts";

const renderer = await createCliRenderer({
    exitOnCtrlC: true,
});

renderer.root.add(LineChart({
    width: 50,
    height: 20
}));

renderer.start();