// ============================================
// CSV Generation & Export
// ============================================

/**
 * Generate RFC 4180 compliant CSV string
 * @param {Array} data - Array of row objects
 * @param {Array} fields - Field definitions (for column order)
 * @returns {string} CSV string
 */
export function generateCSV(data, fields) {
  const fieldNames = fields.map(f => f.name);
  const rows = [];

  // Header row
  rows.push(fieldNames.map(escapeCSVValue).join(','));

  // Data rows
  for (const row of data) {
    const cells = fieldNames.map(name => {
      const val = row[name];
      if (val === null || val === undefined) return '';
      return escapeCSVValue(String(val));
    });
    rows.push(cells.join(','));
  }

  // UTF-8 BOM for Excel compatibility
  return '\uFEFF' + rows.join('\r\n');
}

/**
 * Escape a single CSV value per RFC 4180
 */
function escapeCSVValue(val) {
  // Must quote if contains comma, double quote, newline, or leading/trailing whitespace
  if (val.includes(',') || val.includes('"') || val.includes('\n') || val.includes('\r') || val !== val.trim()) {
    return '"' + val.replace(/"/g, '""') + '"';
  }
  return val;
}

/**
 * Download CSV as file
 * @param {string} csvString - CSV content
 * @param {string} filename - Download filename
 */
export function downloadCSV(csvString, filename) {
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || 'mock_data.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
