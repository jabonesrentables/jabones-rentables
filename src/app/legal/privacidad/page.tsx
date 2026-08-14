import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/templates/LegalPageTemplate";
import { SITE } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo ${SITE.name} recopila, usa y protege tu información.`,
};

export default function PrivacidadPage() {
  return (
    <LegalPageTemplate title="Política de privacidad" updatedAt="agosto de 2026">
      <p>
        En {SITE.name} nos tomamos en serio tu privacidad. Esta página
        explica, de forma clara y sin lenguaje técnico innecesario, qué
        información recopilamos cuando visitas este sitio y cómo la
        utilizamos.
      </p>

      <h2>Qué información recopilamos</h2>
      <p>
        Este sitio no incluye formularios de registro ni procesa pagos
        directamente. Si nos escribes por WhatsApp, la conversación queda
        almacenada en la propia aplicación de WhatsApp, sujeta a la política
        de privacidad de Meta. Si decides adquirir una formación, el proceso
        de pago y la recopilación de tus datos (nombre, correo, medio de
        pago) ocurren íntegramente en Hotmart, no en este sitio.
      </p>

      <h2>Cookies y analítica</h2>
      <p>
        Actualmente este sitio no utiliza cookies de seguimiento ni
        herramientas de analítica. Si en el futuro incorporamos herramientas
        como Google Analytics para entender mejor cómo mejorar la
        experiencia, actualizaremos esta página antes de activarlas.
      </p>

      <h2>Enlaces a terceros</h2>
      <p>
        Este sitio contiene enlaces hacia Hotmart (procesador de pago de
        nuestras formaciones recomendadas) y WhatsApp. Una vez que sales de
        Jabones Rentables, aplica la política de privacidad de esa
        plataforma.
      </p>

      <h2>Contacto</h2>
      <p>
        Si tienes preguntas sobre esta política, puedes escribirnos por
        WhatsApp desde el botón disponible en cualquier página del sitio.
      </p>
    </LegalPageTemplate>
  );
}
