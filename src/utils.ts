/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AutoTileUnit, TileTheme } from "./types";

// Helper functions to retrieve source texture slot based on surrounding connections for each of the 4 quadrants
export function getTLSource(top: boolean, left: boolean, top_left: boolean): "center" | "innerCorner" | "left" | "top" | "outerCorner" {
  if (top && left) {
    return top_left ? "center" : "innerCorner";
  } else if (top && !left) {
    return "left";
  } else if (!top && left) {
    return "top";
  } else {
    return "outerCorner";
  }
}

export function getTRSource(top: boolean, right: boolean, top_right: boolean): "center" | "innerCorner" | "right" | "top" | "outerCorner" {
  if (top && right) {
    return top_right ? "center" : "innerCorner";
  } else if (top && !right) {
    return "right";
  } else if (!top && right) {
    return "top";
  } else {
    return "outerCorner";
  }
}

export function getBLSource(bottom: boolean, left: boolean, bottom_left: boolean): "center" | "innerCorner" | "left" | "bottom" | "outerCorner" {
  if (bottom && left) {
    return bottom_left ? "center" : "innerCorner";
  } else if (bottom && !left) {
    return "left";
  } else if (!bottom && left) {
    return "bottom";
  } else {
    return "outerCorner";
  }
}

export function getBRSource(bottom: boolean, right: boolean, bottom_right: boolean): "center" | "innerCorner" | "right" | "bottom" | "outerCorner" {
  if (bottom && right) {
    return bottom_right ? "center" : "innerCorner";
  } else if (bottom && !right) {
    return "right";
  } else if (!bottom && right) {
    return "bottom";
  } else {
    return "outerCorner";
  }
}

