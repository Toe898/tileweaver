/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { AutoTileUnit } from "../types";
import { getAutotileIndex } from "../utils";
import { Paintbrush, Eraser, PaintBucket, Trash2, Grid3X3, Map, Play, AlertCircle } from "lucide-react";

interface Props {
  tiles: AutoTileUnit[];
}

// 10x10 drafting arena
const GRID_SIZE = 10;

// Preset starting boards
const PRESET_LEVELS: Record<string, { name: string; desc: string; grid: boolean[][] }> = {
  platformer: {
    name: "공중 발판 (횡스크롤 구조)",
    desc: "공중에 구름다리처럼 떠 있는 공중 디딤판과 층층 계단으로 구상된 고전 플랫포머용 배치 템플릿입니다.",
    grid: [
      [false, false, false, false, false, false, false, false, false, false],
      [false, false, false, false, false, false, false, false, false, false],
      [false, false, false, true, true, true, false, false, false, false],
      [false, false, false, false, false, false, false, false, false, false],
      [false, true, true, false, false, false, false, true, true, false],
      [false, false, false, false, false, false, false, false, false, false],
      [false, false, false, false, true, true, true, false, false, false],
      [false, false, false, false, true, true, true, false, false, false],
      [true, true, true, true, true, true, true, true, true, true],
      [true, true, true, true, true, true, true, true, true, true],
    ],
  },
  dungeon: {
    name: "고전 던전 미로 (탑다운 구조)",
    desc: "탑다운 2D RPG풍의 미로 통로, 기둥 장애물 및 외곽 퇴각로로 이뤄진 복합식 지하미로 양식입니다.",
    grid: [
      [true, true, true, true, true, true, true, true, true, true],
      [true, false, false, false, false, false, false, false, false, true],
      [true, false, true, true, false, false, true, true, false, true],
      [true, false, true, true, false, false, true, true, false, true],
      [true, false, false, false, false, false, false, false, false, true],
      [true, false, false, false, false, false, false, false, false, true],
      [true, false, true, true, true, true, true, true, false, true],
      [true, false, false, false, false, false, false, false, false, true],
      [true, true, true, false, false, false, false, true, true, true],
      [true, true, true, true, true, true, true, true, true, true],
    ],
  },
  blank: {
    name: "빈 도화지 (새 캔버스)",
    desc: "아무것도 없는 빈 캔버스에서 마우스 드래그 및 터칭을 통해 즉흥 지형 구조를 그리고 결합을 진단하십시오.",
    grid: Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(false)),
  },
};

