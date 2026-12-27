export const MAX_SHEET_ROWS = 100;
export const MAX_SHEET_COLS = 26;

export interface SheetMergeRange {
  start_row_index?: number;
  end_row_index?: number;
  start_column_index?: number;
  end_column_index?: number;
}

export interface SheetGridProperties {
  frozen_row_count?: number;
  frozen_column_count?: number;
  row_count?: number;
  column_count?: number;
}

export interface SheetMeta {
  sheet_id?: string;
  title?: string;
  index?: number;
  hidden?: boolean;
  resource_type?: string;
  grid_properties?: SheetGridProperties;
  merges?: SheetMergeRange[];
}

export interface SheetValuesResponse {
  code?: number;
  msg?: string;
  data?: {
    revision?: number;
    spreadsheetToken?: string;
    valueRange?: {
      majorDimension?: string;
      range?: string;
      revision?: number;
      values?: unknown[][];
    };
  };
}

/**
 * 拆分飞书 Docx Sheet Block 的 token（格式：spreadsheetToken_sheetId）。
 * 使用 lastIndexOf('_') 避免 spreadsheetToken 本身包含下划线时误拆。
 */
export function parseSheetBlockToken(token: string): { spreadsheetToken: string; sheetId: string } | null {
  const idx = token.lastIndexOf('_');
  if (idx <= 0 || idx >= token.length - 1) {
    return null;
  }
  return {
    spreadsheetToken: token.slice(0, idx),
    sheetId: token.slice(idx + 1),
  };
}

/**
 * 0-indexed 列索引转 A1 表示法的列字母（0 -> A, 25 -> Z, 26 -> AA）。
 */
export function columnIndexToLetter(index: number): string {
  if (index < 0 || !Number.isInteger(index)) {
    throw new Error(`Invalid column index: ${index}`);
  }
  let result = '';
  let n = index;
  while (n >= 0) {
    result = String.fromCharCode((n % 26) + 65) + result;
    n = Math.floor(n / 26) - 1;
  }
  return result;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeAttr(text: string): string {
  return escapeHtml(text);
}

function isSafeHttpUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

/**
 * 收集单元格富文本中涉及的 @用户 open_id，便于批量拉取用户名。
 */
export function collectSheetMentionUserIds(values: unknown[][], userIds: Set<string>): void {
  const visit = (val: unknown): void => {
    if (!val || typeof val !== 'object') return;
    if (Array.isArray(val)) {
      val.forEach(visit);
      return;
    }
    const obj = val as Record<string, unknown>;
    if (obj.type === 'mention' && typeof obj.user_id === 'string' && obj.user_id) {
      userIds.add(obj.user_id);
    }
  };
  for (const row of values) {
    if (!Array.isArray(row)) continue;
    for (const cell of row) {
      visit(cell);
    }
  }
}

/**
 * 防御性格式化飞书 Sheets v2 单元格值（支持字符串、数值、布尔、富文本数组及特殊对象）。
 */
export function formatSheetCellValue(value: unknown, userCache?: Map<string, string>): string {
  if (value === null || value === undefined) {
    return '';
  }
  if (typeof value === 'string') {
    return escapeHtml(value).replace(/\r?\n/g, '<br>');
  }
  if (typeof value === 'number' || typeof value === 'boolean') {
    return escapeHtml(String(value));
  }
  if (Array.isArray(value)) {
    return value.map(item => formatSheetCellValue(item, userCache)).join('');
  }
  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const type = obj.type;
    if (type === 'url') {
      const text = typeof obj.text === 'string' ? obj.text : (typeof obj.text === 'number' ? String(obj.text) : '');
      const rawLink = typeof obj.link === 'string' && obj.link ? obj.link : text;
      if (rawLink && isSafeHttpUrl(rawLink)) {
        return `<a href="${escapeAttr(rawLink)}" target="_blank">${escapeHtml(text || rawLink)}</a>`;
      }
      return escapeHtml(text || rawLink).replace(/\r?\n/g, '<br>');
    }
    if (type === 'mention') {
      const text = typeof obj.text === 'string' ? obj.text : '';
      const rawLink = typeof obj.link === 'string' ? obj.link : '';
      if (rawLink && isSafeHttpUrl(rawLink)) {
        return `<a href="${escapeAttr(rawLink)}" target="_blank">${escapeHtml(text || rawLink)}</a>`;
      }
      const userId = typeof obj.user_id === 'string' ? obj.user_id : '';
      if (userId) {
        const userName = userCache?.get(userId);
        if (userName) {
          return escapeHtml(userName);
        }
        return escapeHtml(text || `@${userId}`);
      }
      return escapeHtml(text).replace(/\r?\n/g, '<br>');
    }
    if (type === 'text') {
      const text = obj.text === null || obj.text === undefined ? '' : String(obj.text);
      return escapeHtml(text).replace(/\r?\n/g, '<br>');
    }
    if (type === 'embed-image') {
      return '[图片]';
    }
    if (type === 'attachment') {
      const label = obj.text || obj.name || obj.fileToken || '文件';
      return `[附件: ${escapeHtml(String(label))}]`;
    }
    if (typeof obj.text === 'string' || typeof obj.text === 'number') {
      return escapeHtml(String(obj.text)).replace(/\r?\n/g, '<br>');
    }
    return '';
  }
  return '';
}

