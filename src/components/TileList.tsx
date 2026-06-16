/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AutoTileUnit } from "../types";
import { AUTOTILE_METADATAList, getTileLabels } from "../utils";
import { Download, FileArchive, Check, Edit2, Info, HelpCircle } from "lucide-react";
import JSZip from "jszip";

const RULE_TILE_BUILDER_CS = `using UnityEngine;
using System.Collections.Generic;
using UnityEditor;
using UnityEngine.Tilemaps;

#if UNITY_EDITOR
namespace TileWeaver
{
    public struct TileRuleDefinition
    {
        public int id;
        public string name;
        public string key;
        public bool top;
        public bool right;
        public bool bottom;
        public bool left;
        public bool topLeft;
        public bool topRight;
        public bool bottomLeft;
        public bool bottomRight;

        public TileRuleDefinition(int id, string name, string key, bool top, bool right, bool bottom, bool left, bool topLeft, bool topRight, bool bottomLeft, bool bottomRight)
        {
            this.id = id;
            this.name = name;
            this.key = key;
            this.top = top;
            this.right = right;
            this.bottom = bottom;
            this.left = left;
            this.topLeft = topLeft;
            this.topRight = topRight;
            this.bottomLeft = bottomLeft;
            this.bottomRight = bottomRight;
        }
    }

    public static class RuleTileBuilder
    {
        private static readonly TileRuleDefinition[] TileDefinitions = new TileRuleDefinition[]
        {
            new TileRuleDefinition(0, "isolated", "Isolated", false, false, false, false, false, false, false, false),
            new TileRuleDefinition(1, "top_only", "TopOnly", true, false, false, false, false, false, false, false),
            new TileRuleDefinition(2, "right_only", "RightOnly", false, true, false, false, false, false, false, false),
            new TileRuleDefinition(3, "bottom_only", "BottomOnly", false, false, true, false, false, false, false, false),
            new TileRuleDefinition(4, "left_only", "LeftOnly", false, false, false, true, false, false, false, false),
            new TileRuleDefinition(5, "vertical_corridor", "VerticalCorridor", true, false, true, false, false, false, false, false),
            new TileRuleDefinition(6, "horizontal_corridor", "HorizontalCorridor", false, true, false, true, false, false, false, false),

            new TileRuleDefinition(7, "corner_tr_open", "Corner_TR_Open", true, true, false, false, false, false, false, false),
            new TileRuleDefinition(8, "corner_tr_solid", "Corner_TR_Solid", true, true, false, false, false, true, false, false),
            new TileRuleDefinition(9, "corner_br_open", "Corner_BR_Open", false, true, true, false, false, false, false, false),
            new TileRuleDefinition(10, "corner_br_solid", "Corner_BR_Solid", false, true, true, false, false, false, false, true),
            new TileRuleDefinition(11, "corner_bl_open", "Corner_BL_Open", false, false, true, true, false, false, false, false),
            new TileRuleDefinition(12, "corner_bl_solid", "Corner_BL_Solid", false, false, true, true, false, false, true, false),
            new TileRuleDefinition(13, "corner_tl_open", "Corner_TL_Open", true, false, false, true, false, false, false, false),
            new TileRuleDefinition(14, "corner_tl_solid", "Corner_TL_Solid", true, false, false, true, true, false, false, false),

            new TileRuleDefinition(15, "t_open_left_d00", "T_OpenLeft_d00", true, true, true, false, false, false, false, false),
            new TileRuleDefinition(16, "t_open_left_d10", "T_OpenLeft_d10", true, true, true, false, false, true, false, false),
            new TileRuleDefinition(17, "t_open_left_d01", "T_OpenLeft_d01", true, true, true, false, false, false, false, true),
            new TileRuleDefinition(18, "t_open_left_d11", "T_OpenLeft_d11", true, true, true, false, false, true, false, true),

            new TileRuleDefinition(19, "t_open_bottom_d00", "T_OpenBottom_d00", true, true, false, true, false, false, false, false),
            new TileRuleDefinition(20, "t_open_bottom_d10", "T_OpenBottom_d10", true, true, false, true, true, false, false, false),
            new TileRuleDefinition(21, "t_open_bottom_d01", "T_OpenBottom_d01", true, true, false, true, false, true, false, false),
            new TileRuleDefinition(22, "t_open_bottom_d11", "T_OpenBottom_d11", true, true, false, true, true, true, false, false),

            new TileRuleDefinition(23, "t_open_right_d00", "T_OpenRight_d00", true, false, true, true, false, false, false, false),
            new TileRuleDefinition(24, "t_open_right_d10", "T_OpenRight_d10", true, false, true, true, true, false, false, false),
            new TileRuleDefinition(25, "t_open_right_d01", "T_OpenRight_d01", true, false, true, true, false, false, true, false),
            new TileRuleDefinition(26, "t_open_right_d11", "T_OpenRight_d11", true, false, true, true, true, false, true, false),

            new TileRuleDefinition(27, "t_open_top_d00", "T_OpenTop_d00", false, true, true, true, false, false, false, false),
            new TileRuleDefinition(28, "t_open_top_d10", "T_OpenTop_d10", false, true, true, true, false, false, true, false),
            new TileRuleDefinition(29, "t_open_top_d01", "T_OpenTop_d01", false, true, true, true, false, false, false, true),
            new TileRuleDefinition(30, "t_open_top_d11", "T_OpenTop_d11", false, true, true, true, false, false, true, true),

            new TileRuleDefinition(31, "cross_d0000", "Cross_d0000", true, true, true, true, false, false, false, false),
            new TileRuleDefinition(32, "cross_d1000", "Cross_d1000", true, true, true, true, true, false, false, false),
            new TileRuleDefinition(33, "cross_d0100", "Cross_d0100", true, true, true, true, false, true, false, false),
            new TileRuleDefinition(34, "cross_d1100", "Cross_d1100", true, true, true, true, true, true, false, false),
            new TileRuleDefinition(35, "cross_d0010", "Cross_d0010", true, true, true, true, false, false, true, false),
            new TileRuleDefinition(36, "cross_d1010", "Cross_d1010", true, true, true, true, true, false, true, false),
            new TileRuleDefinition(37, "cross_d0110", "Cross_d0110", true, true, true, true, false, true, true, false),
            new TileRuleDefinition(38, "cross_d1110", "Cross_d1110", true, true, true, true, true, true, true, false),
            new TileRuleDefinition(39, "cross_d0001", "Cross_d0001", true, true, true, true, false, false, false, true),
            new TileRuleDefinition(40, "cross_d1001", "Cross_d1001", true, true, true, true, true, false, false, true),
            new TileRuleDefinition(41, "cross_d0101", "Cross_d0101", true, true, true, true, false, true, false, true),
            new TileRuleDefinition(42, "cross_d1101", "Cross_d1101", true, true, true, true, true, true, false, true),
            new TileRuleDefinition(43, "cross_d0011", "Cross_d0011", true, true, true, true, false, false, true, true),
            new TileRuleDefinition(44, "cross_d1011", "Cross_d1011", true, true, true, true, true, false, true, true),
            new TileRuleDefinition(45, "cross_d0111", "Cross_d0111", true, true, true, true, false, true, true, true),
            new TileRuleDefinition(46, "cross_d1111", "Cross_d1111", true, true, true, true, true, true, true, true)
        };

        [MenuItem("Assets/TileWeaver/Create Rule Tile from Folder")]
        public static void CreateRuleTileFromFolder()
        {
            string selectedPath = AssetDatabase.GetAssetPath(Selection.activeObject);
            if (string.IsNullOrEmpty(selectedPath) || !AssetDatabase.IsValidFolder(selectedPath))
            {
                EditorUtility.DisplayDialog("Error", "Selected path is not a valid folder. Please select the folder containing your generated PNG files.", "OK");
                return;
            }

            string folderName = System.IO.Path.GetFileName(selectedPath);

            // Dynamically detect file prefix inside the folder (e.g. GrassBlock from GrassBlock_01.png)
            string dynamicPrefix = folderName; // Default fallback
            if (System.IO.Directory.Exists(selectedPath))
            {
                string[] files = System.IO.Directory.GetFiles(selectedPath, "*.png");
                foreach (string file in files)
                {
                    string name = System.IO.Path.GetFileNameWithoutExtension(file);
                    // Match pattern of ending with _01, _02, ... _47
                    for (int i = 1; i <= 47; i++)
                    {
                        string suffix = "_" + i.ToString("D2");
                        if (name.EndsWith(suffix, System.StringComparison.OrdinalIgnoreCase))
                        {
                            dynamicPrefix = name.Substring(0, name.Length - suffix.Length);
                            break;
                        }
                    }
                    if (dynamicPrefix != folderName) break;
                }
            }

            RuleTile ruleTile = ScriptableObject.CreateInstance<RuleTile>();
            if (ruleTile == null)
            {
                EditorUtility.DisplayDialog("Error", "RuleTile class could not be found.\\nMake sure '2D Tilemap Extras' package is installed in your Project settings.", "OK");
                return;
            }

            ruleTile.m_TilingRules = new List<RuleTile.TilingRule>();

            int matchedCount = 0;
            foreach (var def in TileDefinitions)
            {
                Sprite spr = FindSpriteForTile(selectedPath, def, dynamicPrefix);
                if (spr == null)
                {
                    continue;
                }

                matchedCount++;

                RuleTile.TilingRule rule = new RuleTile.TilingRule();
                rule.m_Sprites = new Sprite[] { spr };
                rule.m_Output = RuleTile.TilingRule.OutputSprite.Single;

                // Unity 6 uses List<int> for m_Neighbors (0: DontCare, 1: This, 2: NotThis)
                // Directions order: 0: TL, 1: T, 2: TR, 3: L, 4: R, 5: BL, 6: B, 7: BR
                rule.m_Neighbors = new List<int>()
                {
                    // 0: TL
                    (def.top && def.left) ? (def.topLeft ? 1 : 2) : 0,
                    // 1: T
                    def.top ? 1 : 2,
                    // 2: TR
                    (def.top && def.right) ? (def.topRight ? 1 : 2) : 0,
                    // 3: L
                    def.left ? 1 : 2,
                    // 4: R
                    def.right ? 1 : 2,
                    // 5: BL
                    (def.bottom && def.left) ? (def.bottomLeft ? 1 : 2) : 0,
                    // 6: B
                    def.bottom ? 1 : 2,
                    // 7: BR
                    (def.bottom && def.right) ? (def.bottomRight ? 1 : 2) : 0
                };

                ruleTile.m_TilingRules.Add(rule);
            }

            if (matchedCount == 0)
            {
                EditorUtility.DisplayDialog("Error", "No matching tile images with index markers (e.g. _01, _02, ..., _47) or default names found inside: '" + folderName + "' using prefix: '" + dynamicPrefix + "'", "OK");
                return;
            }

            // Set default base sprite (Cross_d1111 falls back to isolated)
            var defaultDef = TileDefinitions[TileDefinitions.Length - 1]; // cross_d1111
            ruleTile.m_DefaultSprite = FindSpriteForTile(selectedPath, defaultDef, dynamicPrefix) ?? FindSpriteForTile(selectedPath, TileDefinitions[0], dynamicPrefix);

            string savePath = selectedPath + "/" + folderName + "_RuleTile.asset";
            AssetDatabase.CreateAsset(ruleTile, savePath);
            EditorUtility.SetDirty(ruleTile); // Guarantee the new tiling rules are written to disk
            AssetDatabase.SaveAssets();
            AssetDatabase.Refresh();

            EditorUtility.FocusProjectWindow();
            Selection.activeObject = ruleTile;

            EditorUtility.DisplayDialog("Success!", "Rule Tile asset generated successfully!\\nPath: " + savePath + "\\nTotal configure-connected rules: " + ruleTile.m_TilingRules.Count, "OK");
        }

        private static Sprite FindSpriteForTile(string folderPath, TileRuleDefinition def, string dynamicPrefix)
        {
            string numStr = (def.id + 1).ToString("D2");
            
            // Priority 1: Match dynamicPrefix with double-digit number
            string path1 = folderPath + "/" + dynamicPrefix + "_" + numStr + ".png";
            Sprite sprite = AssetDatabase.LoadAssetAtPath<Sprite>(path1);
            if (sprite != null) return sprite;

            // Priority 2: Match dynamicPrefix with name or key
            string path2 = folderPath + "/" + dynamicPrefix + "_" + def.name + ".png";
            sprite = AssetDatabase.LoadAssetAtPath<Sprite>(path2);
            if (sprite != null) return sprite;

            string path3 = folderPath + "/" + dynamicPrefix + "_" + def.key + ".png";
            sprite = AssetDatabase.LoadAssetAtPath<Sprite>(path3);
            if (sprite != null) return sprite;

            // Fallback directory scan (robust match of ends)
            if (System.IO.Directory.Exists(folderPath))
            {
                string[] files = System.IO.Directory.GetFiles(folderPath, "*.png");
                foreach (string file in files)
                {
                    string normalized = file.Replace("\\\\", "/").Replace("\\", "/");
                    string fileName = System.IO.Path.GetFileName(normalized);

                    if (fileName.EndsWith("_" + numStr + ".png", System.StringComparison.OrdinalIgnoreCase) ||
                        fileName.EndsWith("_" + def.name + ".png", System.StringComparison.OrdinalIgnoreCase) ||
                        fileName.EndsWith("_" + def.key + ".png", System.StringComparison.OrdinalIgnoreCase) ||
                        fileName.Equals(numStr + ".png", System.StringComparison.OrdinalIgnoreCase))
                    {
                        sprite = AssetDatabase.LoadAssetAtPath<Sprite>(normalized);
                        if (sprite != null) return sprite;
                    }
                }
            }

            return null;
        }
    }
}
#endif
`;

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

      // Add the Unity Editor Helper C# Script (RuleTileBuilder.cs)
      zip.file("RuleTileBuilder.cs", RULE_TILE_BUILDER_CS);

      // Add a helpful README text file
      const readmeContent = `[TileWeaver] Unity 2D Rule Tile Import Guider
===================================================

본 ZIP 압축파일에는 ${tiles.length}장의 오토타일용 PNG 원본 스프라이트들과 함께,
유니티 룰 타일(Rule Tile) 작업을 '딸깍' 한 번에 연동해 주는 전용 에디터 스크립트 "RuleTileBuilder.cs"가 함께 동봉되어 있습니다.

아래 가이드를 따라 1초 만에 유니티에 인스턴트 등록해 보세요!

[ 사용 방법 (How to use) ]

1. 생성된 에셋 폴더 통째로 드래그 앤 드롭:
   - 다운로드한 ZIP 압축을 풉니다.
   - PNG 이미지 파일들 및 "RuleTileBuilder.cs" 가 들어있는 폴더를 유니티 프로젝트(Unity Project Window) 내의 "Assets" 폴더 밑 아무 곳에나 드래그 인 합니다.
   * 주의: RuleTileBuilder.cs는 반드시 Assets/ 하위에 자유롭게 보관되어 있어야 합니다. (Editor 폴더 아래에 넣으셔도 좋습니다.)

2. 룰 타일 '딸깍' 빌드 실행:
   - 유니티 프로젝트 창(Project Window)에서 방금 PNG 타일들이 들어있는 '해당 폴더' 자체를 우클릭(Right-Click)합니다.
   - 컨텍스트 메뉴 내에 활성화되어 있는 [ Assets > TileWeaver > Create Rule Tile from Folder ] 메뉴를 클릭합니다.

3. 생성 완료 및 브러시 페인팅:
   - 해당 폴더 하위에 "(폴더이름)_RuleTile.asset" 에셋 파일이 실시간으로 자동 생성됩니다.
   - 47개 연결 조건과 8방향 비트마스크, 기본 바닥 타일 프리셋이 완벽하게 초기 세팅된 상태입니다!
   - 해당 룰 타일을 타일맵 팔레트(Tilemap Palette)에 올려 바로 하이어라키에서 그리시면 됩니다!

※ 필수 참고 사항: RuleTile 기능을 유니티에서 사용하려면 2D Tilemap Extras(또는 2D Tilemap 관련 패키지)가 프로젝트에 설치되어 있어야 합니다. 클래스 에러가 발생할 경우 유니티 'Package Manager'를 열고 2D Tilemap Extras 패키지를 설치해 주십시오.

TileWeaver AI
`;
      zip.file("README.txt", readmeContent);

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

      {/* Unity Auto Import Guide Callout */}
      <div className="bg-[#c5a059]/5 border border-[#c5a059]/20 rounded p-4 flex flex-col sm:flex-row items-start gap-3">
        <HelpCircle className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <h4 className="font-serif italic font-bold text-[#c5a059] text-xs">
            ⚡ 기획서 5번 항목: [Unity 룰 타일 '딸깍' 연동] 기능 가동 중!
          </h4>
          <p className="text-slate-400 leading-relaxed">
            ZIP 파일 안에는 생성된 {tiles.length}종의 PNG 이미지뿐만 아니라, 유니티용 자동 배치 에디터 스크립트 <strong>RuleTileBuilder.cs</strong>와 사용 가이드(README.txt)가 함께 동봉되어 제공됩니다. 유니티 프로젝트에 폴더째 드래그한 다음, 해당 폴더를 <strong>우클릭</strong>하고 <code className="bg-black/50 px-1.5 py-0.5 border border-white/10 rounded text-[#c5a059] font-mono text-[10px]">Assets/TileWeaver/Create Rule Tile from Folder</code>를 실행하면 복잡한 룰 타일 세팅이 1초 만에 자동 완성됩니다!
          </p>
        </div>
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
