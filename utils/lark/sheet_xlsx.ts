import { strFromU8, unzipSync } from 'fflate';
import { XMLParser } from 'fast-xml-parser';
import { MAX_SHEET_COLS, MAX_SHEET_ROWS } from '@/utils/lark/sheet';

export interface SheetCellBorderSide {
  style: 'solid' | 'dashed' | 'dotted' | 'double';
  width: string;
  color: string;
}

export interface SheetCellBorder {
  top?: SheetCellBorderSide;
  right?: SheetCellBorderSide;
  bottom?: SheetCellBorderSide;
  left?: SheetCellBorderSide;
}

export interface SheetCellStyle {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  fontSizePx?: number; // 仅非默认 10pt 时写入
  color?: string; // 十六进制 #RRGGBB（过滤默认黑色 #000000）
  backgroundColor?: string; // 十六进制 #RRGGBB（仅 solid 填充）
  horizontalAlign?: 'left' | 'center' | 'right';
  border?: SheetCellBorder;
}

export type SheetUnsupportedObject = 'chart' | 'pivotTable' | 'drawing';

export interface SheetStyleData {
  cellStyles: Map<string, SheetCellStyle>; // key: `${rowIndex},${colIndex}` (0-indexed)
  colWidths: Map<number, number>; // 0-indexed 列号 -> 像素宽度
  hasHiddenDimensions?: boolean; // 存在隐藏行或隐藏列
  unsupportedObjects?: SheetUnsupportedObject[]; // 当前子表关联的图表/透视表/浮动对象
}

export type WorkbookStyleMap = Map<string, SheetStyleData>; // key: xl/workbook.xml 中 <sheet name="...">

const DEFAULT_BORDER_COLOR = '#1F2329';
const WORKSHEET_PATH_RE = /^xl\/worksheets\/sheet\d+\.xml$/i;
const WORKSHEET_RELS_PATH_RE = /^xl\/worksheets\/_rels\/sheet\d+\.xml\.rels$/i;
const DRAWING_RELS_PATH_RE = /^xl\/drawings\/_rels\/drawing\d+\.xml\.rels$/i;
// RoboMaster 论坛 WangEditor fontSizeList 实测白名单（单位 px），非白名单值会被编辑器丢弃
const FORUM_FONT_SIZE_LIST = [12, 13, 14, 15, 16, 19, 22, 24, 29, 32, 40, 48];

function snapToForumFontSize(pt: number): number {
  const rawPx = (pt * 4) / 3;
  let best = FORUM_FONT_SIZE_LIST[0];
  let bestDiff = Math.abs(rawPx - best);
  for (let i = 1; i < FORUM_FONT_SIZE_LIST.length; i++) {
    const candidate = FORUM_FONT_SIZE_LIST[i];
    const diff = Math.abs(rawPx - candidate);
    // 距离相等时取较大值
    if (diff <= bestDiff) {
      best = candidate;
      bestDiff = diff;
    }
  }
  return best;
}

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  parseAttributeValue: false,
  parseTagValue: false,
  removeNSPrefix: true,
  trimValues: false,
});

function toArray<T>(value: T | T[] | undefined | null): T[] {
  if (value === undefined || value === null) {
    return [];
  }
  return Array.isArray(value) ? value : [value];
}

function isObject(value: unknown): value is Record<string, any> {
  return typeof value === 'object' && value !== null;
}

function parseBoolTag(node: unknown): boolean {
  if (node === undefined || node === null) {
    return false;
  }
  if (node === '') {
    return true;
  }
  if (isObject(node)) {
    const val = node['@_val'];
    if (val === undefined || val === null || val === '') {
      return true;
    }
    const lower = String(val).toLowerCase();
    return lower !== 'false' && lower !== '0';
  }
  const lower = String(node).toLowerCase();
  return lower !== 'false' && lower !== '0';
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (v: number) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * 按 OOXML 规范应用 tint（-1..1）调整 RGB 亮度。
 */
function applyTintToHex(hex: string, tint: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6 || !Number.isFinite(tint) || tint === 0) {
    return `#${clean.toUpperCase()}`;
  }
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  let l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  if (tint < 0) {
    l = l * (1 + tint);
  } else {
    l = l * (1 - tint) + tint;
  }
  l = clamp(l, 0, 1);

  const hue2rgb = (p: number, q: number, t: number): number => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  let nr: number;
  let ng: number;
  let nb: number;
  if (s === 0) {
    nr = ng = nb = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    nr = hue2rgb(p, q, h + 1 / 3);
    ng = hue2rgb(p, q, h);
    nb = hue2rgb(p, q, h - 1 / 3);
  }

  return rgbToHex(nr * 255, ng * 255, nb * 255);
}

