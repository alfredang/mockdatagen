// ============================================
// MockDataGen - Main Application
// ============================================

import { FIELD_TYPES, getSettingsUI, buildTypeSelect, readSettingsFromDOM, getDefaultSettings } from './types.js';
import { getTheme, setTheme, getApiKeys, setApiKeys, getFieldConfig, setFieldConfig, getRowCount, setRowCount } from './storage.js';
import { generateDataset } from './generator.js';
import { isAIConfigured } from './ai.js';
import { renderPreview } from './preview.js';
import { generateCSV, downloadCSV } from './csv.js';

// --- State ---

let fieldIdCounter = 0;
let fields = [];
let currentData = null;

// --- DOM References ---

const fieldBuilder = document.getElementById('field-builder');
const btnAddField = document.getElementById('btn-add-field');
const btnGenerate = document.getElementById('btn-generate');
const btnExport = document.getElementById('btn-export');
const inputRowCount = document.getElementById('input-row-count');
const btnThemeToggle = document.getElementById('btn-theme-toggle');
const btnApiSettings = document.getElementById('btn-api-settings');
const modalApi = document.getElementById('modal-api');
const apiProvider = document.getElementById('api-provider');
const openaiKeyGroup = document.getElementById('openai-key-group');
const geminiKeyGroup = document.getElementById('gemini-key-group');
const apiKeyOpenai = document.getElementById('api-key-openai');
const apiKeyGemini = document.getElementById('api-key-gemini');
const btnSaveApi = document.getElementById('btn-save-api');
const previewSection = document.getElementById('preview-section');
const previewTableWrapper = document.getElementById('preview-table-wrapper');
const previewInfo = document.getElementById('preview-info');
const loadingOverlay = document.getElementById('loading-overlay');
const loadingText = document.getElementById('loading-text');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const toastContainer = document.getElementById('toast-container');

// --- Initialization ---

function init() {
  initTheme();
  initApiSettings();
  initRowCount();
  initFields();
  wireEvents();
}

// --- Theme ---

function initTheme() {
  const theme = getTheme();
  document.documentElement.dataset.theme = theme;
  updateThemeIcons(theme);
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  setTheme(next);
  updateThemeIcons(next);
}

function updateThemeIcons(theme) {
  const moon = btnThemeToggle.querySelector('.icon-moon');
  const sun = btnThemeToggle.querySelector('.icon-sun');
  if (theme === 'dark') {
    moon.style.display = '';
    sun.style.display = 'none';
  } else {
    moon.style.display = 'none';
    sun.style.display = '';
  }
}

// --- API Settings ---

function initApiSettings() {
  const config = getApiKeys();
  apiProvider.value = config.provider;
  apiKeyOpenai.value = config.openaiKey || '';
  apiKeyGemini.value = config.geminiKey || '';
  updateProviderUI(config.provider);
}

function updateProviderUI(provider) {
  openaiKeyGroup.style.display = provider === 'openai' ? '' : 'none';
  geminiKeyGroup.style.display = provider === 'gemini' ? '' : 'none';
}

function openApiModal() {
  initApiSettings();
  modalApi.style.display = '';
}

function closeApiModal() {
  modalApi.style.display = 'none';
}

function saveApiSettings() {
  const config = {
    provider: apiProvider.value,
    openaiKey: apiKeyOpenai.value.trim(),
    geminiKey: apiKeyGemini.value.trim(),
  };
  setApiKeys(config);
  closeApiModal();
  showToast('API settings saved', 'success');
}

// --- Row Count ---

function initRowCount() {
  const count = getRowCount();
  inputRowCount.value = count;
}

function getValidRowCount() {
  let val = parseInt(inputRowCount.value, 10);
  if (isNaN(val) || val < 1) val = 1;
  if (val > 10000) val = 10000;
  inputRowCount.value = val;
  setRowCount(val);
  return val;
}

// --- Field Management ---

function initFields() {
  const saved = getFieldConfig();
  if (saved && saved.length > 0) {
    fields = saved;
    fieldIdCounter = Math.max(...saved.map(f => f.id)) + 1;
  } else {
    fields = [
      createFieldDef('id', 'sequence'),
      createFieldDef('full_name', 'full_name'),
      createFieldDef('email', 'email'),
    ];
  }
  renderFields();
}

function createFieldDef(name, type) {
  return {
    id: fieldIdCounter++,
    name: name || '',
    type: type || 'full_name',
    missingPercent: 0,
    settings: getDefaultSettings(type || 'full_name'),
  };
}

function addField() {
  fields.push(createFieldDef('', 'full_name'));
  renderFields();
  saveFields();
  // Focus the new field's name input
  const rows = fieldBuilder.querySelectorAll('.field-row');
  const last = rows[rows.length - 1];
  if (last) last.querySelector('.field-name-input')?.focus();
}

