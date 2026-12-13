import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export const authInputClass =
  "block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

export const authButtonClass =
  "w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

export const AuthField = ({ label, htmlFor, hint, children }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
      {label}
    </label>
    {children}
    {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
  </div>
);

const AuthLayout = ({ title, subtitle, image, imageAlt, children, footer }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-slate-200 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-5xl flex-col justify-center">
        <div className="mb-6 flex justify-center lg:justify-start">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-500 hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-200 lg:grid lg:grid-cols-2">
          <div className="relative hidden min-h-[560px] lg:block">
            {image ? (
              <img
                src={image}
                alt={imageAlt || ""}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">
                LetShopping
              </p>
              <p className="mt-3 text-2xl font-semibold leading-snug">
                Everything you need, in one place.
              </p>
              <p className="mt-2 max-w-sm text-sm text-slate-200">
                Secure checkout, fast delivery, and a storefront built for everyday shopping.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mx-auto w-full max-w-md">
              <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {title}
                </h1>
                {subtitle && <p className="mt-2 text-sm text-slate-600">{subtitle}</p>}
              </div>
              {children}
              {footer && <div className="mt-6 border-t border-slate-200 pt-5">{footer}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
