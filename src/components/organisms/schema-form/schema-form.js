/**
 * Schema-driven form organism — auto-generates fields from JSON Schema + layout.
 * Fetches schema via OPTIONS, renders grouped form-fields, submits JSON.
 * Supports client-side validation on blur and submit, abort on cancel,
 * a loading overlay for record switching, and a read-only display mode.
 *
 * Dispatches:
 *   `submit`  — { detail: responseData } on success
 *   `cancel`  — on cancel button click
 *
 * @module components/organisms/schema-form
 */

import { html, define, dispatch } from 'hybrids';
import { t } from '#utils/i18n.js';
import { fetchSchema } from '#utils/fetchSchema.js';
import { renderFormFields } from '#utils/renderFormFields.js';
import { submitEntity } from '#utils/submitEntity.js';
import { validate } from '#utils/schema-validator.js';
import '#molecules/form-field/form-field.js';

const requests = new WeakMap();

export default define({
  tag: 'schema-form',
  endpoint: '',
  entityId: '',
  defaults: '',
  submitLabel: '',
  /** When true, overlays the form to block input (e.g. while switching records). */
  loading: false,
  saving: false,
  readOnly: false,
  error: '',
  fieldErrors: { value: /** @type {Record<string, string>} */ ({}) },
  schema: undefined,
  layout: undefined,
  values: { value: /** @type {Record<string, unknown>} */ ({}) },
  _fetch: {
    value: undefined,
    connect(host, _key, invalidate) {
      if (!host.endpoint) return;
      fetchSchema(host.endpoint)
        .then((res) => {
          host.schema = res.schema;
          host.layout = res.layout;
          invalidate();
        })
        .catch((e) => {
          host.error = e.message;
        });
      if (host.entityId) {
        fetch(`${host.endpoint}/${host.entityId}`)
          .then((r) => r.json())
          .then((data) => { host.values = data; });
      }
      return () => {
        requests.get(host)?.abort();
        requests.delete(host);
      };
    },
  },
  render: {
    value: (host) => {
      const { schema, layout, values, loading, saving, error, fieldErrors, readOnly } = host;
      const submitLabel = host.submitLabel || (host.entityId ? t('general.save') : t('general.confirm'));
      const actionsAlign = layout?.actions?.align || 'left';

      if (error && !schema) return html`<div class="error-message">${error}</div>`;
      if (!schema) return html`<div class="loading"><span class="spinner"></span> ${t('general.loading')}</div>`;

      return html`
        <div class="schema-form-wrap ${loading ? 'schema-form-wrap--loading' : ''}">
          ${loading && html`<div class="schema-form-overlay" aria-hidden="true"></div>`}
          <form
            class="schema-form"
            onsubmit="${handleSubmit}"
            onfield-change="${handleFieldChange}"
            onfield-blur="${handleFieldBlur}"
            novalidate
          >
            ${error && html`<div class="error-message" role="alert">${error}</div>`}
            <div class="schema-form-fields">
              ${renderFormFields(schema, layout, values, fieldErrors)}
            </div>
            ${!readOnly && html`
              <div class="schema-form-actions schema-form-actions-${actionsAlign}">
                <button
                  type="submit"
                  class="btn btn-success"
                  disabled="${saving || loading}"
                >
                  ${saving ? t('general.saving') : submitLabel}
                </button>
                <button type="button" class="btn btn-secondary" onclick="${handleCancel}">
                  ${t('general.cancel')}
                </button>
              </div>
            `}
          </form>
        </div>
      `;
    },
    shadow: false,
  },
});

function handleFieldChange(host, event) {
  const { name, value } = /** @type {CustomEvent} */ (event).detail;
  host.values = { ...host.values, [name]: value };
  // Clear errors for this field on change
  const prefix = `${name}[`;
  const updated = Object.fromEntries(
    Object.entries(host.fieldErrors).filter(([k]) => k !== name && !k.startsWith(prefix)),
  );
  if (Object.keys(updated).length !== Object.keys(host.fieldErrors).length) {
    host.fieldErrors = updated;
  }
}

function handleFieldBlur(host, event) {
  const { name, value } = /** @type {CustomEvent} */ (event).detail;
  const all = validate(host.schema || {}, { ...host.values, [name]: value }, { partial: true });
  const relevant = Object.fromEntries(
    Object.entries(all).filter(([k]) => k === name || k.startsWith(`${name}[`)),
  );
  if (Object.keys(relevant).length) {
    host.fieldErrors = { ...host.fieldErrors, ...relevant };
  }
}

function focusError(host, firstKey) {
  host.querySelector(`[name="${firstKey}"]`)?.focus();
}

async function handleSubmit(host, event) {
  event.preventDefault();
  if (host.saving || host.loading) return;

  const errors = validate(host.schema || {}, host.values || {});
  if (Object.keys(errors).length) {
    host.fieldErrors = errors;
    focusError(host, Object.keys(errors)[0]);
    return;
  }

  const controller = new AbortController();
  requests.get(host)?.abort();
  requests.set(host, controller);
  host.fieldErrors = {};
  host.error = '';
  host.saving = true;

  const defaults = host.defaults ? JSON.parse(host.defaults) : {};
  const result = await submitEntity(
    host.endpoint,
    host.entityId,
    { ...defaults, ...host.values },
    host.schema,
    controller.signal,
  );

  if (requests.get(host) !== controller) return;
  requests.delete(host);
  host.saving = false;

  if (result.ok) {
    dispatch(host, 'submit', { detail: result.data, bubbles: true });
  } else if (result.error === 'AbortError') {
    // swallow — cancel was called
  } else if (result.fields) {
    host.fieldErrors = result.fields;
    host.error = result.error || '';
    if (Object.keys(result.fields).length) focusError(host, Object.keys(result.fields)[0]);
  } else {
    host.error = result.error || t('form.unknownError');
  }
}

function handleCancel(host) {
  requests.get(host)?.abort();
  requests.delete(host);
  host.saving = false;
  dispatch(host, 'cancel', { bubbles: true });
}
