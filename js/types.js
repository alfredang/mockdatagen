// ============================================
// Field Type Registry
// ============================================

export const FIELD_TYPES = {
  // Person
  full_name:    { label: 'Full Name',    category: 'Person' },
  first_name:   { label: 'First Name',   category: 'Person' },
  last_name:    { label: 'Last Name',    category: 'Person' },
  email:        { label: 'Email',        category: 'Person' },
  phone:        { label: 'Phone Number', category: 'Person' },
  company:      { label: 'Company',      category: 'Person' },
  job_title:    { label: 'Job Title',    category: 'Person' },

  // Location
  country:      { label: 'Country',      category: 'Location' },
  city:         { label: 'City',         category: 'Location' },
  address:      { label: 'Address',      category: 'Location' },

  // Numbers
  integer:      { label: 'Number (Integer)', category: 'Number' },
  decimal:      { label: 'Decimal',          category: 'Number' },
  boolean:      { label: 'Boolean',          category: 'Number' },

  // Date/Time
  date:         { label: 'Date',         category: 'Date/Time' },
  datetime:     { label: 'Datetime',     category: 'Date/Time' },

  // Text
  sentence:     { label: 'Sentence',     category: 'Text' },
  paragraph:    { label: 'Paragraph',    category: 'Text' },

  // Identifiers
  uuid:         { label: 'UUID',         category: 'Identifier' },
  sequence:     { label: 'Sequence / ID', category: 'Identifier' },

  // Custom
  category:     { label: 'Category (Custom List)', category: 'Custom' },
  ai_generated: { label: 'AI Generated',           category: 'AI' },
};

/**
 * Returns HTML for the type-specific settings inputs
 */
export function getSettingsUI(type) {
  switch (type) {
    case 'integer':
      return `
        <div class="setting-inline">
          <label>Min</label>
          <input type="number" class="input field-setting" data-setting="min" value="1" style="width:80px">
          <label>Max</label>
          <input type="number" class="input field-setting" data-setting="max" value="1000" style="width:80px">
        </div>`;

    case 'decimal':
      return `
        <div class="setting-inline">
          <label>Min</label>
          <input type="number" class="input field-setting" data-setting="min" value="0" step="any" style="width:80px">
          <label>Max</label>
          <input type="number" class="input field-setting" data-setting="max" value="100" step="any" style="width:80px">
          <label>Decimals</label>
          <input type="number" class="input field-setting" data-setting="precision" value="2" min="0" max="10" style="width:60px">
        </div>`;

    case 'boolean':
      return `
        <div class="setting-inline">
          <label>True</label>
          <input type="text" class="input field-setting" data-setting="trueLabel" value="true" style="width:70px">
          <label>False</label>
          <input type="text" class="input field-setting" data-setting="falseLabel" value="false" style="width:70px">
        </div>`;

    case 'date':
      return `
        <div class="setting-inline">
          <label>From</label>
          <input type="date" class="input field-setting" data-setting="minDate" value="2020-01-01">
          <label>To</label>
          <input type="date" class="input field-setting" data-setting="maxDate" value="2025-12-31">
        </div>`;

    case 'datetime':
      return `
        <div class="setting-inline">
          <label>From</label>
          <input type="date" class="input field-setting" data-setting="minDate" value="2020-01-01">
          <label>To</label>
          <input type="date" class="input field-setting" data-setting="maxDate" value="2025-12-31">
        </div>`;

    case 'sequence':
      return `
        <div class="setting-inline">
          <label>Start</label>
          <input type="number" class="input field-setting" data-setting="start" value="1" style="width:70px">
          <label>Step</label>
          <input type="number" class="input field-setting" data-setting="step" value="1" style="width:70px">
          <label>Prefix</label>
          <input type="text" class="input field-setting" data-setting="prefix" value="" placeholder="e.g. ID-" style="width:80px">
        </div>`;

    case 'category':
      return `
        <div>
          <textarea class="input field-setting" data-setting="values" placeholder="Enter values separated by commas&#10;e.g. Small, Medium, Large">Small, Medium, Large</textarea>
        </div>`;

    case 'phone':
      return `
        <div class="setting-inline">
          <label>Format</label>
          <input type="text" class="input field-setting" data-setting="format" value="(###) ###-####" placeholder="(###) ###-####">
        </div>`;

    case 'ai_generated':
      return `
        <div style="display:flex;flex-direction:column;gap:8px">
          <textarea class="input field-setting" data-setting="prompt" placeholder="Describe the data to generate&#10;e.g. Realistic product descriptions for an electronics store" rows="2"></textarea>
          <div class="setting-inline">
            <label>Tone</label>
            <input type="text" class="input field-setting" data-setting="tone" placeholder="e.g. professional, casual">
            <label>Constraints</label>
            <input type="text" class="input field-setting" data-setting="constraints" placeholder="e.g. max 50 words">
          </div>
        </div>`;

    default:
      return '';
  }
}

/**
 * Build a <select> dropdown with optgroups for field types
 */
export function buildTypeSelect(selectedType) {
  const groups = {};
  for (const [key, info] of Object.entries(FIELD_TYPES)) {
    if (!groups[info.category]) groups[info.category] = [];
    groups[info.category].push({ key, label: info.label });
  }

  let html = '';
  for (const [group, types] of Object.entries(groups)) {
    html += `<optgroup label="${group}">`;
    for (const t of types) {
      const sel = t.key === selectedType ? ' selected' : '';
      html += `<option value="${t.key}"${sel}>${t.label}</option>`;
    }
    html += `</optgroup>`;
  }
  return html;
}

/**
 * Read current settings from a field row's DOM
 */
export function readSettingsFromDOM(fieldRow) {
  const settings = {};
  const inputs = fieldRow.querySelectorAll('.field-setting');
  for (const input of inputs) {
    const key = input.dataset.setting;
    if (input.type === 'number') {
      settings[key] = parseFloat(input.value) || 0;
    } else {
      settings[key] = input.value;
    }
  }
  return settings;
}

/**
 * Get default settings for a type
 */
export function getDefaultSettings(type) {
  switch (type) {
    case 'integer': return { min: 1, max: 1000 };
    case 'decimal': return { min: 0, max: 100, precision: 2 };
    case 'boolean': return { trueLabel: 'true', falseLabel: 'false' };
    case 'date': return { minDate: '2020-01-01', maxDate: '2025-12-31' };
    case 'datetime': return { minDate: '2020-01-01', maxDate: '2025-12-31' };
    case 'sequence': return { start: 1, step: 1, prefix: '' };
    case 'category': return { values: 'Small, Medium, Large' };
    case 'phone': return { format: '(###) ###-####' };
    case 'ai_generated': return { prompt: '', tone: '', constraints: '' };
    default: return {};
  }
}