function parseThemeColors(themeXml: string | undefined): string[] {
  const defaults = [
    '#FFFFFF', // 0: lt1
    '#000000', // 1: dk1
    '#E7E6E6', // 2: lt2
    '#44546A', // 3: dk2
    '#4472C4', // 4: accent1
    '#ED7D31', // 5: accent2
    '#A5A5A5', // 6: accent3
    '#FFC000', // 7: accent4
    '#5B9BD5', // 8: accent5
    '#70AD47', // 9: accent6
    '#0563C1', // 10: hlink
    '#954F72', // 11: folHlink
  ];
  if (!themeXml) {
    return defaults;
  }
  const parsed = xmlParser.parse(themeXml);
  const scheme = parsed?.theme?.themeElements?.clrScheme;
  if (!isObject(scheme)) {
    return defaults;
  }

  const keys = [
    'lt1',
    'dk1',
    'lt2',
    'dk2',
    'accent1',
    'accent2',
    'accent3',
    'accent4',
    'accent5',
    'accent6',
    'hlink',
    'folHlink',
  ];

  return keys.map((key, idx) => {
    const entry = scheme[key];
    if (!isObject(entry)) return defaults[idx];
    const srgb = entry.srgbClr?.['@_val'];
    if (typeof srgb === 'string' && /^[0-9a-fA-F]{6}$/.test(srgb)) {
      return `#${srgb.toUpperCase()}`;
    }
    const sys = entry.sysClr?.['@_lastClr'];
    if (typeof sys === 'string' && /^[0-9a-fA-F]{6}$/.test(sys)) {
      return `#${sys.toUpperCase()}`;
    }
    return defaults[idx];
  });
}

function resolveXlsxColor(
  colorNode: unknown,
  themeColors: string[],
): { hex: string; themeIndex?: number; hasTint: boolean } | undefined {
  if (!isObject(colorNode)) {
    return undefined;
  }
  const rgb = colorNode['@_rgb'];
  if (typeof rgb === 'string') {
    const trimmed = rgb.trim();
    if (/^[0-9a-fA-F]{8}$/.test(trimmed)) {
      const alpha = trimmed.slice(0, 2);
      if (alpha === '00') {
        return undefined;
      }
      return { hex: `#${trimmed.slice(2).toUpperCase()}`, hasTint: false };
    }
    if (/^[0-9a-fA-F]{6}$/.test(trimmed)) {
      return { hex: `#${trimmed.toUpperCase()}`, hasTint: false };
    }
  }

  const themeAttr = colorNode['@_theme'];
  if (themeAttr !== undefined && themeAttr !== null && themeAttr !== '') {
    const themeIndex = parseInt(String(themeAttr), 10);
    if (Number.isInteger(themeIndex) && themeIndex >= 0 && themeIndex < themeColors.length) {
      const baseHex = themeColors[themeIndex];
      const tintAttr = colorNode['@_tint'];
      const tint = tintAttr !== undefined && tintAttr !== '' ? parseFloat(String(tintAttr)) : 0;
      const hasTint = Number.isFinite(tint) && tint !== 0;
      return {
        hex: hasTint ? applyTintToHex(baseHex, tint) : baseHex,
        themeIndex,
        hasTint,
      };
    }
  }

  return undefined;
}

function parseBorderSide(sideNode: unknown, themeColors: string[]): SheetCellBorderSide | undefined {
  if (!isObject(sideNode)) {
    return undefined;
  }
  const rawStyle = sideNode['@_style'];
  if (typeof rawStyle !== 'string' || !rawStyle || rawStyle === 'none') {
    return undefined;
  }

  let width = '1px';
  let style: SheetCellBorderSide['style'] = 'solid';
  switch (rawStyle) {
    case 'thin':
    case 'hair':
      width = '1px';
      style = 'solid';
      break;
    case 'medium':
      width = '2px';
      style = 'solid';
      break;
    case 'thick':
      width = '3px';
      style = 'solid';
      break;
    case 'dashed':
    case 'mediumDashed':
    case 'dashDot':
    case 'mediumDashDot':
    case 'dashDotDot':
    case 'mediumDashDotDot':
    case 'slantDashDot':
      width = '1px';
      style = 'dashed';
      break;
    case 'dotted':
      width = '1px';
      style = 'dotted';
      break;
    case 'double':
      width = '3px';
      style = 'double';
      break;
    default:
      width = '1px';
      style = 'solid';
      break;
  }

  const resolvedColor = resolveXlsxColor(sideNode.color, themeColors);
  return {
    width,
    style,
    color: resolvedColor?.hex ?? DEFAULT_BORDER_COLOR,
  };
}

