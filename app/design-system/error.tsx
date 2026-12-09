"use client";

import { useEffect } from "react";

interface DesignSystemErrorProps {
  error: Error;
  retry: () => void;
}

export default function DesignSystemError({
  error,
  retry,
}: DesignSystemErrorProps) {
  useEffect(() => {
    console.error("Não foi possível carregar o Design System:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-10 text-gray-900">
      <section
        aria-labelledby="design-system-error-title"
        className="w-full max-w-lg rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
        role="alert"
      >
        <h1
          className="text-2xl font-bold"
          id="design-system-error-title"
        >
          Não foi possível carregar o Design System
        </h1>

        <p className="mt-3 text-gray-600">
          Não conseguimos buscar os dados da empresa. Verifique se a API mock
          está ativa em <code>http://localhost:4010</code>.
        </p>

        <p className="mt-2 text-gray-600">
          Para iniciar, execute <code>npm run mock</code> em um terminal.
        </p>

        <button
          className="mt-6 rounded-lg bg-sky-800 px-5 py-2.5 font-medium text-white hover:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
          onClick={retry}
          type="button"
        >
          Tentar novamente
        </button>
      </section>
    </main>
  );
}
