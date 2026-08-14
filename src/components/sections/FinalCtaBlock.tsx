import { Button } from "@/components/buttons/Button";
import { ArrowRightIcon, ShieldIcon } from "@/components/shared/icons";
import { TRUST_COPY } from "@/lib/config/site";

interface FinalCtaBlockProps {
  text: string;
  buttonLabel: string;
  buttonHref: string;
  external?: boolean;
  /** Muestra el aviso de checkout de Hotmart y los sellos de confianza (solo páginas de producto) */
  showCheckoutTrust?: boolean;
}

export function FinalCtaBlock({
  text,
  buttonLabel,
  buttonHref,
  external = false,
  showCheckoutTrust = false,
}: FinalCtaBlockProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-lavender-600 to-lavender-700 py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(45% 65% at 15% 0%, hsl(0 0% 100% / 0.18), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <p className="text-lg leading-relaxed text-white text-pretty">{text}</p>

        {showCheckoutTrust && (
          <p className="mt-6 text-sm text-lavender-100">
            {TRUST_COPY.checkoutNotice}
          </p>
        )}

        <div className="mt-8">
          <Button
            href={buttonHref}
            external={external}
            variant="secondary"
            size="lg"
            className="!bg-white"
            icon={<ArrowRightIcon className="h-4 w-4" aria-hidden="true" />}
          >
            {buttonLabel}
          </Button>
        </div>

        {showCheckoutTrust && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-lavender-100">
            <span className="inline-flex items-center gap-1.5">
              <ShieldIcon className="h-4 w-4" aria-hidden="true" />
              {TRUST_COPY.securePayment}
            </span>
            <span>{TRUST_COPY.lifetimeAccess}</span>
            <span>{TRUST_COPY.guarantee}</span>
          </div>
        )}
      </div>
    </section>
  );
}
