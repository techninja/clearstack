/**
 * Client-side JSON Schema validator for form values.
 * Validates required fields, type constraints, string formats, and array items.
 * Returns a flat map of field paths to error messages.
 * @module utils/schema-validator
 */

function add(errors, path, message) {
  if (!(path in errors)) errors[path || '_'] = message;
}

function fieldPath(parent, name) {
  return parent ? `${parent}.${name}` : name;
}

function label(schema, fallback) {
  return schema.title || fallback.replaceAll('_', ' ');
}

function matches(types, value) {
  return types.some((type) => {
    if (type === 'null') return value === null;
    if (type === 'string') return typeof value === 'string';
    if (type === 'boolean') return typeof value === 'boolean';
    if (type === 'integer') return Number.isInteger(value);
    if (type === 'number') return typeof value === 'number' && Number.isFinite(value);
    if (type === 'array') return Array.isArray(value);
    if (type === 'object') return !!value && typeof value === 'object' && !Array.isArray(value);
    return false;
  });
}

function validateString(schema, value, path, errors) {
  if (schema.minLength !== undefined && [...value].length < schema.minLength) {
    add(errors, path, `Must be at least ${schema.minLength} characters`);
  }
  if (schema.maxLength !== undefined && [...value].length > schema.maxLength) {
    add(errors, path, `Must be at most ${schema.maxLength} characters`);
  }
  if (schema.pattern && !new RegExp(schema.pattern, 'u').test(value)) {
    add(errors, path, schema.patternError || 'Value has an invalid format');
  }
  if (schema.format === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    add(errors, path, 'Enter a valid email address');
  }
  if (schema.format === 'uri' || schema.format === 'https-url') {
    try {
      const url = new URL(value);
      if (schema.format === 'https-url' && url.protocol !== 'https:') throw new Error();
    } catch {
      add(errors, path, schema.format === 'https-url' ? 'Enter a valid HTTPS URL' : 'Enter a valid URL');
    }
  }
}

function validateValue(schema, value, path, errors, rejectReadOnly) {
  const types = Array.isArray(schema.type) ? schema.type : [schema.type];
  if (!matches(types, value)) {
    add(errors, path, 'Value has the wrong type');
    return;
  }
  if (value === null) return;
  if (schema.enum && !schema.enum.some((entry) => Object.is(entry, value))) {
    add(errors, path, 'Select a supported value');
  }
  if (typeof value === 'string') validateString(schema, value, path, errors);
  if (types.includes('array') && Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      add(errors, path, `Must contain at least ${schema.minItems} items`);
    }
    if (schema.maxItems !== undefined && value.length > schema.maxItems) {
      add(errors, path, `Must contain at most ${schema.maxItems} items`);
    }
    value.forEach((item, index) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        add(errors, `${path}[${index}]`, 'Value has the wrong type');
      } else {
        validateObject(schema.items, item, `${path}[${index}]`, errors, false, rejectReadOnly);
      }
    });
  } else if (types.includes('object')) {
    validateObject(schema, value, path, errors, false, rejectReadOnly);
  }
}

function validateObject(schema, values, parent, errors, partial, rejectReadOnly) {
  const props = schema.properties || {};
  const deleting = values?._delete === true;
  if (!partial && !deleting) {
    for (const name of schema.required || []) {
      if (!(name in values)) add(errors, fieldPath(parent, name), `${label(props[name] ?? {}, name)} is required`);
    }
  }
  for (const [name, value] of Object.entries(values || {})) {
    const path = fieldPath(parent, name);
    const prop = props[name];
    if (!prop) {
      if (schema.additionalProperties === false) add(errors, path, 'Field is not supported');
      continue;
    }
    if (deleting && !prop.hidden) continue;
    if (rejectReadOnly && prop.readOnly) {
      add(errors, path, 'Field is read-only');
      continue;
    }
    validateValue(prop, value, path, errors, rejectReadOnly);
  }
}

/**
 * Validate form values against a JSON Schema.
 * @param {object} schema - JSON Schema object definition
 * @param {object} values - Form values to validate
 * @param {{ partial?: boolean, rejectReadOnly?: boolean }} [options]
 *   partial — skip required checks for absent keys (useful for blur validation)
 *   rejectReadOnly — treat readOnly fields as errors (useful for API-side checks)
 * @returns {Record<string, string>} Flat map of field paths to error messages
 */
export function validate(schema, values, { partial = false, rejectReadOnly = false } = {}) {
  const errors = {};
  validateObject(schema || {}, values || {}, '', errors, partial, rejectReadOnly);
  return errors;
}
