
import { getTenant } from "@/web/services/tenant";

export const instant = false;

const colors = [
  { name: "Primary", variable: "primary", hex: null },
  { name: "Secondary / Accent", variable: "secondary", hex: null },
  { name: "Success", variable: "success", hex: "#10B981" },
  { name: "Error", variable: "error", hex: "#EF4444" },
  { name: "Warning", variable: "warning", hex: "#F59E0B" },
  { name: "Info", variable: "info", hex: "#3B82F6" },
];

const spacings = [1, 2, 3, 4, 6, 8, 10, 12, 16];
const borderRadii = [
  { className: "rounded-sm", pixels: 4 },
  { className: "rounded-md", pixels: 8 },
  { className: "rounded-lg", pixels: 12 },
  { className: "rounded-xl", pixels: 16 },
];

export default async function DesignSystemPage() {
  const tenant = await getTenant("cometa");

  const colorValues: Record<string, string> = {
    primary: tenant.primaryColor,
    secondary: tenant.secondaryColor,
    success: "#10B981",
    error: "#EF4444",
    warning: "#F59E0B",
    info: "#3B82F6",
  };

  return (
    <>
      <main className="min-h-screen bg-gray-50 px-6 py-10 text-gray-900">
        <div className="mx-auto max-w-6xl space-y-12">

        {/* Header */}
        <header className="border-b border-gray-200 pb-8">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
            Design System
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            {tenant.name}
          </h1>

          <p className="mt-2 text-gray-500">
            Identidade visual, tipografia e padrões de interface.
          </p>
        </header>

        {/* Colors */}
        <section>
          <h2 className="mb-6 text-xl font-bold">Cores</h2>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {colors.map((color) => (
              <div
                key={color.variable}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <div
                  className="h-24"
                  style={{
                    backgroundColor: colorValues[color.variable],
                  }}
                />

                <div className="space-y-1 p-4">
                  <p className="font-semibold">{color.name}</p>
                  <p className="font-mono text-sm text-gray-500">
                    {colorValues[color.variable]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="mb-6 text-xl font-bold">Tipografia</h2>

          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <p className="mb-4 text-sm text-gray-500">
                Plus Jakarta Sans — Títulos
              </p>

              <p
                className="text-4xl font-bold"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {tenant.name}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <p className="mb-4 text-sm text-gray-500">
                Inter — Textos e botões
              </p>

              <p
                className="text-lg"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                O design system define os padrões visuais da aplicação.
              </p>

              <button
                className="mt-4 rounded-lg px-5 py-2.5 font-medium text-white"
                style={{
                  backgroundColor: tenant.primaryColor,
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Exemplo de botão
              </button>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <p className="mb-4 text-sm text-gray-500">
                JetBrains Mono — Código
              </p>

              <p
                className="text-sm"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                const tenant = {tenant.slug};
              </p>
            </div>
          </div>
        </section>

        {/* Border radii */}
        <section>
          <h2 className="mb-6 text-xl font-bold">Raios de borda</h2>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {borderRadii.map((radius) => (
              <div
                key={radius.className}
                className="rounded-lg border border-gray-200 bg-white p-4"
              >
                <div
                  className={`mb-3 h-16 w-16 bg-gray-200 ${radius.className}`}
                />
                <p className="font-semibold">{radius.pixels}px</p>
                <p className="font-mono text-sm text-gray-500">
                  {radius.className}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Spacing */}
        <section>
          <h2 className="mb-6 text-xl font-bold">Espaçamentos</h2>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="space-y-5">
              {spacings.map((spacing) => (
                <div
                  key={spacing}
                  className="flex items-center gap-4"
                >
                  <div className="w-20 shrink-0 font-mono text-sm text-gray-500">
                    {spacing} — {spacing * 4}px
                  </div>

                  <div
                    className="h-6 rounded"
                    style={{
                      width: `${spacing * 4}px`,
                      backgroundColor: tenant.primaryColor,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Components */}
        <section>
          <h2 className="mb-6 text-xl font-bold">
            Componentes
          </h2>

          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 bg-white p-6">
            <button
              className="rounded-lg px-5 py-2.5 font-medium text-white"
              style={{ backgroundColor: tenant.primaryColor }}
            >
              Primary
            </button>

            <button
              className="rounded-lg px-5 py-2.5 font-medium text-gray-900"
              style={{ backgroundColor: tenant.secondaryColor }}
            >
              Secondary
            </button>

            <button className="rounded-lg bg-emerald-500 px-5 py-2.5 font-medium text-white">
              Success
            </button>

            <button className="rounded-lg bg-red-500 px-5 py-2.5 font-medium text-white">
              Danger
            </button>
          </div>
        </section>

        </div>
      </main>

      <footer
        className="px-6 py-8 text-white"
        style={{ backgroundColor: tenant.primaryColor }}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold">{tenant.name}</h2>
            <p className="mt-1 text-sm text-white/80">Entre em contato</p>
          </div>

          <address className="not-italic">
            <ul className="flex flex-col gap-4 sm:flex-row sm:gap-8">
              <li>
                <p className="text-sm text-white/80">WhatsApp / Telefone</p>
                <a
                  className="mt-1 inline-block font-medium underline underline-offset-4 hover:opacity-80"
                  href={`https://wa.me/${tenant.settings.supportWhatsapp}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  {tenant.settings.supportPhoneLabel}
                </a>
              </li>
              <li>
                <p className="text-sm text-white/80">E-mail</p>
                <a
                  className="mt-1 inline-block font-medium underline underline-offset-4 hover:opacity-80"
                  href={`mailto:${tenant.settings.supportEmail}`}
                >
                  {tenant.settings.supportEmail}
                </a>
              </li>
            </ul>
          </address>
        </div>
      </footer>
    </>
  );
}