// Full 51 configurations list for Unity 8-way Rule Tile autotiling
export const AUTOTILE_METADATAList = [
  // 1. Cardinal and Single Tiles (7 tiles: 0 to 6)
  { id: 0, name: "isolated", key: "Isolated", connects: { top: false, right: false, bottom: false, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 1, name: "top_only", key: "TopOnly", connects: { top: true, right: false, bottom: false, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 2, name: "right_only", key: "RightOnly", connects: { top: false, right: true, bottom: false, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 3, name: "bottom_only", key: "BottomOnly", connects: { top: false, right: false, bottom: true, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 4, name: "left_only", key: "LeftOnly", connects: { top: false, right: false, bottom: false, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 5, name: "vertical_corridor", key: "VerticalCorridor", connects: { top: true, right: false, bottom: true, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 6, name: "horizontal_corridor", key: "HorizontalCorridor", connects: { top: false, right: true, bottom: false, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },

  // 2. Corners (TR, BR, BL, TL) - each with solid/open diagonals (8 tiles: 7 to 14)
  { id: 7, name: "corner_tr_open", key: "Corner_TR_Open", connects: { top: true, right: true, bottom: false, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 8, name: "corner_tr_solid", key: "Corner_TR_Solid", connects: { top: true, right: true, bottom: false, left: false, top_left: false, top_right: true, bottom_left: false, bottom_right: false } },
  { id: 9, name: "corner_br_open", key: "Corner_BR_Open", connects: { top: false, right: true, bottom: true, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 10, name: "corner_br_solid", key: "Corner_BR_Solid", connects: { top: false, right: true, bottom: true, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: true } },
  { id: 11, name: "corner_bl_open", key: "Corner_BL_Open", connects: { top: false, right: false, bottom: true, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 12, name: "corner_bl_solid", key: "Corner_BL_Solid", connects: { top: false, right: false, bottom: true, left: true, top_left: false, top_right: false, bottom_left: true, bottom_right: false } },
  { id: 13, name: "corner_tl_open", key: "Corner_TL_Open", connects: { top: true, right: false, bottom: false, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 14, name: "corner_tl_solid", key: "Corner_TL_Solid", connects: { top: true, right: false, bottom: false, left: true, top_left: true, top_right: false, bottom_left: false, bottom_right: false } },

  // 3. T-Junctions (Open Left/Bottom/Right/Top) - each with 4 diagonal combinations (16 tiles: 15 to 30)
  // Top, Right, Bottom connected (Open Left). Diagonals TR and BR.
  { id: 15, name: "t_open_left_d00", key: "T_OpenLeft_d00", connects: { top: true, right: true, bottom: true, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 16, name: "t_open_left_d10", key: "T_OpenLeft_d10", connects: { top: true, right: true, bottom: true, left: false, top_left: false, top_right: true, bottom_left: false, bottom_right: false } },
  { id: 17, name: "t_open_left_d01", key: "T_OpenLeft_d01", connects: { top: true, right: true, bottom: true, left: false, top_left: false, top_right: false, bottom_left: false, bottom_right: true } },
  { id: 18, name: "t_open_left_d11", key: "T_OpenLeft_d11", connects: { top: true, right: true, bottom: true, left: false, top_left: false, top_right: true, bottom_left: false, bottom_right: true } },

  // Top, Right, Left connected (Open Bottom). Diagonals TL and TR.
  { id: 19, name: "t_open_bottom_d00", key: "T_OpenBottom_d00", connects: { top: true, right: true, bottom: false, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 20, name: "t_open_bottom_d10", key: "T_OpenBottom_d10", connects: { top: true, right: true, bottom: false, left: true, top_left: true, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 21, name: "t_open_bottom_d01", key: "T_OpenBottom_d01", connects: { top: true, right: true, bottom: false, left: true, top_left: false, top_right: true, bottom_left: false, bottom_right: false } },
  { id: 22, name: "t_open_bottom_d11", key: "T_OpenBottom_d11", connects: { top: true, right: true, bottom: false, left: true, top_left: true, top_right: true, bottom_left: false, bottom_right: false } },

  // Top, Bottom, Left connected (Open Right). Diagonals TL and BL.
  { id: 23, name: "t_open_right_d00", key: "T_OpenRight_d00", connects: { top: true, right: false, bottom: true, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 24, name: "t_open_right_d10", key: "T_OpenRight_d10", connects: { top: true, right: false, bottom: true, left: true, top_left: true, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 25, name: "t_open_right_d01", key: "T_OpenRight_d01", connects: { top: true, right: false, bottom: true, left: true, top_left: false, top_right: false, bottom_left: true, bottom_right: false } },
  { id: 26, name: "t_open_right_d11", key: "T_OpenRight_d11", connects: { top: true, right: false, bottom: true, left: true, top_left: true, top_right: false, bottom_left: true, bottom_right: false } },

  // Right, Bottom, Left connected (Open Top). Diagonals BL and BR.
  { id: 27, name: "t_open_top_d00", key: "T_OpenTop_d00", connects: { top: false, right: true, bottom: true, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 28, name: "t_open_top_d10", key: "T_OpenTop_d10", connects: { top: false, right: true, bottom: true, left: true, top_left: false, top_right: false, bottom_left: true, bottom_right: false } },
  { id: 29, name: "t_open_top_d01", key: "T_OpenTop_d01", connects: { top: false, right: true, bottom: true, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: true } },
  { id: 30, name: "t_open_top_d11", key: "T_OpenTop_d11", connects: { top: false, right: true, bottom: true, left: true, top_left: false, top_right: false, bottom_left: true, bottom_right: true } },

  // 4. Crosses / Center Fill (4 cardinals connected) - 4 diagonals (16 tiles: 31 to 46)
  { id: 31, name: "cross_d0000", key: "Cross_d0000", connects: { top: true, right: true, bottom: true, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 32, name: "cross_d1000", key: "Cross_d1000", connects: { top: true, right: true, bottom: true, left: true, top_left: true, top_right: false, bottom_left: false, bottom_right: false } },
  { id: 33, name: "cross_d0100", key: "Cross_d0100", connects: { top: true, right: true, bottom: true, left: true, top_left: false, top_right: true, bottom_left: false, bottom_right: false } },
  { id: 34, name: "cross_d1100", key: "Cross_d1100", connects: { top: true, right: true, bottom: true, left: true, top_left: true, top_right: true, bottom_left: false, bottom_right: false } },
  { id: 35, name: "cross_d0010", key: "Cross_d0010", connects: { top: true, right: true, bottom: true, left: true, top_left: false, top_right: false, bottom_left: true, bottom_right: false } },
  { id: 36, name: "cross_d1010", key: "Cross_d1010", connects: { top: true, right: true, bottom: true, left: true, top_left: true, top_right: false, bottom_left: true, bottom_right: false } },
  { id: 37, name: "cross_d0110", key: "Cross_d0110", connects: { top: true, right: true, bottom: true, left: true, top_left: false, top_right: true, bottom_left: true, bottom_right: false } },
  { id: 38, name: "cross_d1110", key: "Cross_d1110", connects: { top: true, right: true, bottom: true, left: true, top_left: true, top_right: true, bottom_left: true, bottom_right: false } },
  { id: 39, name: "cross_d0001", key: "Cross_d0001", connects: { top: true, right: true, bottom: true, left: true, top_left: false, top_right: false, bottom_left: false, bottom_right: true } },
  { id: 40, name: "cross_d1001", key: "Cross_d1001", connects: { top: true, right: true, bottom: true, left: true, top_left: true, top_right: false, bottom_left: false, bottom_right: true } },
  { id: 41, name: "cross_d0101", key: "Cross_d0101", connects: { top: true, right: true, bottom: true, left: true, top_left: false, top_right: true, bottom_left: false, bottom_right: true } },
  { id: 42, name: "cross_d1101", key: "Cross_d1101", connects: { top: true, right: true, bottom: true, left: true, top_left: true, top_right: true, bottom_left: false, bottom_right: true } },
  { id: 43, name: "cross_d0011", key: "Cross_d0011", connects: { top: true, right: true, bottom: true, left: true, top_left: false, top_right: false, bottom_left: true, bottom_right: true } },
  { id: 44, name: "cross_d1011", key: "Cross_d1011", connects: { top: true, right: true, bottom: true, left: true, top_left: true, top_right: false, bottom_left: true, bottom_right: true } },
  { id: 45, name: "cross_d0111", key: "Cross_d0111", connects: { top: true, right: true, bottom: true, left: true, top_left: false, top_right: true, bottom_left: true, bottom_right: true } },
  { id: 46, name: "cross_d1111", key: "Cross_d1111", connects: { top: true, right: true, bottom: true, left: true, top_left: true, top_right: true, bottom_left: true, bottom_right: true } },
];

/**
 * Maps an 8-neighbor presence configuration to the matching 51-Autotile ID index (0-50).
 */
export function getAutotileIndex(
  top: boolean,
  top_right: boolean,
  right: boolean,
  bottom_right: boolean,
  bottom: boolean,
  bottom_left: boolean,
  left: boolean,
  top_left: boolean
): number {
  for (const tile of AUTOTILE_METADATAList) {
    const m = tile.connects;
    if (m.top !== top) continue;
    if (m.right !== right) continue;
    if (m.bottom !== bottom) continue;
    if (m.left !== left) continue;

    // Check diagonal connection rules only if BOTH adjacent cardinal neighbors are connected
    if (top && left && m.top_left !== top_left) continue;
    if (top && right && m.top_right !== top_right) continue;
    if (bottom && left && m.bottom_left !== bottom_left) continue;
    if (bottom && right && m.bottom_right !== bottom_right) continue;

    return tile.id;
  }
  return 0; // Default fallback to isolated
}

/**
 * Returns human-readable Korean labels describing the exact 51 rule combinations
 */
export function getTileLabels(id: number): string {
  const labels: Record<number, string> = {
    0: "고립된 블록 (사방 벽면)",
    1: "상단 단방향 끝단",
    2: "우측 단방향 끝단",
    3: "하단 단방향 끝단",
    4: "좌측 단방향 끝단",
    5: "수직 복도 (위아래 연결)",
    6: "수평 복도 (좌우 연결)",
    
    7: "우상향 모서리 (L자 열림)",
    8: "우상향 모서리 (대각선 흙 채움)",
    9: "우하향 모서리 (L자 열림)",
    10: "우하향 모서리 (대각선 흙 채움)",
    11: "좌하향 모서리 (L자 열림)",
    12: "좌하향 모서리 (대각선 흙 채움)",
    13: "좌상향 모서리 (L자 열림)",
    14: "좌상향 모서리 (대각선 흙 채움)",

    15: "3방향 삼거리 (좌측 열림, 대각선 빈 모서리)",
    16: "3방향 삼거리 (좌측 열림, 우상향 채움)",
    17: "3방향 삼거리 (좌측 열림, 우하향 채움)",
    18: "3방향 삼거리 (좌측 열림, 양대각 연결)",

    19: "3방향 삼거리 (하단 열림, 대각선 빈 모서리)",
    20: "3방향 삼거리 (하단 열림, 좌상향 채움)",
    21: "3방향 삼거리 (하단 열림, 우상향 채움)",
    22: "3방향 삼거리 (하단 열림, 양대각 연결)",

    23: "3방향 삼거리 (우측 열림, 대각선 빈 모서리)",
    24: "3방향 삼거리 (우측 열림, 좌상향 채움)",
    25: "3방향 삼거리 (우측 열림, 좌하향 채움)",
    26: "3방향 삼거리 (우측 열림, 양대각 연결)",

    27: "3방향 삼거리 (상단 열림, 대각선 빈 모서리)",
    28: "3방향 삼거리 (상단 열림, 좌하향 채움)",
    29: "3방향 삼거리 (상단 열림, 우하향 채움)",
    30: "3방향 삼거리 (상단 열림, 양대각 연결)",

    31: "완전 십자형 교차로 (4개 대각선 모두 빈 모서리)",
    32: "십자형 교차로 (좌상향 대각선 흙 연결됨)",
    33: "십자형 교차로 (우상향 대각선 흙 연결됨)",
    34: "십자형 교차로 (상단 양쪽 대각선 연결됨)",
    35: "십자형 교차로 (좌하향 대각선 흙 연결됨)",
    36: "십자형 교차로 (좌측 양쪽 대각선 연결됨)",
    37: "십자형 교차로 (대각선 교차 연결됨 A)",
    38: "십자형 교차로 (우하향 제외 3대각 연결)",
    39: "십자형 교차로 (우하향 대각선 흙 연결됨)",
    40: "십자형 교차로 (대각선 교차 연결됨 B)",
    41: "십자형 교차로 (우측 양쪽 대각선 연결됨)",
    42: "십자형 교차로 (좌하향 제외 3대각 연결)",
    43: "십자형 교차로 (하단 양쪽 대각선 연결됨)",
    44: "십자형 교차로 (우상향 제외 3대각 연결)",
    45: "십자형 교차로 (좌상향 제외 3대각 연결)",
    46: "완벽 내부 채움 (사면 및 모든 대각선 가동됨)",
  };
  return labels[id] || "자동 변형 타일";
}

/**
 * Reusable helper logic to render unique procedural background textures to canvas context.
 */
export function applyProceduralPattern(ctx: CanvasRenderingContext2D, theme: TileTheme, resolution: number) {
  const w = resolution;
  const h = resolution;
  ctx.save();

  if (theme.patternType === "noise" || theme.noiseAmount > 0) {
    const amount = theme.noiseAmount / 100;
    const size = Math.max(1, w / 64);
    for (let x = 0; x < w; x += size) {
      for (let y = 0; y < h; y += size) {
        if (Math.random() < 0.3 * amount) {
          ctx.fillStyle = Math.random() > 0.5 ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.15)";
          ctx.fillRect(x, y, size, size);
        }
      }
    }
  }

  if (theme.patternType === "dots") {
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    const gap = w / 4;
    for (let x = gap / 2; x < w; x += gap) {
      for (let y = gap / 2; y < h; y += gap) {
        ctx.beginPath();
        ctx.arc(x, y, w / 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.beginPath();
        ctx.arc(x - 1, y - 1, w / 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(0,0,0,0.18)";
      }
    }
  }

  if (theme.patternType === "grid") {
    ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
    ctx.lineWidth = Math.max(2, w / 64);
    const cells = 3;
    const dCell = w / cells;
    for (let i = 1; i < cells; i++) {
      ctx.beginPath();
      ctx.moveTo(i * dCell, 0);
      ctx.lineTo(i * dCell, h);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * dCell);
      ctx.lineTo(w, i * dCell);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = Math.max(1, w / 128);
    for (let i = 1; i < cells; i++) {
      ctx.beginPath();
      ctx.moveTo(i * dCell + 1, 0);
      ctx.lineTo(i * dCell + 1, h);
      ctx.stroke();
    }
  }

  if (theme.patternType === "cracks") {
    ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    ctx.lineWidth = Math.max(1.5, w / 100);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.3);
    ctx.lineTo(w * 0.3, h * 0.25);
    ctx.lineTo(w * 0.55, h * 0.5);
    ctx.lineTo(w * 0.8, h * 0.45);
    ctx.lineTo(w, h * 0.65);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(w * 0.55, h * 0.5);
    ctx.lineTo(w * 0.4, h * 0.8);
    ctx.lineTo(w * 0.45, h * 1);
    ctx.stroke();
  }

  if (theme.patternType === "stripes") {
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    const barWidth = w / 8;
    for (let i = 0; i < w; i += barWidth * 2) {
      ctx.fillRect(i, 0, barWidth, h);
    }
  }

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = Math.max(1, w / 128);
  ctx.strokeRect(0, 0, w, h);

  ctx.restore();
}

/**
 * Creates a procedural representation for one of the 5 designated input slots.
 */
export function drawProceduralSlot(
  slot: "center" | "horizontalEdge" | "verticalEdge" | "outerCorner" | "innerCorner",
  theme: TileTheme,
  resolution: number
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = resolution;
  canvas.height = resolution;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const w = resolution;
  const h = resolution;
  const borderSize = Math.max(4, Math.floor(w * (theme.borderWidthPercent / 100)));

  // Draw background ground base
  ctx.fillStyle = theme.fillColor;
  ctx.fillRect(0, 0, w, h);

  // Apply visual noises/grain layers
  applyProceduralPattern(ctx, theme, resolution);

  // Apply outer border/transition designs
  ctx.fillStyle = theme.borderColor;

  if (slot === "horizontalEdge") {
    ctx.fillRect(0, 0, w, borderSize); // Top border
    ctx.fillRect(0, h - borderSize, w, borderSize); // Bottom border
  } else if (slot === "verticalEdge") {
    ctx.fillRect(0, 0, borderSize, h); // Left border
    ctx.fillRect(w - borderSize, 0, borderSize, h); // Right border
  } else if (slot === "outerCorner") {
    ctx.fillRect(0, 0, w, borderSize); // Top
    ctx.fillRect(0, 0, borderSize, h); // Left
    ctx.fillRect(0, h - borderSize, w, borderSize); // Bottom
    ctx.fillRect(w - borderSize, 0, borderSize, h); // Right
  } else if (slot === "innerCorner") {
    // Inner corners (concave joints in each of the 4 quadrant vertices near raw edges)
    ctx.fillRect(0, 0, borderSize, borderSize);
    ctx.fillRect(w - borderSize, 0, borderSize, borderSize);
    ctx.fillRect(0, h - borderSize, borderSize, borderSize);
    ctx.fillRect(w - borderSize, h - borderSize, borderSize, borderSize);
  }

  // Draw smooth subtle glowing outline overlays
  if (theme.borderGlow) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1;
    if (slot === "horizontalEdge" || slot === "outerCorner") {
      ctx.beginPath(); ctx.moveTo(0, borderSize + 0.5); ctx.lineTo(w, borderSize + 0.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, h - borderSize - 0.5); ctx.lineTo(w, h - borderSize - 0.5); ctx.stroke();
    }
    if (slot === "verticalEdge" || slot === "outerCorner") {
      ctx.beginPath(); ctx.moveTo(borderSize + 0.5, 0); ctx.lineTo(borderSize + 0.5, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w - borderSize - 0.5, 0); ctx.lineTo(w - borderSize - 0.5, h); ctx.stroke();
    }
    ctx.restore();
  }

  return canvas;
}

/**
 * Helper to flip a canvas or image horizontally/vertically for auto-mirroring of 5 slots to 7
 */
export function flipCanvas(
  img: HTMLImageElement | HTMLCanvasElement,
  horizontal: boolean,
  vertical: boolean
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const imgWidth = (img as HTMLImageElement).naturalWidth || img.width;
  const imgHeight = (img as HTMLImageElement).naturalHeight || img.height;
  canvas.width = imgWidth;
  canvas.height = imgHeight;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.save();
    ctx.translate(horizontal ? imgWidth : 0, vertical ? imgHeight : 0);
    ctx.scale(horizontal ? -1 : 1, vertical ? -1 : 1);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }
  return canvas;
}

/**
 * Composites custom autotiles using quadrant dividing and stitching algorithm.
 */
export function composeAutotile(
  tile: {
    id: number;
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
  },
  customImages: Record<string, HTMLImageElement | null>,
  themeConfig: TileTheme,
  resolution: number
): string {
  const compCanvas = document.createElement("canvas");
  compCanvas.width = resolution;
  compCanvas.height = resolution;
  const ctx = compCanvas.getContext("2d");
  if (!ctx) return "";

  const w = resolution;
  const h = resolution;
  const hw = w / 2;
  const hh = h / 2;

  // Resolve custom or procedural representation canvases for all 7 internal slots derived from 5 custom seed inputs
  const resolvedCanvases: Record<string, HTMLCanvasElement | HTMLImageElement> = {};

  // 1. Center (Ground base)
  if (customImages["center"]) {
    resolvedCanvases["center"] = customImages["center"];
  } else {
    resolvedCanvases["center"] = drawProceduralSlot("center", themeConfig, resolution);
  }

  // 2. Top Edge (derived from horizontalEdge)
  if (customImages["horizontalEdge"]) {
    resolvedCanvases["top"] = customImages["horizontalEdge"];
  } else {
    resolvedCanvases["top"] = drawProceduralSlot("horizontalEdge", themeConfig, resolution);
  }

  // 3. Bottom Edge (derived from horizontalEdge)
  if (customImages["horizontalEdge"]) {
    resolvedCanvases["bottom"] = customImages["horizontalEdge"];
  } else {
    resolvedCanvases["bottom"] = drawProceduralSlot("horizontalEdge", themeConfig, resolution);
  }

  // 4. Left Edge (derived from verticalEdge)
  if (customImages["verticalEdge"]) {
    resolvedCanvases["left"] = customImages["verticalEdge"];
  } else {
    resolvedCanvases["left"] = drawProceduralSlot("verticalEdge", themeConfig, resolution);
  }

  // 5. Right Edge (derived from verticalEdge)
  if (customImages["verticalEdge"]) {
    resolvedCanvases["right"] = customImages["verticalEdge"];
  } else {
    resolvedCanvases["right"] = drawProceduralSlot("verticalEdge", themeConfig, resolution);
  }

  // 6. Outer Corner
  if (customImages["outerCorner"]) {
    resolvedCanvases["outerCorner"] = customImages["outerCorner"];
  } else {
    resolvedCanvases["outerCorner"] = drawProceduralSlot("outerCorner", themeConfig, resolution);
  }

  // 7. Inner Corner
  if (customImages["innerCorner"]) {
    resolvedCanvases["innerCorner"] = customImages["innerCorner"];
  } else {
    resolvedCanvases["innerCorner"] = drawProceduralSlot("innerCorner", themeConfig, resolution);
  }

  const top = tile.connects.top;
  const right = tile.connects.right;
  const bottom = tile.connects.bottom;
  const left = tile.connects.left;
  const top_left = tile.connects.top_left ?? false;
  const top_right = tile.connects.top_right ?? false;
  const bottom_left = tile.connects.bottom_left ?? false;
  const bottom_right = tile.connects.bottom_right ?? false;

  // Render quadrant stitching
  const drawQuadrant = (
    quadrant: "TL" | "TR" | "BL" | "BR",
    sourceSlot: string,
    dx: number,
    dy: number
  ) => {
    const src = resolvedCanvases[sourceSlot];
    let sx = 0;
    let sy = 0;
    if (quadrant === "TR" || quadrant === "BR") sx = hw;
    if (quadrant === "BL" || quadrant === "BR") sy = hh;

    ctx.drawImage(src, sx, sy, hw, hh, dx, dy, hw, hh);
  };

  // TL Quadrant (0, 0)
  const tlSource = getTLSource(top, left, top_left);
  drawQuadrant("TL", tlSource, 0, 0);

  // TR Quadrant (hw, 0)
  const trSource = getTRSource(top, right, top_right);
  drawQuadrant("TR", trSource, hw, 0);

  // BL Quadrant (0, hh)
  const blSource = getBLSource(bottom, left, bottom_left);
  drawQuadrant("BL", blSource, 0, hh);

  // BR Quadrant (hw, hh)
  const brSource = getBRSource(bottom, right, bottom_right);
  drawQuadrant("BR", brSource, hw, hh);

  // Optional Neon Laser Glow
  if (themeConfig.borderGlow && (themeConfig.id === "cyber" || themeConfig.borderColor.includes("rgb") || themeConfig.borderColor.includes("#"))) {
    ctx.save();
    ctx.strokeStyle = themeConfig.borderColor;
    ctx.shadowColor = themeConfig.borderColor;
    ctx.shadowBlur = 4;
    ctx.lineWidth = 1;

    if (!top) { ctx.beginPath(); ctx.moveTo(0, 0.5); ctx.lineTo(w, 0.5); ctx.stroke(); }
    if (!right) { ctx.beginPath(); ctx.moveTo(w - 0.5, 0); ctx.lineTo(w - 0.5, h); ctx.stroke(); }
    if (!bottom) { ctx.beginPath(); ctx.moveTo(0, h - 0.5); ctx.lineTo(w, h - 0.5); ctx.stroke(); }
    if (!left) { ctx.beginPath(); ctx.moveTo(0.5, 0); ctx.lineTo(0.5, h); ctx.stroke(); }
    ctx.restore();
  }

  return compCanvas.toDataURL("image/png");
}

// Preset themes loaded by default
export const TILE_THEME_PRESETS: TileTheme[] = [
  {
    id: "grass",
    name: "Grass & Dirt Overworld (초원)",
    description: "현실적인 초콜릿빛 흙 위로 무성한 녹색 수풀이 덮인 표준 야외 오토타일입니다.",
    fillColor: "#4d3a2b", // dirt brown
    borderColor: "#2e8540", // rich grass green
    patternType: "noise",
    borderWidthPercent: 24,
    borderGlow: true,
    noiseAmount: 60,
  },
  {
    id: "stone",
    name: "Classic Dungeon Stone (아스 회색 돌)",
    description: "잘 다듬은 회색빛 바닥 및 견고하고 어두운 화강암 보더 기조의 던전 테마입니다.",
    fillColor: "#2a2d32", // shale grey
    borderColor: "#4a4e54", // stone borders
    patternType: "grid",
    borderWidthPercent: 18,
    borderGlow: true,
    noiseAmount: 30,
  },
  {
    id: "cyber",
    name: "Cyberpunk Laser Grid (사이버 회로)",
    description: "어두운 탄소 섬유 골격 위에 형광빛 시안 회로망이 눈부시게 박힌 미래형 테마입니다.",
    fillColor: "#0a0c10", // midnight carbon
    borderColor: "#00f0ff", // vibrant neon cyan
    patternType: "dots",
    borderWidthPercent: 12,
    borderGlow: true,
    noiseAmount: 15,
  },
  {
    id: "magma",
    name: "Magma Core Obsidian (끓어오르는 용암)",
    description: "어두운 흑요석 암반 외벽에 균열로 흘러넘치는 고온 마그마 액체를 가둔 테마입니다.",
    fillColor: "#ff4500", // pure glowing lava orange
    borderColor: "#1a1614", // deep coal obsidian
    patternType: "cracks",
    borderWidthPercent: 20,
    borderGlow: false,
    noiseAmount: 70,
  },
  {
    id: "clay",
    name: "Soft Pastel Clay (찰흙 어드벤처)",
    description: "수채화처럼 매끄럽고 깜찍하며 정돈된 파스텔톤 계열의 클레이 테마입니다.",
    fillColor: "#ecc94b", // warm pastel yellow
    borderColor: "#ed8936", // pastel peach orange
    patternType: "stripes",
    borderWidthPercent: 15,
    borderGlow: false,
    noiseAmount: 0,
  }
];
