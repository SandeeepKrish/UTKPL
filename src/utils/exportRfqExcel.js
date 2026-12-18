import ExcelJS from 'exceljs'
import { categories, fields } from '../data/fields.js'

const XLSX_MIME =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

const BORDER_THIN = {
  top: { style: 'thin', color: { argb: 'FFD1D5DB' } },
  left: { style: 'thin', color: { argb: 'FFD1D5DB' } },
  bottom: { style: 'thin', color: { argb: 'FFD1D5DB' } },
  right: { style: 'thin', color: { argb: 'FFD1D5DB' } },
}

const HEADER_BORDER = {
  top: { style: 'thin', color: { argb: 'FF0B5E86' } },
  left: { style: 'thin', color: { argb: 'FF374151' } },
  bottom: { style: 'medium', color: { argb: 'FF7AB648' } },
  right: { style: 'thin', color: { argb: 'FF374151' } },
}

/**
 * Sanitize a worksheet name to satisfy Excel's 31-character limit,
 * disallowed character rules, and case-insensitive uniqueness.
 */
export function sanitizeSheetName(rawName, usedNames) {
  const cleaned = String(rawName || 'Product')
    .replace(/[:\\/?*[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const base = cleaned || 'Product'

  let candidate = base.slice(0, 31).trim() || 'Product'
  let suffix = 2
  while (usedNames.has(candidate.toLowerCase())) {
    const tag = ` (${suffix})`
    candidate = `${base.slice(0, 31 - tag.length).trim()}${tag}`
    suffix += 1
  }
  usedNames.add(candidate.toLowerCase())
  return candidate
}

function formatTimestamp(iso) {
  const date = iso ? new Date(iso) : new Date()
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function summarizeFilledFields(values = {}) {
  const parts = []
  for (const field of fields) {
    const val = values[field.name]?.trim()
    if (val) {
      parts.push(`${field.label}: ${val}`)
    }
  }
  return parts.length > 0 ? parts.join(' | ') : 'No individual properties filled'
}

function styleBanner(sheet, title, subtitle, columnCount) {
  const endCol = Math.max(columnCount, 4)
  sheet.mergeCells(1, 1, 1, endCol)
  const titleCell = sheet.getCell(1, 1)
  titleCell.value = title
  titleCell.font = { name: 'Calibri', size: 14, bold: true, color: { argb: 'FFFFFFFF' } }
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0B5E86' } }
  titleCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
  sheet.getRow(1).height = 28

  sheet.mergeCells(2, 1, 2, endCol)
  const subCell = sheet.getCell(2, 1)
  subCell.value = subtitle
  subCell.font = { name: 'Calibri', size: 10, italic: true, color: { argb: 'FF4B5563' } }
  subCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF3F4F6' } }
  subCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 }
  sheet.getRow(2).height = 20

  sheet.getRow(3).height = 8
}

function styleHeaderRow(row) {
  row.height = 26
  row.eachCell((cell) => {
    cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFFFF' } }
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1C1C1C' } }
    cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true }
    cell.border = HEADER_BORDER
  })
}

function applyColumnWidths(sheet, headers, rows, minWidth = 14, maxWidth = 44) {
  headers.forEach((header, idx) => {
    let maxLen = String(header).length
    for (const rowVals of rows) {
      const val = String(rowVals[idx] ?? '')
      const longestLine = val
        .split('\n')
        .reduce((acc, line) => Math.max(acc, line.length), 0)
      maxLen = Math.max(maxLen, longestLine)
    }
    sheet.getColumn(idx + 1).width = Math.min(Math.max(maxLen + 4, minWidth), maxWidth)
  })
}

function groupByCategory(items) {
  const map = new Map()
  for (const item of items) {
    const key = item.category || 'Uncategorized'
    if (!map.has(key)) map.set(key, [])
    map.get(key).push(item)
  }

  const ordered = []
  for (const cat of categories) {
    if (map.has(cat)) {
      ordered.push([cat, map.get(cat)])
      map.delete(cat)
    }
  }
  for (const entry of map.entries()) {
    ordered.push(entry)
  }
  return ordered
}

/**
 * Build an ExcelJS Workbook containing an "RFQ Summary" sheet and one
 * dedicated worksheet per product category present in `items`.
 */
export function buildRfqWorkbook(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Cannot export an empty RFQ.')
  }

  const workbook = new ExcelJS.Workbook()
  workbook.creator = 'UTKPL Build a Solution'
  workbook.created = new Date()

  const generatedLabel = formatTimestamp(new Date().toISOString())
  const usedSheetNames = new Set(['rfq summary'])
  const grouped = groupByCategory(items)

  const categorySheetMap = new Map()
  for (const [category] of grouped) {
    categorySheetMap.set(category, sanitizeSheetName(category, usedSheetNames))
  }

  // 1. Summary sheet
  const summarySheet = workbook.addWorksheet('RFQ Summary', {
    views: [{ state: 'frozen', ySplit: 4 }],
  })
  const summaryHeaders = [
    'Item #',
    'Product Category',
    'Category Sheet',
    'Filled Fields',
    'Selected Specifications',
    'Description / Additional Features',
    'Added At',
  ]
  styleBanner(
    summarySheet,
    'UTKPL — Request for Quote (RFQ) Summary',
    `Generated: ${generatedLabel}   |   Total Items: ${items.length}   |   Product Categories: ${grouped.length}`,
    summaryHeaders.length,
  )

  const summaryHeaderRow = summarySheet.getRow(4)
  summaryHeaderRow.values = summaryHeaders
  styleHeaderRow(summaryHeaderRow)

  const summaryRows = items.map((item, idx) => {
    const values = item.values || {}
    const filledCount = fields.filter((f) => Boolean(values[f.name]?.trim())).length
    return [
      idx + 1,
      item.category,
      categorySheetMap.get(item.category),
      `${filledCount} / ${fields.length}`,
      summarizeFilledFields(values),
      item.description?.trim() || '—',
      formatTimestamp(item.createdAt),
    ]
  })

  summaryRows.forEach((rowValues, idx) => {
    const row = summarySheet.getRow(5 + idx)
    row.values = rowValues
    row.height = 24
    const bg = idx % 2 === 1 ? 'FFF9FAFB' : 'FFFFFFFF'
    row.eachCell((cell, colNumber) => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } }
      cell.border = BORDER_THIN
      cell.alignment = {
        vertical: 'top',
        horizontal: colNumber === 1 || colNumber === 4 ? 'center' : 'left',
        wrapText: true,
      }
      cell.font = {
        name: 'Calibri',
        size: 10,
        bold: colNumber === 2,
        color: { argb: 'FF111827' },
      }
    })
  })

  applyColumnWidths(summarySheet, summaryHeaders, summaryRows, 12, 48)
  summarySheet.getColumn(1).width = 9
  summarySheet.getColumn(4).width = 14

  // 2. Per-product worksheets
  for (const [category, catItems] of grouped) {
    const sheetName = categorySheetMap.get(category)
    const sheet = workbook.addWorksheet(sheetName, {
      views: [{ state: 'frozen', ySplit: 4 }],
    })

    const headers = [
      'Item #',
      'Description / Additional Features',
      ...fields.map((f) => f.label),
      'Added At',
    ]

    styleBanner(
      sheet,
      `UTKPL — ${category} Specification`,
      `Items Requested: ${catItems.length}   |   Generated: ${generatedLabel}`,
      headers.length,
    )

    const headerRow = sheet.getRow(4)
    headerRow.values = headers
    styleHeaderRow(headerRow)

    const dataRows = catItems.map((item, idx) => {
      const values = item.values || {}
      return [
        idx + 1,
        item.description?.trim() || '—',
        ...fields.map((f) => values[f.name]?.trim() || 'Not specified'),
        formatTimestamp(item.createdAt),
      ]
    })

    dataRows.forEach((rowValues, idx) => {
      const row = sheet.getRow(5 + idx)
      row.values = rowValues
      row.height = 24
      const bg = idx % 2 === 1 ? 'FFF9FAFB' : 'FFFFFFFF'
      row.eachCell((cell, colNumber) => {
        const isNotSpecified = cell.value === 'Not specified'
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } }
        cell.border = BORDER_THIN
        cell.alignment = {
          vertical: 'top',
          horizontal: colNumber === 1 ? 'center' : 'left',
          wrapText: true,
        }
        cell.font = {
          name: 'Calibri',
          size: 10,
          italic: isNotSpecified,
          bold: !isNotSpecified && colNumber === 2,
          color: { argb: isNotSpecified ? 'FF9CA3AF' : 'FF111827' },
        }
      })
    })

    applyColumnWidths(sheet, headers, dataRows, 15, 42)
    sheet.getColumn(1).width = 9
    sheet.getColumn(2).width = 38
  }

  return workbook
}

/**
 * Generate an `.xlsx` file from `items` and trigger a browser download.
 */
export async function exportRfqToExcel(items, filename) {
  const workbook = buildRfqWorkbook(items)
  const buffer = await workbook.xlsx.writeBuffer()
  const blob = new Blob([buffer], { type: XLSX_MIME })

  const dateStamp = new Date().toISOString().slice(0, 10)
  const targetName = filename || `UTKPL-RFQ-${dateStamp}.xlsx`

  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = targetName
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)

  return targetName
}
