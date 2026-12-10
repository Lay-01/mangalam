function FieldShell({ id, label, required, error, hint, children }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[14px] font-semibold text-espresso">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-error">
            {' '}
            *
          </span>
        ) : null}
      </label>
      {children({ describedBy: [hintId, errorId].filter(Boolean).join(' ') || undefined, invalid: Boolean(error) })}
      {hint && !error ? (
        <p id={hintId} className="mt-1.5 text-[13px] text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-[13px] font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextField({ id, label, required, error, hint, registration, type = 'text', placeholder, autoComplete, min, inputMode }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      {({ describedBy, invalid }) => (
        <input
          id={id}
          type={type}
          min={min}
          inputMode={inputMode || (type === 'tel' ? 'tel' : type === 'email' ? 'email' : undefined)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={`input-field ${error ? 'input-error' : ''}`}
          {...registration}
        />
      )}
    </FieldShell>
  );
}

export function SelectField({ id, label, required, error, hint, registration, options }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      {({ describedBy, invalid }) => (
        <select
          id={id}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={`input-field ${error ? 'input-error' : ''}`}
          {...registration}
        >
          {options.map((option) => (
            <option key={option.value || option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}

export function TextAreaField({ id, label, required, error, hint, registration, placeholder, rows = 4 }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      {({ describedBy, invalid }) => (
        <textarea
          id={id}
          rows={rows}
          placeholder={placeholder}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={`input-field resize-y ${error ? 'input-error' : ''}`}
          {...registration}
        />
      )}
    </FieldShell>
  );
}