function deleteField(fieldId) {
  fields = fields.filter(f => f.id !== fieldId);
  renderFields();
  saveFields();
}

function saveFields() {
  // Read current values from DOM first
  syncFieldsFromDOM();
  setFieldConfig(fields);
}

function syncFieldsFromDOM() {
  const rows = fieldBuilder.querySelectorAll('.field-row');
  rows.forEach(row => {
    const id = parseInt(row.dataset.fieldId, 10);
    const field = fields.find(f => f.id === id);
    if (!field) return;
    field.name = row.querySelector('.field-name-input')?.value || '';
    field.type = row.querySelector('.field-type-select')?.value || 'full_name';
    field.missingPercent = parseFloat(row.querySelector('.field-missing-input')?.value) || 0;
    field.settings = readSettingsFromDOM(row);
  });
}

function renderFields() {
  fieldBuilder.innerHTML = '';
  for (const field of fields) {
    fieldBuilder.appendChild(createFieldRow(field));
  }
}

function createFieldRow(field) {
  const row = document.createElement('div');
  row.className = 'field-row';
  row.dataset.fieldId = field.id;
  row.draggable = true;

  const settingsHTML = getSettingsUI(field.type);
  const hasSettings = settingsHTML.trim().length > 0;

  row.innerHTML = `
    <div class="field-drag-handle" title="Drag to reorder">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/>
        <circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>
        <circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/>
      </svg>
    </div>
    <input type="text" class="input field-name-input" value="${escapeAttr(field.name)}" placeholder="Field name">
    <select class="input field-type-select">${buildTypeSelect(field.type)}</select>
    <input type="number" class="input field-missing-input" value="${field.missingPercent}" min="0" max="100" placeholder="0" title="% of missing data">
    <div class="field-settings">${settingsHTML}</div>
    <button class="field-delete-btn" title="Delete field">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      </svg>
    </button>
  `;

  // Restore settings values from field definition
  if (hasSettings) {
    const inputs = row.querySelectorAll('.field-setting');
    for (const input of inputs) {
      const key = input.dataset.setting;
      if (key && field.settings[key] !== undefined) {
        input.value = field.settings[key];
      }
    }
  }

  return row;
}

// --- Drag and Drop ---

let draggedFieldId = null;

function handleDragStart(e) {
  const row = e.target.closest('.field-row');
  if (!row) return;
  draggedFieldId = parseInt(row.dataset.fieldId, 10);
  row.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', draggedFieldId);
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  const row = e.target.closest('.field-row');
  if (!row) return;

  // Clear all drop indicators
  fieldBuilder.querySelectorAll('.field-row').forEach(r => {
    r.classList.remove('drop-above', 'drop-below');
  });

  const rect = row.getBoundingClientRect();
  const midY = rect.top + rect.height / 2;
  if (e.clientY < midY) {
    row.classList.add('drop-above');
  } else {
    row.classList.add('drop-below');
  }
}

function handleDragLeave(e) {
  const row = e.target.closest('.field-row');
  if (row) {
    row.classList.remove('drop-above', 'drop-below');
  }
}

function handleDrop(e) {
  e.preventDefault();
  const targetRow = e.target.closest('.field-row');
  if (!targetRow || draggedFieldId === null) return;

  const targetId = parseInt(targetRow.dataset.fieldId, 10);
  if (targetId === draggedFieldId) return;

  syncFieldsFromDOM();

  const dragIdx = fields.findIndex(f => f.id === draggedFieldId);
  const targetIdx = fields.findIndex(f => f.id === targetId);
  if (dragIdx === -1 || targetIdx === -1) return;

  const [dragged] = fields.splice(dragIdx, 1);

  const rect = targetRow.getBoundingClientRect();
  const midY = rect.top + rect.height / 2;
  const insertIdx = e.clientY < midY ? targetIdx : targetIdx + 1;
  const adjustedIdx = dragIdx < targetIdx ? insertIdx - 1 : insertIdx;

  fields.splice(Math.max(0, adjustedIdx), 0, dragged);

  renderFields();
  saveFields();
}

function handleDragEnd() {
  draggedFieldId = null;
  fieldBuilder.querySelectorAll('.field-row').forEach(r => {
    r.classList.remove('dragging', 'drop-above', 'drop-below');
  });
}

// --- Event Wiring ---