export const TilemapCanvas: React.FC<Props> = ({ tiles }) => {
  const [grid, setGrid] = useState<boolean[][]>(PRESET_LEVELS.platformer.grid);
  const [paintMode, setPaintMode] = useState<"brush" | "eraser" | "bucket">("brush");
  const [showGridLines, setShowGridLines] = useState(true);
  const [isMouseDown, setIsMouseDown] = useState(false);

  // Stop mouse painting on mouseup anywhere
  useEffect(() => {
    const handleMouseUpGlobal = () => setIsMouseDown(false);
    window.addEventListener("mouseup", handleMouseUpGlobal);
    return () => window.removeEventListener("mouseup", handleMouseUpGlobal);
  }, []);

  const handleCellClick = (x: number, y: number) => {
    modifyCell(x, y, paintMode);
  };

  const handleCellMouseEnter = (x: number, y: number) => {
    if (isMouseDown && paintMode !== "bucket") {
      modifyCell(x, y, paintMode);
    }
  };

  // Cell drawing pencil/eraser/bucket router
  const modifyCell = (x: number, y: number, mode: typeof paintMode) => {
    if (mode === "bucket") {
      executeFloodFill(x, y, !grid[y][x]);
      return;
    }

    const value = mode === "brush";
    if (grid[y][x] === value) return; // target matches

    const nextGrid = grid.map((row, rIdx) =>
      row.map((val, cIdx) => (rIdx === y && cIdx === x ? value : val))
    );
    setGrid(nextGrid);
  };

  // Perform a standard BFS Flood Fill algorithm
  const executeFloodFill = (targetX: number, targetY: number, fillValue: boolean) => {
    const startValue = grid[targetY][targetX];
    if (startValue === fillValue) return;

    const nextGrid = grid.map((r) => [...r]);
    const queue: [number, number][] = [[targetX, targetY]];
    const visited = new Set<string>();

    while (queue.length > 0) {
      const [x, y] = queue.shift()!;
      const key = `${x},${y}`;
      if (visited.has(key)) continue;
      visited.add(key);

      // Set value if it matches the color being replaced
      if (nextGrid[y][x] === startValue) {
        nextGrid[y][x] = fillValue;

        // Traverse neighbors
        const neighborDirections = [
          [x, y - 1], // top
          [x + 1, y], // right
          [x, y + 1], // bottom
          [x - 1, y], // left
        ];

        for (const [nx, ny] of neighborDirections) {
          if (nx >= 0 && nx < GRID_SIZE && ny >= 0 && ny < GRID_SIZE) {
            if (!visited.has(`${nx},${ny}`)) {
              queue.push([nx, ny]);
            }
          }
        }
      }
    }

    setGrid(nextGrid);
  };

  const selectPresetLevel = (presetKey: string) => {
    // Clone starting map template
    const selectedTemplate = PRESET_LEVELS[presetKey];
    if (selectedTemplate) {
      setGrid(selectedTemplate.grid.map((r) => [...r]));
    }
  };

  const clearEntireMap = () => {
    const empty = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(false));
    setGrid(empty);
  };

  // Compute neighbor rendering mask for cell (x, y)
  const drawCellTile = (x: number, y: number) => {
    const isOccupied = grid[y][x];
    if (!isOccupied) return null;

    // Evaluate cardinal and diagonal neighbor flags
    // Boundary rules: treat out of bounds as CONNECTED so edges align neatly in screen margins
    const hasTop = y === 0 ? true : grid[y - 1][x];
    const hasRight = x === GRID_SIZE - 1 ? true : grid[y][x + 1];
    const hasBottom = y === GRID_SIZE - 1 ? true : grid[y + 1][x];
    const hasLeft = x === 0 ? true : grid[y][x - 1];

    const hasTopLeft = (y === 0 || x === 0) ? true : grid[y - 1][x - 1];
    const hasTopRight = (y === 0 || x === GRID_SIZE - 1) ? true : grid[y - 1][x + 1];
    const hasBottomLeft = (y === GRID_SIZE - 1 || x === 0) ? true : grid[y + 1][x - 1];
    const hasBottomRight = (y === GRID_SIZE - 1 || x === GRID_SIZE - 1) ? true : grid[y + 1][x + 1];

    // Order: top, top_right, right, bottom_right, bottom, bottom_left, left, top_left
    const idx = getAutotileIndex(
      hasTop,
      hasTopRight,
      hasRight,
      hasBottomRight,
      hasBottom,
      hasBottomLeft,
      hasLeft,
      hasTopLeft
    );

    const activeUnit = tiles.find((t) => t.id === idx);

    if (!activeUnit) return null;

    return (
      <img
        src={activeUnit.dataUrl}
        alt={activeUnit.name}
        className="w-full h-full object-cover pixelated"
        style={{ imageRendering: "pixelated" }}
        referrerPolicy="no-referrer"
      />
    );
  };

  return (
    <div id="grid-simulation-preview" className="bg-[#0d0d0d] rounded border border-white/10 p-6 shadow-2xl flex flex-col gap-6">
      
      {/* Simulation Heading with Tools */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif italic font-bold text-lg text-slate-100 flex items-center gap-2 uppercase tracking-wide">
            <Play className="w-5 h-5 text-[#c5a059]" />
            3. 지형 배치 모의테스트 (Preview Arena)
          </h2>
          <p className="text-xs font-serif italic text-slate-400 mt-1">
            원하는 브러시 도구를 잡거나 왼쪽의 신 프리셋을 클릭해 지형 매끄러움을 미리 체험해 보십시오.
          </p>
        </div>

        {/* Workspace Toolbar */}
        <div id="tilemap-toolbar" className="flex flex-wrap items-center gap-2 bg-[#0a0a0a]/50 p-1.5 rounded border border-white/5">
          <button
            onClick={() => setPaintMode("brush")}
            title="연필 드로잉 툴"
            className={`p-2 rounded transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
              paintMode === "brush"
                ? "bg-[#c5a059]/10 text-[#c5a059] ring-1 ring-[#c5a059]/30 font-bold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Paintbrush className="w-3.5 h-3.5" /> 연필 브러시
          </button>

          <button
            onClick={() => setPaintMode("eraser")}
            title="타일 지우개 툴"
            className={`p-2 rounded transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
              paintMode === "eraser"
                ? "bg-[#c5a059]/10 text-[#c5a059] ring-1 ring-[#c5a059]/30 font-bold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Eraser className="w-3.5 h-3.5" /> 지우기
          </button>

          <button
            onClick={() => setPaintMode("bucket")}
            title="플러드 필 채우기 툴"
            className={`p-2 rounded transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
              paintMode === "bucket"
                ? "bg-[#c5a059]/10 text-[#c5a059] ring-1 ring-[#c5a059]/30 font-bold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <PaintBucket className="w-3.5 h-3.5" /> 색상 채우기
          </button>

          <div className="w-[1px] h-5 bg-white/10" />

          <button
            onClick={() => setShowGridLines(!showGridLines)}
            title="격자 안내선 표시 전환"
            className={`p-2 rounded transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
              showGridLines ? "bg-white/10 text-slate-200" : "text-slate-500"
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" /> 격자선
          </button>

          <button
            onClick={clearEntireMap}
            title="전체 맵 비우기"
            className="p-2 rounded text-slate-400 hover:text-rose-450 hover:bg-rose-500/5 transition-all text-xs font-semibold cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> 비우기
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Play Level presets */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#c5a059] font-mono">
            모의 씬 템플릿 불러오기
          </span>
          {Object.entries(PRESET_LEVELS).map(([key, item]) => (
            <button
              key={key}
              onClick={() => selectPresetLevel(key)}
              className="flex flex-col text-left p-3 rounded border border-white/5 bg-[#0a0a0a]/20 hover:border-white/15 hover:bg-[#0a0a0a]/40 transition-all font-sans cursor-pointer group"
            >
              <span className="font-serif italic font-bold text-xs text-slate-250 group-hover:text-[#c5a059] flex items-center gap-1.5">
                <Map className="w-3 h-3 text-slate-400 group-hover:text-[#c5a059]" />
                {item.name}
              </span>
              <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed mt-1">
                {item.desc}
              </p>
            </button>
          ))}

          {/* Quick instructions widget */}
          <div className="mt-auto bg-[#c5a059]/5 border border-[#c5a059]/10 p-3 rounded flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#c5a059] mt-0.5" />
            <div className="text-[10px] leading-relaxed text-slate-400 font-serif italic">
              <span className="font-bold text-slate-200">지형 묘사 사용법:</span>
              <ul className="list-disc pl-3.5 mt-1 space-y-0.5">
                <li>연필 브러시 툴을 선택합니다.</li>
                <li>우측 모의 필드판을 클릭 혹은 드래그합니다.</li>
                <li>인접 지형 변화에 따른 실시간 룰 결합 양상을 확인합니다!</li>
              </ul>
            </div>
          </div>
        </div>

        {/* The painting arena board */}
        <div className="lg:col-span-9 flex items-center justify-center p-4 bg-[#0a0a0a]/40 rounded border border-white/5">
          <div
            id="drafting-map-grid"
            onMouseDown={() => setIsMouseDown(true)}
            className="grid grid-cols-10 border border-white/10 touch-none bg-slate-900 select-none shadow-2xl relative"
            style={{
              width: "min(100%, 410px)",
              aspectRatio: "1/1",
            }}
          >
            {grid.map((row, rIdx) =>
              row.map((val, cIdx) => (
                <div
                  key={`${rIdx}-${cIdx}`}
                  onMouseDown={() => handleCellClick(cIdx, rIdx)}
                  onMouseEnter={() => handleCellMouseEnter(cIdx, rIdx)}
                  className={`relative cursor-crosshair box-border aspect-square select-none flex items-center justify-center ${
                    showGridLines ? "border-[0.5px] border-white/5" : ""
                  } ${val ? "" : "bg-[#0d0d0d]/50 hover:bg-[#c5a059]/5"}`}
                  // Checkered fallback background of empty cells
                  style={{
                    background: val
                      ? "none"
                      : (rIdx + cIdx) % 2 === 0
                      ? "#090909"
                      : "#040404",
                  }}
                >
                  {/* Draw the computed rule tile */}
                  {drawCellTile(cIdx, rIdx)}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
