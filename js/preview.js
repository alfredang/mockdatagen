// ============================================
// Preview Table Renderer
// ============================================

const MAX_PREVIEW_ROWS = 20;
const MAX_CELL_LENGTH = 60;

/**
 * Render preview table
 * @param {Array} data - Full dataset
 * @param {Array} fields - Field definitions
 * @param {HTMLElement} container - Container element
 */
export function renderPreview(data, fields, container) {
  if (!data || data.length === 0 || fields.length === 0) {
    container.innerHTML = '<p class="text-muted" style="padding:20px;text-align:center">No data to preview.</p>';
    return;
  }

  const previewData = data.slice(0, MAX_PREVIEW_ROWS);
  const fieldNames = fields.map(f => f.name);

  let html = '<table class="preview-table"><thead><tr>';
  html += '<th>#</th>';
  for (const name of fieldNames) {
    html += `<th>${escapeHTML(name)}</th>`;
  }
  html += '</tr></thead><tbody>';

  for (let i = 0; i < previewData.length; i++) {
    const row = previewData[i];
    html += '<tr>';
    html += `<td class="text-muted">${i + 1}</td>`;
    for (const name of fieldNames) {
      const val = row[name];
      if (val === null || val === undefined) {
        html += '<td><span class="null-badge">NULL</span></td>';
      } else {
        const str = String(val);
        const display = str.length > MAX_CELL_LENGTH
          ? escapeHTML(str.substring(0, MAX_CELL_LENGTH)) + '...'
          : escapeHTML(str);
        const title = str.length > MAX_CELL_LENGTH ? ` title="${escapeAttr(str)}"` : '';
        html += `<td${title}>${display}</td>`;
      }
    }
    html += '</tr>';
  }

  html += '</tbody></table>';
  container.innerHTML = html;
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
