/**
 * Submit entity data to the API, handling 422 field errors.
 * @module utils/submitEntity
 */

/**
 * @typedef {Object} SubmitResult
 * @property {boolean} ok
 * @property {object} [data] - Response data on success
 * @property {string} [error] - General error message
 * @property {Record<string, string>} [fields] - Per-field errors on 422
 */

/**
 * Strip readOnly fields and keys absent from the schema before sending.
 * Recurses into array and object fields.
 * @param {object} schema - JSON Schema object definition
 * @param {object} values - Raw form values
 * @returns {object}
 */
export function writableValues(schema, values) {
  const result = {};
  for (const [name, prop] of Object.entries(schema.properties || {})) {
    if (prop.readOnly || !(name in (values || {}))) continue;
    const value = values[name];
    if (prop.type === 'array' && Array.isArray(value)) {
      result[name] = value.map((item) => writableValues(prop.items || {}, item));
    } else if (prop.type === 'object' && value && typeof value === 'object') {
      result[name] = writableValues(prop, value);
    } else {
      result[name] = value;
    }
  }
  return result;
}

/**
 * Submit entity data via POST (create) or PUT (update).
 * Strips readOnly/unknown fields, supports abort via the returned controller.
 * @param {string} endpoint - API base, e.g. '/api/projects'
 * @param {string} entityId - Entity ID for update, empty for create
 * @param {object} values - Raw form values (readOnly fields are stripped)
 * @param {object} [schema] - JSON Schema; when provided, strips non-writable fields
 * @param {AbortSignal} [signal] - Optional abort signal
 * @returns {Promise<SubmitResult>}
 */
export async function submitEntity(endpoint, entityId, values, schema, signal) {
  const url = entityId ? `${endpoint}/${entityId}` : endpoint;
  const method = entityId ? 'PUT' : 'POST';
  const body = schema ? writableValues(schema, values) : values;
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
  } catch (err) {
    if (err.name === 'AbortError') return { ok: false, error: 'AbortError' };
    return { ok: false, error: err.message || 'Network error' };
  }
  const data = await res.json();
  if (!res.ok) {
    if (res.status === 422 && data.fields) {
      const { _: rootError, ...fields } = data.fields;
      return { ok: false, fields, error: rootError };
    }
    return { ok: false, error: data.error || `Server error: ${res.status}` };
  }
  return { ok: true, data };
}