function isNonEmptyCellValue(value: unknown): boolean {
  if (value === null || value === undefined) {
    return false;
  }
  if (typeof value === 'string') {
    return value !== '';
  }
  return true;
}

/**
 * 裁剪尾部全空行和全空列，同时保留落在上限内的有效合并单元格边界。
 */
export function trimEmptyTrailingBounds(
  values: unknown[][],
  merges: SheetMergeRange[] | undefined,
  maxRows: number,
  maxCols: number,
): { rows: number; cols: number } {
  if (maxRows <= 0 || maxCols <= 0) {
    return { rows: 0, cols: 0 };
  }

  let maxRowIdx = -1;
  let maxColIdx = -1;

  const rowLimit = Math.min(values.length, maxRows);
  for (let r = 0; r < rowLimit; r++) {
    const row = values[r];
    if (!Array.isArray(row)) continue;
    const colLimit = Math.min(row.length, maxCols);
    for (let c = 0; c < colLimit; c++) {
      if (isNonEmptyCellValue(row[c])) {
        if (r > maxRowIdx) maxRowIdx = r;
        if (c > maxColIdx) maxColIdx = c;
      }
    }
  }

  const hasAnyValue = maxRowIdx >= 0 && maxColIdx >= 0;
  let hasValidMerge = false;

  if (merges && merges.length > 0) {
    for (const merge of merges) {
      const startRow = merge.start_row_index ?? -1;
      const startCol = merge.start_column_index ?? -1;
      const endRow = merge.end_row_index ?? startRow;
      const endCol = merge.end_column_index ?? startCol;
      if (startRow < 0 || startCol < 0 || startRow >= maxRows || startCol >= maxCols) {
        continue;
      }
      if (endRow < startRow || endCol < startCol) {
        continue;
      }
      const clampedEndRow = Math.min(endRow, maxRows - 1);
      const clampedEndCol = Math.min(endCol, maxCols - 1);
      const startHasValue = isNonEmptyCellValue(values[startRow]?.[startCol]);
      if (startHasValue || !hasAnyValue) {
        if (clampedEndRow > maxRowIdx) maxRowIdx = clampedEndRow;
        if (clampedEndCol > maxColIdx) maxColIdx = clampedEndCol;
        hasValidMerge = true;
      }
    }
  }

  if (!hasAnyValue && !hasValidMerge) {
    return { rows: 0, cols: 0 };
  }

  return {
    rows: maxRowIdx + 1,
    cols: maxColIdx + 1,
  };
}

export interface RenderSheetTableParams {
  values: unknown[][];
  merges?: SheetMergeRange[];
  rowCount: number;
  colCount: number;
  forceTableHeader: boolean;
  userCache?: Map<string, string>;
  truncatedNotice?: string;
}

/**
 * 将电子表格二维数据与合并信息渲染为 RoboMaster 论坛兼容的 HTML 表格。
 */