function wireEvents() {
  // Theme
  btnThemeToggle.addEventListener('click', toggleTheme);

  // API Modal
  btnApiSettings.addEventListener('click', openApiModal);
  modalApi.addEventListener('click', (e) => {
    if (e.target === modalApi || e.target.closest('[data-close-modal]')) {
      closeApiModal();
    }
  });
  apiProvider.addEventListener('change', () => updateProviderUI(apiProvider.value));
  btnSaveApi.addEventListener('click', saveApiSettings);

  // Add field
  btnAddField.addEventListener('click', addField);

  // Field builder event delegation
  fieldBuilder.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('.field-delete-btn');
    if (deleteBtn) {
      const row = deleteBtn.closest('.field-row');
      if (row) {
        deleteField(parseInt(row.dataset.fieldId, 10));
      }
    }
  });

  fieldBuilder.addEventListener('change', (e) => {
    const target = e.target;

    // Type changed - rebuild settings UI
    if (target.classList.contains('field-type-select')) {
      const row = target.closest('.field-row');
      if (row) {
        const fieldId = parseInt(row.dataset.fieldId, 10);
        const field = fields.find(f => f.id === fieldId);
        if (field) {
          field.type = target.value;
          field.settings = getDefaultSettings(target.value);
          const settingsContainer = row.querySelector('.field-settings');
          settingsContainer.innerHTML = getSettingsUI(target.value);

          // Auto-set field name if empty
          const nameInput = row.querySelector('.field-name-input');
          if (!nameInput.value.trim()) {
            const typeInfo = FIELD_TYPES[target.value];
            nameInput.value = target.value.replace(/_/g, ' ');
            field.name = nameInput.value;
          }
        }
      }
    }

    saveFields();
  });

  fieldBuilder.addEventListener('input', (e) => {
    // Debounce save on input changes
    clearTimeout(wireEvents._saveTimeout);
    wireEvents._saveTimeout = setTimeout(saveFields, 300);
  });

  // Drag and drop
  fieldBuilder.addEventListener('dragstart', handleDragStart);
  fieldBuilder.addEventListener('dragover', handleDragOver);
  fieldBuilder.addEventListener('dragleave', handleDragLeave);
  fieldBuilder.addEventListener('drop', handleDrop);
  fieldBuilder.addEventListener('dragend', handleDragEnd);

  // Generate
  btnGenerate.addEventListener('click', handleGenerate);

  // Export
  btnExport.addEventListener('click', handleExport);

  // Row count
  inputRowCount.addEventListener('change', () => {
    getValidRowCount();
  });

  // Keyboard shortcut: Escape to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalApi.style.display !== 'none') {
      closeApiModal();
    }
  });
}

// --- Generate ---

async function handleGenerate() {
  syncFieldsFromDOM();

  if (fields.length === 0) {
    showToast('Add at least one field to generate data', 'warning');
    return;
  }

  // Validate field names
  const emptyNames = fields.filter(f => !f.name.trim());
  if (emptyNames.length > 0) {
    showToast('All fields must have a name', 'warning');
    return;
  }

  // Check for duplicate names
  const names = fields.map(f => f.name.trim());
  const dupes = names.filter((n, i) => names.indexOf(n) !== i);
  if (dupes.length > 0) {
    showToast(`Duplicate field name: "${dupes[0]}"`, 'warning');
    return;
  }

  // Check AI fields without API configured
  const hasAI = fields.some(f => f.type === 'ai_generated');
  if (hasAI && !isAIConfigured()) {
    showToast('AI fields require an API key. Configure in API Settings.', 'warning');
  }

  const rowCount = getValidRowCount();

  showLoading(true, hasAI);
  btnGenerate.disabled = true;

  try {
    currentData = await generateDataset(fields, rowCount, (progress) => {
      updateProgress(progress);
    });

    previewSection.style.display = '';
    previewInfo.textContent = `Showing ${Math.min(20, currentData.length)} of ${currentData.length} rows`;
    renderPreview(currentData, fields, previewTableWrapper);
    btnExport.disabled = false;
    showToast(`Generated ${currentData.length} rows successfully`, 'success');
  } catch (err) {
    showToast('Error generating data: ' + err.message, 'error');
  } finally {
    showLoading(false);
    btnGenerate.disabled = false;
  }
}

// --- Export ---

function handleExport() {
  if (!currentData || currentData.length === 0) {
    showToast('Generate data first before exporting', 'warning');
    return;
  }

  syncFieldsFromDOM();
  const csv = generateCSV(currentData, fields);
  downloadCSV(csv, 'mock_data.csv');
  showToast(`Exported ${currentData.length} rows to mock_data.csv`, 'success');
}

// --- Loading ---

function showLoading(show, hasAI = false) {
  loadingOverlay.style.display = show ? '' : 'none';
  if (show) {
    loadingText.textContent = hasAI ? 'Generating AI data...' : 'Generating data...';
    progressContainer.style.display = hasAI ? '' : 'none';
    progressBar.style.width = '0%';
  }
}

function updateProgress(progress) {
  progressBar.style.width = Math.round(progress * 100) + '%';
}

// --- Toasts ---

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// --- Utilities ---

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// --- Start ---

init();
