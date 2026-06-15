/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TileTheme } from "../types";
import { TILE_THEME_PRESETS } from "../utils";
import { Upload, Sliders } from "lucide-react";

interface Props {
  currentTheme: TileTheme;
  onChangeTheme: (theme: TileTheme) => void;
  onCustomImageLoaded: (slot: string, image: HTMLImageElement | null) => void;
  imageNames: Record<string, string | null>;
  customImages: Record<string, HTMLImageElement | null>;
}

export const SLOT_METADATA = [
  { 
    id: "center", 
    label: "베이스 (Base Fill)", 
    desc: "🎨 [이미지 설명] 사방이 꽉 막힌 온전한 바닥/흙 패턴입니다. 이음새가 가로세로로 부드럽게 반복(Tiling)되는 깔끔한 질감 디자인을 준비해 주세요.",
    grid: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1]
    ]
  },
  { 
    id: "outerCorner", 
    label: "모서리참고 (Outer Corner)", 
    desc: "🎨 [이미지 설명] 지형이 사방으로 튀어나온 뾰족한 끝단 모서리입니다. 단독 고립된 1x1 블록 형태로, 네 모퉁이가 고유한 외곽 형태를 매끄럽게 마감할 수 있도록 상우하좌 구석을 각각에 맞춰 아름답게 마감해 주세요.",
    grid: [
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0]
    ]
  },
  { 
    id: "horizontalEdge", 
    label: "좌우 이어짐 (Horizontal Edge)", 
    desc: "🎨 [이미지 설명] 가로 방향으로 연속되는 수평 경계선 지형입니다. 이미지 상단에는 위쪽 테두리를, 이미지 하단에는 아래쪽 테두리를 가려 그려주시면, 엔진이 위아래를 다르게 연출하여 입체감 넘치게 조립해 드립니다.",
    grid: [
      [0, 0, 0],
      [1, 1, 1],
      [0, 0, 0]
    ]
  },
  { 
    id: "verticalEdge", 
    label: "위아래 이어짐 (Vertical Edge)", 
    desc: "🎨 [이미지 설명] 세로 방향으로 길게 이어지는 수직 경계선 지형입니다. 이미지 좌측에는 왼쪽 벽 테두리를, 우측에는 오른쪽 테두리를 다르게 그리실 수 있어 양쪽 음영과 경계 폭을 독립적으로 제어 가능합니다.",
    grid: [
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 0]
    ]
  },
  { 
    id: "innerCorner", 
    label: "L자형 타일 (Inner Corner)", 
    desc: "🎨 [이미지 설명] 지형 안쪽이 오목한 L자로 파고들어 꺾이는 점접촉 십자형 구석 테두리입니다. 안쪽 4방향 빈 공간을 징검다리처럼 자연스럽게 덮어 균열을 가리는 조인용 이음새 기둥입니다.",
    grid: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 1, 0]
    ]
  },
];