export function renderSheetTable(params: RenderSheetTableParams): string {
  const { values, merges, rowCount, colCount, forceTableHeader, userCache, truncatedNotice } = params;
  const { rows, cols } = trimEmptyTrailingBounds(values, merges, rowCount, colCount);

  if (rows === 0 || cols === 0) {
    return `<p>（空电子表格）</p>${truncatedNotice ? `<p>${escapeHtml(truncatedNotice)}</p>` : ''}`;
  }

  // 构建合并单元格起点映射与占用矩阵（v3 merges 为 0-indexed 闭区间）
  const mergeSpanMap = new Map<string, { rowSpan: number; colSpan: number }>();
  const occupied: boolean[][] = Array.from({ length: rows }, () => Array(cols).fill(false));

  if (merges && merges.length > 0) {
    for (const merge of merges) {
      const startRow = merge.start_row_index ?? -1;
      const startCol = merge.start_column_index ?? -1;
      const endRow = merge.end_row_index ?? startRow;
      const endCol = merge.end_column_index ?? startCol;
      if (startRow < 0 || startCol < 0 || startRow >= rows || startCol >= cols) {
        continue;
      }
      if (endRow < startRow || endCol < startCol) {
        continue;
      }
      if (occupied[startRow][startCol]) {
        continue;
      }

      const clampedEndRow = Math.min(endRow, rows - 1);
      const clampedEndCol = Math.min(endCol, cols - 1);
      const rowSpan = clampedEndRow - startRow + 1;
      const colSpan = clampedEndCol - startCol + 1;

      mergeSpanMap.set(`${startRow},${startCol}`, { rowSpan, colSpan });
      for (let r = startRow; r <= clampedEndRow; r++) {
        for (let c = startCol; c <= clampedEndCol; c++) {
          if (r === startRow && c === startCol) continue;
          occupied[r][c] = true;
        }
      }
    }
  }

  let html = `<table data-new-ship='yes' data-font-node='' data-topic='' style="width: 100%; table-layout: fixed;"><tbody>`;
  for (let r = 0; r < rows; r++) {
    html += `<tr>`;
    const tag = forceTableHeader && r === 0 ? 'th' : 'td';
    for (let c = 0; c < cols; c++) {
      if (occupied[r][c]) {
        continue;
      }
      const span = mergeSpanMap.get(`${r},${c}`);
      const rowSpan = span?.rowSpan ?? 1;
      const colSpan = span?.colSpan ?? 1;
      const cellContent = formatSheetCellValue(values[r]?.[c], userCache);
      html += `<${tag} colspan="${colSpan}" rowspan="${rowSpan}" width="auto" style=""><p>${cellContent}</p></${tag}>`;
    }
    html += `</tr>`;
  }
  html += `</tbody></table>`;

  if (truncatedNotice) {
    html += `<p>${escapeHtml(truncatedNotice)}</p>`;
  }

  return html;
}

/**
 * 将电子表格 API 错误格式化为可读的降级 HTML 提示。
 */
export function formatSheetError(error: unknown, token: string): string {
  const err = error as {
    code?: number;
    msg?: string;
    message?: string;
    response?: { status?: number; data?: { code?: number; msg?: string } };
  };

  const code = err?.code ?? err?.response?.data?.code;
  const status = err?.response?.status;
  const rawMsg = err?.msg ?? err?.response?.data?.msg ?? err?.message ?? String(error);
  const safeToken = escapeHtml(token);

  if (code === 99991672 || code === 99991663 || code === 99991679) {
    return `<p>电子表格转换失败（缺少应用权限）: ${safeToken}。请在飞书自建应用后台开通 sheets:spreadsheet:readonly（或 drive:drive:readonly）权限并重新发布版本。</p>`;
  }
  if (code === 1310213 || status === 403) {
    return `<p>电子表格转换失败（无阅读权限）: ${safeToken}。请确认机器人/应用已获授予该电子表格的阅读权限。</p>`;
  }
  if (code === 1310214 || status === 404) {
    return `<p>电子表格转换失败（表格不存在）: ${safeToken}</p>`;
  }
  if (code === 1310249) {
    return `<p>电子表格转换失败（表格已删除）: ${safeToken}</p>`;
  }

  return `<p>电子表格转换失败: ${safeToken}（${escapeHtml(rawMsg)}）</p>`;
}
