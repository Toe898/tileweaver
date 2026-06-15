/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ResolutionPreset } from "../types";
import { Layers, Zap } from "lucide-react";

interface Props {
  selected: ResolutionPreset;
  onChange: (preset: ResolutionPreset) => void;
}

export const ResolutionSelector: React.FC<Props> = ({ selected, onChange }) => {
  const presets: { value: ResolutionPreset; label: string; desc: string; recommended: string }[] = [
    {
      value: 128,
      label: "128 x 128 px",
      desc: "고전적인 16비트 픽셀 아트 스타일 게임제작에 최적화된 레트로 표준 해상도입니다.",
      recommended: "추천: 16 PPU (Pixels Per Unit)",
    },
    {
      value: 256,
      label: "256 x 256 px",
      desc: "부드러운 테두리를 선사하며 스타일리시한 인디 게임 제작을 위한 가장 현대적인 밸런스입니다.",
      recommended: "추천: 32 PPU / 고정밀 디테일",
    },
    {
      value: 512,
      label: "512 x 512 px",
      desc: "수채화풍 일러스트 및 고해상도 4K 벡터 그래픽 작업에 어울리는 초고화질 표준 장치입니다.",
      recommended: "HD 에셋 표준 (64/128 PPU)",
    },
  ];

  return (
    <div id="resolution-setup-container" className="bg-[#0d0d0d] rounded p-6 border border-white/10 shadow-2xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-[#c5a059]/10 rounded border border-[#c5a059]/30 text-[#c5a059]">
          <Layers className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-serif italic text-lg text-slate-100 uppercase tracking-widest">
            1. 캔버스 해상도 결정
          </h2>
          <p className="text-[10px] uppercase tracking-[0.15em] opacity-40 mt-0.5">
            생성 및 가공될 개별 타일의 기본 픽셀 해상도를 정의하십시오.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {presets.map((preset) => (
          <button
            key={preset.value}
            id={`resolution-preset-${preset.value}`}
            onClick={() => onChange(preset.value)}
            className={`flex flex-col text-left p-5 rounded border transition-all cursor-pointer ${
              selected === preset.value
                ? "bg-[#c5a059]/5 border-[#c5a059] ring-1 ring-[#c5a059]/30 shadow-lg shadow-[#c5a059]/5 text-white"
                : "bg-[#0a0a0a]/40 border-white/5 hover:border-white/20 hover:bg-white/[0.02] text-slate-400"
            }`}
          >
            <div className="flex items-center justify-between w-full mb-2">
              <span className={`font-mono font-bold text-xs uppercase tracking-wider ${selected === preset.value ? "text-[#c5a059]" : "text-slate-300"}`}>
                {preset.label}
              </span>
              {selected === preset.value && (
                <span className="flex items-center gap-1 text-[9px] bg-[#c5a059]/15 text-[#c5a059] px-2 py-0.5 rounded font-mono uppercase tracking-widest border border-[#c5a059]/25">
                  ✓ 활성화됨
                </span>
              )}
            </div>
            <p className="text-xs font-serif italic text-slate-400 leading-relaxed mb-3 flex-grow">
              {preset.desc}
            </p>
            <span className="text-[9px] text-slate-500 font-mono tracking-wide">
              {preset.recommended}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
