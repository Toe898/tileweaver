/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AutoTileUnit } from "../types";
import { AUTOTILE_METADATAList, getTileLabels } from "../utils";
import { Download, FileArchive, Check, Edit2, Info } from "lucide-react";
import JSZip from "jszip";

interface Props {
  tiles: AutoTileUnit[];
  onDownloadSingleTile: (tile: AutoTileUnit, filename: string) => void;
}

export const TileList: React.FC<Props> = ({ tiles, onDownloadSingleTile }) => {
  const [customPrefix, setCustomPrefix] = useState("GrassBlock");
  const [fileNamingStyle, setFileNamingStyle] = useState<"numbered" | "descriptive">("numbered");
  const [zipLoading, setZipLoading] = useState(false);
  const [zipFinished, setZipFinished] = useState(false);

  // Derive the active naming file map based on style configuration
  const getOutputFilename = (index: number, nameEnglish: string) => {
    const cleanPrefix = customPrefix.trim().replace(/\s+/g, "_") || "Tile";
    if (fileNamingStyle === "numbered") {
      // 1-indexed sequential numbering formatted with leading zero
      const paddedNum = String(index + 1).padStart(2, "0");
      return `${cleanPrefix}_${paddedNum}.png`;
    } else {
      return `${cleanPrefix}_${nameEnglish}.png`;
    }
  };

  const handleDownloadAllAsZip = async () => {
    if (tiles.length === 0) return;
    setZipLoading(true);
    setZipFinished(false);

    try {
      const zip = new JSZip();
      
      // Add each tile to the zip folder
      for (const tile of tiles) {
        const filename = getOutputFilename(tile.id, tile.name);
        
        // Extract base64 payload from Data URL
        const base64Data = tile.dataUrl.split(",")[1];
        if (!base64Data) continue;

        // Write binary byte block to zip registry
        zip.file(filename, base64Data, { base64: true });
      }

      // Generate the package stream
      const blob = await zip.generateAsync({ type: "blob" });
      
      // Trigger download using browser download flow
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${customPrefix.trim() || "TileWeaver"}_RuleTiles.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setZipFinished(true);
      setTimeout(() => setZipFinished(false), 3000);
    } catch (err) {
      console.error("ZIP Generation Failed:", err);
    } finally {
      setZipLoading(false);
    }
  };

  return (
    <div id="tile-exporter-panel" className="bg-[#0d0d0d] rounded border border-white/10 p-6 shadow-2xl flex flex-col gap-6">
      
      {/* Exporter Configuration Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-[#0a0a0a]/40 p-4 rounded border border-white/5">
        <div className="flex-grow space-y-3 w-full lg:w-auto">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-[10px] font-bold text-slate-400 font-mono shrink-0 uppercase tracking-widest block">
              커스텀 에셋명 접두사 (Prefix)
            </span>
            <input
              type="text"
              id="custom-prefix-input"
              value={customPrefix}
              onChange={(e) => setCustomPrefix(e.target.value)}
              placeholder="예: GrassBlock, DungeonStone"
              className="bg-[#0a0a0a] border border-white/5 rounded px-3 py-1.5 text-xs text-slate-150 placeholder-slate-600 focus:outline-none focus:border-[#c5a059] w-full sm:max-w-xs font-semibold"
            />
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-widest">
              파일 명명 방식 스타일:
            </span>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-1.5 cursor-pointer text-xs text-slate-300">
                <input
                  type="radio"
                  name="naming-style"
                  checked={fileNamingStyle === "numbered"}
                  onChange={() => setFileNamingStyle("numbered")}
                  className="accent-[#c5a059] cursor-pointer"
                />
                <span className="font-medium font-serif italic">{customPrefix}_01.png (자동 순번 형식)</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer text-xs text-slate-300">
                <input
                  type="radio"
                  name="naming-style"
                  checked={fileNamingStyle === "descriptive"}
                  onChange={() => setFileNamingStyle("descriptive")}
                  className="accent-[#c5a059] cursor-pointer"
                />
                <span className="font-medium font-serif italic">{customPrefix}_top_only.png (지형 상태 설명형)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Generate and download zip */}
        <button
          onClick={handleDownloadAllAsZip}
          disabled={zipLoading || tiles.length === 0}
          id="export-zip-btn"
          className={`flex items-center justify-center gap-2 py-2.5 px-5 rounded font-serif italic text-xs tracking-wider uppercase transition-all cursor-pointer ${
            zipFinished
              ? "bg-emerald-600 text-white"
              : tiles.length === 0
              ? "bg-white/5 text-slate-650 cursor-not-allowed border border-transparent"
              : "bg-[#c5a059] hover:bg-[#d6b16a] text-black font-bold shadow-lg shadow-[#c5a059]/10"
          }`}
        >
          {zipLoading ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ZIP 파일 제작중...
            </>
          ) : zipFinished ? (
            <>
              <Check className="w-4 h-4" />
              다운로드 성공!
            </>
          ) : (
            <>
              <FileArchive className="w-4 h-4" />
              지형 타일셋 원클릭 다운로드 (ZIP)
            </>
          )}
        </button>
      </div>

      {/* Grid of Generated Tiles */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
          <h3 className="font-serif italic font-bold text-sm text-slate-100 flex items-center gap-2">
            2. 생성 완료된 오토타일(Auto-Tiles) 에셋 뭉치
            <span className="text-[10px] bg-[#0a0a0a] px-2.5 py-0.5 rounded border border-white/5 text-[#c5a059] font-mono">
              총 {tiles.length}개 타일
            </span>
          </h3>
          <p className="text-[11px] font-serif italic text-slate-500">
            각 타일에 마우스를 올리면 연결 방향을 표시합니다. 클릭시 즉각 개별 다운로드됩니다.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3" id="autotiles-grid">
          {tiles.map((tile) => {
            const displayFilename = getOutputFilename(tile.id, tile.name);

            return (
              <div
                key={tile.id}
                className="group relative bg-[#0a0a0a]/45 rounded border border-white/5 p-2.5 hover:border-white/15 transition-all flex flex-col items-center"
              >
                {/* Connection Dots Indicator */}
                <div className="absolute top-2 left-2 flex gap-0.5">
                  <span
                    className={`w-1 h-1 rounded-full ${
                      tile.connects.top ? "bg-[#c5a059]" : "bg-white/10"
                    }`}
                    title="상단(북쪽) 연결여부"
                  />
                  <span
                    className={`w-1 h-1 rounded-full ${
                      tile.connects.right ? "bg-[#c5a059]" : "bg-white/10"
                    }`}
                    title="우측(동쪽) 연결여부"
                  />
                  <span
                    className={`w-1 h-1 rounded-full ${
                      tile.connects.bottom ? "bg-[#c5a059]" : "bg-white/10"
                    }`}
                    title="하단(남쪽) 연결여부"
                  />
                  <span
                    className={`w-1 h-1 rounded-full ${
                      tile.connects.left ? "bg-[#c5a059]" : "bg-white/10"
                    }`}
                    title="좌측(서쪽) 연결여부"
                  />
                </div>

                {/* Individual download floating icon */}
                <button
                  onClick={() => onDownloadSingleTile(tile, displayFilename)}
                  title={`${displayFilename} 다운로드`}
                  className="absolute top-1.5 right-1.5 p-1 rounded bg-[#0a0a0a]/95 border border-white/5 text-slate-400 hover:text-[#c5a059] cursor-pointer transition-all opacity-0 group-hover:opacity-100"
                >
                  <Download className="w-2.5 h-2.5" />
                </button>

                {/* Screen Canvas Sprite Preview */}
                <div className="w-16 h-16 bg-[#030303] flex items-center justify-center rounded border border-white/5 shadow-inner group-hover:shadow-[#c5a059]/5 overflow-hidden mt-2">
                  <img
                    src={tile.dataUrl}
                    alt={tile.name}
                    className="w-full h-full object-contain pixelated cursor-zoom-in"
                    style={{ imageRendering: "pixelated" }}
                    onClick={() => onDownloadSingleTile(tile, displayFilename)}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Sub-label indices info */}
                <div className="text-center mt-3 w-full">
                  <span className="text-[9px] font-mono text-slate-500 block mb-0.5 uppercase tracking-wider">
                    인덱스 ID #{tile.id + 1}
                  </span>
                  <span
                    className="text-[10px] font-semibold text-slate-300 truncate block w-full px-1"
                    title={displayFilename}
                  >
                    {displayFilename}
                  </span>
                </div>

                {/* Quick connection help tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#0c0c0c] text-[10px] text-slate-400 rounded p-2.5 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-normal w-36 z-30 shadow-2xl">
                  <span className="font-bold text-[#c5a059] block mb-1">
                    {getTileLabels(tile.id)}
                  </span>
                  <div className="flex flex-col gap-0.5 font-mono text-[9px] text-slate-500">
                    <div className="flex justify-between"><span>위쪽형:</span> <span>{tile.connects.top ? "✅ 연결됨" : "❌ 벽면"}</span></div>
                    <div className="flex justify-between"><span>오른쪽:</span> <span>{tile.connects.right ? "✅ 연결됨" : "❌ 벽면"}</span></div>
                    <div className="flex justify-between"><span>아래쪽:</span> <span>{tile.connects.bottom ? "✅ 연결됨" : "❌ 벽면"}</span></div>
                    <div className="flex justify-between"><span>왼쪽형:</span> <span>{tile.connects.left ? "✅ 연결됨" : "❌ 벽면"}</span></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
