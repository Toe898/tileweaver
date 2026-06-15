/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ResolutionPreset = 128 | 256 | 512;

export interface TileTheme {
  id: string;
  name: string;
  description: string;
  fillColor: string;
  borderColor: string;
  patternType: "noise" | "dots" | "grid" | "cracks" | "stripes";
  borderWidthPercent: number; // 5 to 40
  borderGlow: boolean;
  noiseAmount: number; // 0 to 100
}

export interface AutoTileUnit {
  id: number;
  name: string;
  filename: string;
  // Directions we connect to (neighbor presence)
  // If true, neighbor is EXPECTED here
  connects: {
    top: boolean;
    right: boolean;
    bottom: boolean;
    left: boolean;
    top_left?: boolean;
    top_right?: boolean;
    bottom_left?: boolean;
    bottom_right?: boolean;
  };
  canvas?: HTMLCanvasElement;
  dataUrl: string;
}

export interface CustomFileMapping {
  id: number;
  customName: string;
}