export const TileGenerator: React.FC<Props> = ({
  currentTheme,
  onChangeTheme,
  onCustomImageLoaded,
  imageNames,
  customImages,
}) => {
  const [activeTab, setActiveTab] = useState<"preset" | "manual">("preset");

  // File input change handlers
  const handleFileChange = (slot: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        onCustomImageLoaded(slot, img);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const clearImage = (slot: string) => {
    onCustomImageLoaded(slot, null);
  };

  const handleSliderChange = (field: keyof TileTheme, value: any) => {
    onChangeTheme({
      ...currentTheme,
      [field]: value,
    });
  };

  return (
    <div id="tile-generator-control" className="bg-[#0b0c0e] rounded-xl border border-white/5 p-6 shadow-2xl flex flex-col gap-6">
      
      {/* Tab Selectors */}
      <div className="flex border-b border-white/5 pb-px">
        <button
          onClick={() => setActiveTab("preset")}
          className={`flex-1 text-center pb-3 text-[11px] font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === "preset"
              ? "border-[#c5a059] text-[#c5a059]"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          테마 스위트 (절차적 엔진)
        </button>
        <button
          onClick={() => setActiveTab("manual")}
          className={`flex-1 text-center pb-3 text-[11px] font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === "manual"
              ? "border-[#c5a059] text-[#c5a059]"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          지정 슬롯 시드 파일 ({SLOT_METADATA.length}종)
        </button>
      </div>

      {/* Tab Contents: PRESET & PROCEDURAL MODIFIERS */}
      {activeTab === "preset" && (
        <div id="preset-controls-panel" className="space-y-6">
          {/* Preset Grid Selection */}
          <div>
            <label className="text-[10px] font-bold text-[#c5a059] block mb-3 uppercase tracking-widest font-mono">
              기본 제공 핵심 예술 테마 스위트
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {TILE_THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => onChangeTheme(preset)}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border text-center transition-all cursor-pointer ${
                    currentTheme.id === preset.id
                      ? "bg-[#c5a059]/10 border-[#c5a059] shadow-md shadow-[#c5a059]/5 text-[#c5a059]"
                      : "bg-[#07080a] border-white/5 hover:border-white/10 hover:bg-[#07080a]/80 text-slate-400"
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full mb-1.5 border border-white/20 shadow-sm" style={{ backgroundColor: preset.borderColor }} />
                  <span className="text-[10px] font-bold leading-tight">{preset.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 mt-2.5">
              ↳ 현재 적용중인 지형 테마: <strong className="text-[#c5a059]">{currentTheme.name}</strong>. {currentTheme.description}
            </p>
          </div>

          <div className="h-[1px] bg-white/5" />

          {/* Procedural sliders */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Sliders className="w-4 h-4 text-[#c5a059]" />
              <h3 className="text-[10px] font-bold text-slate-200 uppercase tracking-widest font-mono">
                절차적 엔진 입자 및 셰이더 속성 조절
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Fill background Color */}
              <div>
                <label className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5 font-mono uppercase tracking-wider">
                  <span>기본 바닥 채우기 색상 (Base Fill)</span>
                  <span className="font-semibold text-slate-300">{currentTheme.fillColor}</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={currentTheme.fillColor}
                    onChange={(e) => handleSliderChange("fillColor", e.target.value)}
                    className="w-8 h-8 rounded-lg border border-white/10 bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    value={currentTheme.fillColor}
                    onChange={(e) => handleSliderChange("fillColor", e.target.value)}
                    className="flex-grow bg-[#07080a] border border-white/5 rounded-lg px-2 text-xs font-mono text-slate-300 uppercase focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>

              {/* Border Color */}
              <div>
                <label className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5 font-mono uppercase tracking-wider">
                  <span>바깥 테두리 가장자리 색상 (Border Edge)</span>
                  <span className="font-semibold text-slate-300">{currentTheme.borderColor}</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={currentTheme.borderColor}
                    onChange={(e) => handleSliderChange("borderColor", e.target.value)}
                    className="w-8 h-8 rounded-lg border border-white/10 bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    value={currentTheme.borderColor}
                    onChange={(e) => handleSliderChange("borderColor", e.target.value)}
                    className="flex-grow bg-[#07080a] border border-white/5 rounded-lg px-2 text-xs font-mono text-slate-300 uppercase focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>

              {/* Border Width Percentage */}
              <div>
                <div className="flex justify-between text-[10px] text-slate-400 mb-1.5 font-mono uppercase tracking-wider">
                  <span>돌출 경계 테두리 폭 (Border Width)</span>
                  <span className="font-semibold text-slate-300">{currentTheme.borderWidthPercent}%</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="35"
                  step="1"
                  value={currentTheme.borderWidthPercent}
                  onChange={(e) => handleSliderChange("borderWidthPercent", parseInt(e.target.value))}
                  className="w-full accent-[#c5a059] h-1 bg-[#07080a] rounded cursor-pointer"
                />
              </div>

              {/* Noise amount */}
              <div>
                <div className="flex justify-between text-[10px] text-slate-400 mb-1.5 font-mono uppercase tracking-wider">
                  <span>미세 표면 노이즈 감도 (Micro Grain)</span>
                  <span className="font-semibold text-slate-300">{currentTheme.noiseAmount}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={currentTheme.noiseAmount}
                  onChange={(e) => handleSliderChange("noiseAmount", parseInt(e.target.value))}
                  className="w-full accent-[#c5a059] h-1 bg-[#07080a] rounded cursor-pointer"
                />
              </div>

              {/* Pattern Type */}
              <div>
                <label className="text-[10px] text-slate-400 block mb-1.5 font-mono uppercase tracking-wider">지형 세부 입자 패턴 (Grain Pattern)</label>
                <select
                  value={currentTheme.patternType}
                  onChange={(e) => handleSliderChange("patternType", e.target.value)}
                  className="w-full bg-[#07080a] border border-white/5 rounded-lg py-1.5 px-3 text-xs text-[#e5e5e5] focus:outline-none focus:border-[#c5a059] cursor-pointer"
                >
                  <option value="noise">임의 노이즈 분산 (자갈 / 미세 모래 알갱이)</option>
                  <option value="dots">둥근 무늬 돌멩이 (원형 패턴 / 정밀 리벳)</option>
                  <option value="grid">대칭 격자 타일링 (벽돌 격자 / 테두리 박스)</option>
                  <option value="cracks">유기적 천연 균열 (고대 석판 / 건조 균열)</option>
                  <option value="stripes">수평 나무 무늬결 (나무 판자 결 / 가로 줄무늬)</option>
                </select>
              </div>

              {/* Border shine/glow toggle */}
              <div className="flex items-center justify-between pt-5">
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">외곽선 하이라이트 활성화 (입체 광택 효과)</span>
                <button
                  type="button"
                  onClick={() => handleSliderChange("borderGlow", !currentTheme.borderGlow)}
                  className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors cursor-pointer ${
                    currentTheme.borderGlow ? "bg-[#c5a059]" : "bg-white/10"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-[#07080a] transition-transform ${
                      currentTheme.borderGlow ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Contents: MANUAL IMAGE UPLOADING (5 Designated Slots with graphical 3x3 diagrams and detailed artistic descriptions) */}
      {activeTab === "manual" && (
        <div id="manual-upload-panel" className="space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Upload className="w-5 h-5 text-[#c5a059]" />
            <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider font-mono">
              지정 슬롯별 자체 제작 텍스처 수량화 수입 ({SLOT_METADATA.length}종)
            </h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            자체 제작한 핵심 타일 보더 및 무늬 소스 <strong>5개</strong>를 각 슬롯에 맞춰 대입해 주십시오. 이미지 변환 엔진이 상하좌우/모서리 방향 대칭 연산(Symmetric Mirroring)을 실시간으로 가동하여 47종 오토타일을 완전 무결하게 조립해 냅니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-1">
            {SLOT_METADATA.map((slot) => {
              const uploadedName = imageNames[slot.id];
              return (
                <div key={slot.id} className="bg-[#07080a] rounded-lg p-4 border border-white/5 flex gap-4 text-left relative overflow-hidden min-h-[160px] hover:border-white/10 transition-all">
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#c5a059] uppercase tracking-wider block mb-1">
                        {slot.label}
                      </span>
                      <p className="text-[9.5px] text-slate-400 mb-4 font-sans leading-relaxed">
                        {slot.desc}
                      </p>
                    </div>
                    
                    <div className="mt-auto">
                      {uploadedName ? (
                        <div className="flex items-center justify-between bg-emerald-950/10 border border-emerald-900/30 rounded-lg p-1.5 px-2">
                          <span className="text-[10px] text-emerald-400 font-semibold truncate max-w-[125px]">
                            ✓ {uploadedName}
                          </span>
                          <button
                            onClick={() => clearImage(slot.id)}
                            className="text-[10px] font-bold text-rose-450 hover:text-rose-400 hover:underline cursor-pointer"
                          >
                            삭제
                          </button>
                        </div>
                      ) : (
                        <label className="w-full flex items-center justify-center gap-1.5 py-1.5 bg-[#07080a] border border-dashed border-white/10 hover:border-[#c5a059]/40 rounded-lg cursor-pointer text-slate-400 hover:text-slate-300 transition-all text-[10px] font-bold">
                          <Upload className="w-3.5 h-3.5 text-[#c5a059]" />
                          텍스처 파일 선택 (.png)
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(slot.id, e)}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Mini-grid visual aid */}
                  <div className="flex flex-col items-center justify-center p-2.5 bg-white/[0.02] border border-white/5 rounded-lg shrink-0 w-[80px] h-[80px] gap-1 self-center">
                    <div className="grid grid-cols-3 gap-0.5 pointer-events-none">
                      {slot.grid.map((row, rIdx) =>
                        row.map((cell, cIdx) => (
                          <span
                            key={`${rIdx}-${cIdx}`}
                            className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 ${
                              cell === 1 
                                ? "bg-[#c5a059] shadow-[0_0_4px_rgba(197,160,89,0.3)] border border-white/10" 
                                : "bg-white/5 border border-white/[0.02]"
                            }`}
                          />
                        ))
                      )}
                    </div>
                    <span className="text-[8px] font-mono font-semibold tracking-tighter text-slate-500 uppercase mt-1">
                      지반 도식
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