interface ParsedFont {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  fontSizePx?: number;
  color?: string;
}

function parseFonts(styleSheet: Record<string, any>, themeColors: string[]): ParsedFont[] {
  const fontNodes = toArray(styleSheet?.fonts?.font);
  return fontNodes.map((font) => {
    if (!isObject(font)) return {};
    const parsed: ParsedFont = {};

    if (parseBoolTag(font.b)) parsed.bold = true;
    if (parseBoolTag(font.i)) parsed.italic = true;
    if (font.u !== undefined && font.u !== null) {
      const uVal = isObject(font.u) ? font.u['@_val'] : undefined;
      if (uVal !== 'none') {
        parsed.underline = true;
      }
    }
    if (parseBoolTag(font.strike)) parsed.strike = true;

    const szVal = isObject(font.sz) ? font.sz['@_val'] : undefined;
    if (szVal !== undefined && szVal !== '') {
      const pt = parseFloat(String(szVal));
      // 忽略飞书默认 10pt 及 API 写加粗时自动附带的 11pt，仅显式修改字号时吸附到论坛白名单
      if (Number.isFinite(pt) && pt > 0 && (pt < 9.5 || pt > 11.5)) {
        parsed.fontSizePx = snapToForumFontSize(pt);
      }
    }

    const color = resolveXlsxColor(font.color, themeColors);
    if (color && color.hex !== '#000000' && !(color.themeIndex === 1 && !color.hasTint)) {
      parsed.color = color.hex;
    }

    return parsed;
  });
}

function parseFills(styleSheet: Record<string, any>, themeColors: string[]): (string | undefined)[] {
  const fillNodes = toArray(styleSheet?.fills?.fill);
  return fillNodes.map((fill) => {
    const pattern = fill?.patternFill;
    if (!isObject(pattern) || pattern['@_patternType'] !== 'solid') {
      return undefined;
    }
    const fg = resolveXlsxColor(pattern.fgColor, themeColors);
    return fg?.hex;
  });
}

function parseBorders(styleSheet: Record<string, any>, themeColors: string[]): (SheetCellBorder | undefined)[] {
  const borderNodes = toArray(styleSheet?.borders?.border);
  return borderNodes.map((b) => {
    if (!isObject(b)) return undefined;
    const top = parseBorderSide(b.top, themeColors);
    const right = parseBorderSide(b.right, themeColors);
    const bottom = parseBorderSide(b.bottom, themeColors);
    const left = parseBorderSide(b.left, themeColors);
    if (!top && !right && !bottom && !left) {
      return undefined;
    }
    const border: SheetCellBorder = {};
    if (top) border.top = top;
    if (right) border.right = right;
    if (bottom) border.bottom = bottom;
    if (left) border.left = left;
    return border;
  });
}

function parseCellXfs(
  stylesXml: string | undefined,
  themeColors: string[],
): (SheetCellStyle | undefined)[] {
  if (!stylesXml) {
    return [];
  }
  const parsed = xmlParser.parse(stylesXml);
  const styleSheet = parsed?.styleSheet;
  if (!isObject(styleSheet)) {
    return [];
  }

  const fonts = parseFonts(styleSheet, themeColors);
  const fills = parseFills(styleSheet, themeColors);
  const borders = parseBorders(styleSheet, themeColors);
  const xfNodes = toArray(styleSheet?.cellXfs?.xf);

  return xfNodes.map((xf) => {
    if (!isObject(xf)) return undefined;
    const style: SheetCellStyle = {};

    const fontId = xf['@_fontId'] !== undefined ? parseInt(String(xf['@_fontId']), 10) : -1;
    if (Number.isInteger(fontId) && fontId >= 0 && fontId < fonts.length) {
      const f = fonts[fontId];
      if (f.bold) style.bold = true;
      if (f.italic) style.italic = true;
      if (f.underline) style.underline = true;
      if (f.strike) style.strike = true;
      if (f.fontSizePx !== undefined) style.fontSizePx = f.fontSizePx;
      if (f.color) style.color = f.color;
    }

    const fillId = xf['@_fillId'] !== undefined ? parseInt(String(xf['@_fillId']), 10) : -1;
    if (Number.isInteger(fillId) && fillId > 0 && fillId < fills.length) {
      const bg = fills[fillId];
      if (bg) style.backgroundColor = bg;
    }

    const borderId = xf['@_borderId'] !== undefined ? parseInt(String(xf['@_borderId']), 10) : -1;
    if (Number.isInteger(borderId) && borderId > 0 && borderId < borders.length) {
      const border = borders[borderId];
      if (border) style.border = border;
    }

    const horiz = xf.alignment?.['@_horizontal'];
    if (horiz === 'center' || horiz === 'right') {
      style.horizontalAlign = horiz;
    }

    return Object.keys(style).length > 0 ? style : undefined;
  });
}

