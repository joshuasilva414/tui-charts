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
    width: 20,
    height: 10,
    backgroundColor: "#5409FF",
    foregroundColor: "#EBFF98",
    borderStyle: "double",
    data: [
      { x: 0, y: 0 },
      { x: 4, y: 8 },
      { x: 8, y: 2 },
      { x: 10, y: 4 },
    ],
  }),
);

renderer.start();
