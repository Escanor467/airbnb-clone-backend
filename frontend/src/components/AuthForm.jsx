import { Link } from 'react-router-dom';

function AuthForm({
  title,
  subtitle,
  fields,
  submitLabel,
  alternateText,
  alternateLink,
  alternateLabel,
  onSubmit,
  loading,
  error,
}) {
  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="mt-2 text-sm text-gray-600">{subtitle}</p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          {fields.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="block text-sm font-medium text-gray-700"
              >
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                required={field.required ?? true}
                minLength={field.minLength}
                placeholder={field.placeholder}
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Please wait...' : submitLabel}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          {alternateText}{' '}
          <Link to={alternateLink} className="font-medium text-brand hover:text-brand-dark">
            {alternateLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AuthForm;
