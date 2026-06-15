'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { sendContact, type ContactState } from './actions';

const initialState: ContactState = { ok: false, message: '' };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="group relative inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
    >
      <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-400 to-violet-400 opacity-0 blur transition-opacity group-hover:opacity-50" />
      <span className="relative">{pending ? 'Enviando…' : 'Enviar mensaje'}</span>
      {!pending && (
        <svg
          className="relative h-4 w-4 transition-transform group-hover:translate-x-1"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      )}
    </button>
  );
}

export default function ContactForm() {
  const [state, formAction] = useActionState(sendContact, initialState);

  if (state.ok) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-800 animate-fade-up"
      >
        <div className="mb-2 flex items-center gap-2 font-semibold">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Mensaje enviado
        </div>
        <p className="text-sm">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Nombre"
          placeholder="Tu nombre completo"
          error={state.errors?.name}
        />
        <Field
          id="email"
          type="email"
          label="Correo"
          placeholder="tucorreo@ejemplo.com"
          error={state.errors?.email}
        />
      </div>
      <Field
        id="subject"
        label="Asunto"
        placeholder="¿De qué quieres hablar?"
        error={state.errors?.subject}
      />
      <Field
        id="message"
        label="Mensaje"
        as="textarea"
        placeholder="Cuéntame los detalles del proyecto o la propuesta."
        error={state.errors?.message}
      />

      {state.message && !state.ok && (
        <p className="text-sm text-rose-600" role="alert">
          {state.message}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Nunca compartiré tu correo. Respondo en menos de 24h.
        </p>
        <SubmitButton />
      </div>
    </form>
  );
}

type FieldProps = {
  id: 'name' | 'email' | 'subject' | 'message';
  label: string;
  placeholder?: string;
  type?: string;
  as?: 'textarea';
  error?: string;
};

function Field({ id, label, placeholder, type = 'text', as, error }: FieldProps) {
  const base =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:outline-none focus:ring-4';
  const tone = error
    ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-100'
    : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100';

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          required
          placeholder={placeholder}
          className={`${base} ${tone} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required
          placeholder={placeholder}
          className={`${base} ${tone}`}
        />
      )}
      {error && (
        <p className="mt-1.5 text-xs text-rose-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
