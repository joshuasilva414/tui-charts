#!/usr/bin/env bun
import {
  createCliRenderer,
  Box,
  FrameBufferRenderable,
  RGBA,
} from "@opentui/core";
import { LineChart } from "./lineChart.ts";

const renderer = await createCliRenderer({
  exitOnCtrlC: true,
});

renderer.root.add(
  LineChart({
    width: 10,
    height: 5,
    backgroundColor: "#5409FF",
    foregroundColor: "#EBFF98",
    data: [
      { x: 0, y: 0 },
      { x: 4, y: 4 },
      { x: 8, y: 8 },
    ],
  }),
);

renderer.start();