function normalizeWorksheetPath(target: string): string {
  const cleaned = target.replace(/^\/+/, '');
  if (cleaned.startsWith('xl/')) {
    return cleaned;
  }
  return `xl/${cleaned}`;
}

function parseCellRef(ref: string): { row: number; col: number } | null {
  const m = /^([A-Z]+)(\d+)$/i.exec(ref);
  if (!m) return null;
  const colLetters = m[1].toUpperCase();
  const rowNum = parseInt(m[2], 10);
  if (!Number.isInteger(rowNum) || rowNum <= 0) return null;

  let col = 0;
  for (let i = 0; i < colLetters.length; i++) {
    col = col * 26 + (colLetters.charCodeAt(i) - 64);
  }
  return { row: rowNum - 1, col: col - 1 };
}

function normalizeXlPath(baseDir: string, target: string): string {
  const raw = target.replace(/^\/+/, '');
  const parts = (raw.startsWith('xl/') ? raw : `${baseDir}/${raw}`).split('/');
  const resolved: string[] = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      resolved.pop();
    } else {
      resolved.push(part);
    }
  }
  return resolved.join('/');
}

function isTruthyAttr(val: unknown): boolean {
  if (val === undefined || val === null) return false;
  const lower = String(val).toLowerCase();
  return lower === '1' || lower === 'true';
}

function detectWorksheetUnsupportedObjects(
  wsPath: string,
  getText: (path: string) => string | undefined,
): SheetUnsupportedObject[] | undefined {
  const lastSlash = wsPath.lastIndexOf('/');
  const wsDir = lastSlash >= 0 ? wsPath.slice(0, lastSlash) : 'xl/worksheets';
  const wsFile = lastSlash >= 0 ? wsPath.slice(lastSlash + 1) : wsPath;
  const wsRelsXml = getText(`${wsDir}/_rels/${wsFile}.rels`);
  if (!wsRelsXml) {
    return undefined;
  }

  const found = new Set<SheetUnsupportedObject>();
  const parsed = xmlParser.parse(wsRelsXml);
  for (const rel of toArray(parsed?.Relationships?.Relationship)) {
    if (!isObject(rel)) continue;
    const type = typeof rel['@_Type'] === 'string' ? rel['@_Type'] : '';
    const target = typeof rel['@_Target'] === 'string' ? rel['@_Target'] : '';
    if (type.includes('/pivotTable')) {
      found.add('pivotTable');
    } else if (type.includes('/chart')) {
      found.add('chart');
    } else if (type.includes('/drawing') && target) {
      const drawingPath = normalizeXlPath(wsDir, target);
      const dSlash = drawingPath.lastIndexOf('/');
      const dDir = dSlash >= 0 ? drawingPath.slice(0, dSlash) : 'xl/drawings';
      const dFile = dSlash >= 0 ? drawingPath.slice(dSlash + 1) : drawingPath;
      const drawingRelsXml = getText(`${dDir}/_rels/${dFile}.rels`);
      let drawingHasChart = false;
      if (drawingRelsXml) {
        const dParsed = xmlParser.parse(drawingRelsXml);
        for (const dRel of toArray(dParsed?.Relationships?.Relationship)) {
          if (!isObject(dRel)) continue;
          const dType = typeof dRel['@_Type'] === 'string' ? dRel['@_Type'] : '';
          if (dType.includes('/chart')) {
            drawingHasChart = true;
            found.add('chart');
          }
        }
      }
      if (!drawingHasChart) {
        found.add('drawing');
      }
    }
  }

  return found.size > 0 ? Array.from(found) : undefined;
}

