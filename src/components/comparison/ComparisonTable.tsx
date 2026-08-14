import type { ComparisonRow, ComparisonValue } from "@/lib/data/comparison";
import { PRODUCTS } from "@/lib/data/products";
import { Button } from "@/components/buttons/Button";
import { CheckIcon, CloseIcon } from "@/components/shared/icons";

interface ComparisonTableProps {
  rows: ComparisonRow[];
  showCtas?: boolean;
}

function CellValue({ value }: { value: ComparisonValue }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex items-center justify-center rounded-full bg-lavender-50 p-1.5 text-lavender-600">
        <CheckIcon className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Incluido</span>
      </span>
    ) : (
      <span className="inline-flex items-center justify-center rounded-full bg-ink-100 p-1.5 text-ink-400">
        <CloseIcon className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">No incluido</span>
      </span>
    );
  }
  return <span className="text-sm text-ink-700">{value}</span>;
}

const COLUMNS: { key: "ebook" | "curso" | "academia" }[] = [
  { key: "ebook" },
  { key: "curso" },
  { key: "academia" },
];

export function ComparisonTable({ rows, showCtas = true }: ComparisonTableProps) {
  return (
    <div>
      {/* Desktop / tablet: tabla */}
      <div className="hidden overflow-x-auto rounded-[var(--radius-card)] border border-ink-100 bg-white shadow-xs md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Comparación de características entre el Ebook, el Curso y la Academia de Jabones Rentables
          </caption>
          <thead>
            <tr className="border-b border-ink-100 bg-lavender-50/50">
              <th scope="col" className="w-1/4 p-5 text-sm font-medium text-ink-500">
                Característica
              </th>
              {COLUMNS.map(({ key }) => (
                <th key={key} scope="col" className="p-5 text-center">
                  <span className="block font-display text-lg text-ink-900">
                    {PRODUCTS[key].name}
                  </span>
                  <span className="mt-0.5 block text-xs font-normal text-ink-400">
                    {PRODUCTS[key].tagline}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.feature}
                className="border-b border-ink-100 transition-colors last:border-0 hover:bg-lavender-50/40"
              >
                <th scope="row" className="p-5 text-sm font-medium text-ink-900">
                  {row.feature}
                </th>
                {COLUMNS.map(({ key }) => (
                  <td key={key} className="p-5 text-center">
                    <CellValue value={row[key]} />
                  </td>
                ))}
              </tr>
            ))}
            {showCtas && (
              <tr>
                <th scope="row" className="p-5 text-sm font-medium text-ink-900">
                  <span className="sr-only">Acción</span>
                </th>
                {COLUMNS.map(({ key }) => (
                  <td key={key} className="p-5 text-center">
                    <Button href={`/${key}`} variant="secondary" size="md">
                      {PRODUCTS[key].homeCard.buttonLabel}
                    </Button>
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile: tarjetas comparativas, sin scroll horizontal */}
      <div className="grid gap-6 md:hidden">
        {COLUMNS.map(({ key }) => (
          <div
            key={key}
            className="rounded-[var(--radius-card)] border border-ink-100 bg-white p-6 shadow-xs"
          >
            <p className="font-display text-xl text-ink-900">{PRODUCTS[key].name}</p>
            <p className="text-sm text-ink-400">{PRODUCTS[key].tagline}</p>
            <dl className="mt-4 divide-y divide-ink-100">
              {rows.map((row) => (
                <div
                  key={row.feature}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <dt className="w-28 shrink-0 text-sm text-ink-500">{row.feature}</dt>
                  <dd className="flex-1 text-right">
                    <CellValue value={row[key]} />
                  </dd>
                </div>
              ))}
            </dl>
            {showCtas && (
              <Button href={`/${key}`} variant="secondary" className="mt-6 w-full">
                {PRODUCTS[key].homeCard.buttonLabel}
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
