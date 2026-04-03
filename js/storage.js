// ============================================
// LocalStorage wrapper with namespaced keys
// ============================================

const PREFIX = 'mdg_';

function get(key) {
  try {
    const val = localStorage.getItem(PREFIX + key);
    return val ? JSON.parse(val) : null;
  } catch {
    return null;
  }
}

function set(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage full or private browsing
  }
}

function remove(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // Ignore
  }
}

// Theme
export function getTheme() {
  return get('theme') || 'dark';
}

export function setTheme(theme) {
  set('theme', theme);
}

// API Keys
export function getApiKeys() {
  return get('api_keys') || { provider: 'openai', openaiKey: '', geminiKey: '' };
}

export function setApiKeys(config) {
  set('api_keys', config);
}

// Field Configuration
export function getFieldConfig() {
  return get('fields');
}

export function setFieldConfig(fields) {
  set('fields', fields);
}

// Row count
export function getRowCount() {
  return get('row_count') || 100;
}

export function setRowCount(count) {
  set('row_count', count);
}