function parseWorksheetStyles(
  worksheetXml: string,
  cellXfs: (SheetCellStyle | undefined)[],
): SheetStyleData {
  const cellStyles = new Map<string, SheetCellStyle>();
  const colWidths = new Map<number, number>();
  let hasHiddenDimensions = false;

  const parsed = xmlParser.parse(worksheetXml);
  const ws = parsed?.worksheet;
  if (!isObject(ws)) {
    return { cellStyles, colWidths };
  }

  for (const col of toArray(ws?.cols?.col)) {
    if (!isObject(col)) continue;
    if (isTruthyAttr(col['@_hidden'])) {
      hasHiddenDimensions = true;
    }
    const min = parseInt(String(col['@_min'] ?? ''), 10);
    const max = parseInt(String(col['@_max'] ?? ''), 10);
    const width = parseFloat(String(col['@_width'] ?? ''));
    if (!Number.isInteger(min) || !Number.isInteger(max) || !Number.isFinite(width) || width <= 0) {
      continue;
    }
    const px = clamp(Math.round(width * 8), 48, 480);
    const startCol = Math.max(0, min - 1);
    const endCol = Math.min(MAX_SHEET_COLS - 1, max - 1);
    for (let c = startCol; c <= endCol; c++) {
      colWidths.set(c, px);
    }
  }

  for (const row of toArray(ws?.sheetData?.row)) {
    if (!isObject(row)) continue;
    if (isTruthyAttr(row['@_hidden'])) {
      hasHiddenDimensions = true;
    }
    for (const cell of toArray(row.c)) {
      if (!isObject(cell)) continue;
      const ref = cell['@_r'];
      const sAttr = cell['@_s'];
      if (typeof ref !== 'string' || sAttr === undefined || sAttr === '') {
        continue;
      }
      const styleIdx = parseInt(String(sAttr), 10);
      if (!Number.isInteger(styleIdx) || styleIdx < 0 || styleIdx >= cellXfs.length) {
        continue;
      }
      const style = cellXfs[styleIdx];
      if (!style) {
        continue;
      }
      const coord = parseCellRef(ref);
      if (!coord || coord.row >= MAX_SHEET_ROWS || coord.col >= MAX_SHEET_COLS) {
        continue;
      }
      cellStyles.set(`${coord.row},${coord.col}`, style);
    }
  }

  return hasHiddenDimensions ? { cellStyles, colWidths, hasHiddenDimensions: true } : { cellStyles, colWidths };
}

/**
 * 纯内存解压并解析飞书导出的 .xlsx 文件，仅提取单元格样式、列宽、隐藏行列与未支持对象关系。
 * 不依赖 window.DOMParser，兼容 Chrome MV3 Background Service Worker。
 */
export function parseXlsxWorkbookStyles(bytes: Uint8Array): WorkbookStyleMap {
  const result: WorkbookStyleMap = new Map();
  const files = unzipSync(bytes, {
    filter: (file) => {
      const name = file.name;
      return (
        name === 'xl/workbook.xml' ||
        name === 'xl/_rels/workbook.xml.rels' ||
        name === 'xl/styles.xml' ||
        name === 'xl/theme/theme1.xml' ||
        WORKSHEET_PATH_RE.test(name) ||
        WORKSHEET_RELS_PATH_RE.test(name) ||
        DRAWING_RELS_PATH_RE.test(name)
      );
    },
  });

  const getText = (path: string): string | undefined => {
    const data = files[path];
    return data ? strFromU8(data) : undefined;
  };

  const workbookXml = getText('xl/workbook.xml');
  const relsXml = getText('xl/_rels/workbook.xml.rels');
  if (!workbookXml || !relsXml) {
    return result;
  }

  const themeColors = parseThemeColors(getText('xl/theme/theme1.xml'));
  const cellXfs = parseCellXfs(getText('xl/styles.xml'), themeColors);

  const relsParsed = xmlParser.parse(relsXml);
  const relMap = new Map<string, string>();
  for (const rel of toArray(relsParsed?.Relationships?.Relationship)) {
    if (!isObject(rel)) continue;
    const id = rel['@_Id'];
    const target = rel['@_Target'];
    if (typeof id === 'string' && typeof target === 'string') {
      relMap.set(id, normalizeWorksheetPath(target));
    }
  }

  const wbParsed = xmlParser.parse(workbookXml);
  for (const sheet of toArray(wbParsed?.workbook?.sheets?.sheet)) {
    if (!isObject(sheet)) continue;
    const sheetName = sheet['@_name'];
    const rId = sheet['@_id'];
    if (typeof sheetName !== 'string' || typeof rId !== 'string') {
      continue;
    }
    const wsPath = relMap.get(rId);
    if (!wsPath) continue;
    const wsXml = getText(wsPath);
    if (!wsXml) continue;

    const styleData = parseWorksheetStyles(wsXml, cellXfs);
    const unsupportedObjects = detectWorksheetUnsupportedObjects(wsPath, getText);
    if (unsupportedObjects) {
      styleData.unsupportedObjects = unsupportedObjects;
    }
    result.set(sheetName, styleData);
  }

  return result;
}
