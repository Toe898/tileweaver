/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { AutoTileUnit, ResolutionPreset, TileTheme } from "./types";
import { TILE_THEME_PRESETS, AUTOTILE_METADATAList, composeAutotile } from "./utils";
import { ResolutionSelector } from "./components/ResolutionSelector";
import { TileGenerator } from "./components/TileGenerator";
import { TileList } from "./components/TileList";
import { TilemapCanvas } from "./components/TilemapCanvas";
import { Sparkles, Layers, RefreshCw, HelpCircle, ArrowRight, Gamepad2 } from "lucide-react";

export default function App() {
  const [selectedResolution, setSelectedResolution] = useState<ResolutionPreset>(256);
  const [currentTheme, setCurrentTheme] = useState<TileTheme>(TILE_THEME_PRESETS[0]);
  
  // Custom uploaded/generated seed image objects
  const [customImages, setCustomImages] = useState<Record<string, HTMLImageElement | null>>({
    center: null,
    horizontalEdge: null,
    verticalEdge: null,
    outerCorner: null,
    innerCorner: null,
  });
  
  // Text file name labels
  const [imageNames, setImageNames] = useState<Record<string, string | null>>({
    center: null,
    horizontalEdge: null,
    verticalEdge: null,
    outerCorner: null,
    innerCorner: null,
  });

  // States for generated assets
  const [tiles, setTiles] = useState<AutoTileUnit[]>([]);

  // Core composition effect: triggers on resolution, theme parameters, or seed images modifications
  useEffect(() => {
    const generated: AutoTileUnit[] = [];

    for (const metadata of AUTOTILE_METADATAList) {
      const dataUrl = composeAutotile(
        metadata,
        customImages,
        currentTheme,
        selectedResolution
      );

      generated.push({
        id: metadata.id,
        name: metadata.name,
        filename: metadata.key + ".png",
        connects: metadata.connects,
        dataUrl,
      });
    }

    setTiles(generated);
  }, [selectedResolution, currentTheme, customImages]);

  // Handle uploaded custom images loaded
  const handleCustomImageLoaded = (slot: string, img: HTMLImageElement | null) => {
    setCustomImages((prev) => ({ ...prev, [slot]: img }));
    setImageNames((prev) => ({ ...prev, [slot]: img ? `user_${slot}_texture.png` : null }));
  };

  // Helper to initiate browser single tile download
  const handleDownloadSingleTile = (tile: AutoTileUnit, filename: string) => {
    const link = document.createElement("a");
    link.href = tile.dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e5e5e5] font-sans antialiased pb-20 selection:bg-[#c5a059]/30 selection:text-white">
      
      {/* Visual Header */}
      <header className="border-b border-white/10 bg-[#0d0d0d] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-[#c5a059]/30 flex items-center justify-center text-xs font-serif italic text-[#c5a059] animate-float">
              TW
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif italic text-lg text-[#c5a059] tracking-widest uppercase">
                  타일위버 (TileWeaver) AI
                </span>
                <span className="text-[9px] uppercase tracking-wider bg-[#c5a059]/10 text-[#c5a059] font-bold px-2.5 py-0.5 rounded border border-[#c5a059]/20">
                  수트
                </span>
              </div>
              <p className="text-[9px] uppercase tracking-[0.2em] opacity-40">
                AI 및 절차적 연산 Unity 룰 타일 생성 장치
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#c5a059] font-mono">
              <span className="w-1.5 h-1.5 bg-[#c5a059] rounded-full animate-ping" />
              실시간 합성 엔진 가동 중
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-8">
        
        {/* Intro Hero Banner */}
        <div className="relative border border-white/10 bg-[#0d0d0d]/80 rounded p-6 md:p-10 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c5a059]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#c5a059]/5 border border-[#c5a059]/20 rounded px-2.5 py-1">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="text-[9px] font-bold text-[#c5a059] uppercase tracking-widest">
                Unity 2D 에셋 자동화 혁신 파이프라인
              </span>
            </div>
            
            <h1 className="font-serif italic text-3xl md:text-5xl text-slate-100 leading-tight tracking-wide">
              더 이상 도트 노가다는 Naver... <br className="hidden sm:inline"/>
              <span className="text-[#c5a059]">
                코어 이미지 몇 장으로
              </span>{" "}
              완성하는 Unity Rule Tile 시스템
            </h1>
            
            <p className="text-sm font-serif italic text-slate-400 leading-relaxed max-w-2xl">
              타일 1~2장만 던져주면, 유니티 2D Rule Tile 시스템에 곧바로 인스턴트 등록할 수 있는 모든 16가지 방향별 변형 타일 세트를 자동으로 연산해 드립니다. 생성한 타일들은 라이브 브러시 맵 에디터에서 즉석으로 칠해보며 이음새(Seam) 이슈를 검증하고, 바로 Unity 프로젝트 폴더로 드래그 앤 드롭해 사용할 수 있도록 한 번에 ZIP 다운로드해 가세요!
            </p>
          </div>
        </div>

        {/* SECTION 1: RESOLUTION SETUP */}
        <ResolutionSelector selected={selectedResolution} onChange={setSelectedResolution} />

        {/* SECTION 2: THE SPLIT GENERATION SCREEN */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT: Inputs (Preset, uploads, AI) and properties adjusting */}
          <div className="space-y-6">
            <TileGenerator
              currentTheme={currentTheme}
              onChangeTheme={setCurrentTheme}
              onCustomImageLoaded={handleCustomImageLoaded}
              imageNames={imageNames}
              customImages={customImages}
            />
          </div>

          {/* RIGHT: Live Grid preview map painting */}
          <div>
            <TilemapCanvas tiles={tiles} />
          </div>
          
        </div>

        {/* SECTION 3: GENERATED TILESETS DISPLAY */}
        <TileList tiles={tiles} onDownloadSingleTile={handleDownloadSingleTile} />

      </main>

      {/* Styled Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-900 text-center">
        <p className="text-xs text-slate-500 font-mono">
          TileWeaver AI • Google Gemini 및 HTML5 캔버스 기술력 기반 제작 • 2026
        </p>
      </footer>
    </div>
  );
}
