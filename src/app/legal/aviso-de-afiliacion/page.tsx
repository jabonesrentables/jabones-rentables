import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/templates/LegalPageTemplate";
import { SITE } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Aviso de afiliación",
  description: `Cómo se financia ${SITE.name} y cómo eso afecta —o no— nuestras recomendaciones.`,
};

export default function AvisoAfiliacionPage() {
  return (
    <LegalPageTemplate title="Aviso de afiliación" updatedAt="agosto de 2026">
      <p>
        Creemos que la transparencia es parte de la confianza que queremos
        construir contigo, así que preferimos explicarlo con claridad en
        lugar de dejarlo en letra pequeña.
      </p>

      <h2>Cómo se financia este sitio</h2>
      <p>
        {SITE.name} recomienda formaciones de jabonería artesanal a través
        de enlaces de afiliado de Hotmart. Si adquieres una formación
        haciendo clic en uno de nuestros enlaces, recibimos una comisión.
        Esto no representa ningún costo adicional para ti: pagas exactamente
        el mismo precio que si compraras directamente.
      </p>

      <h2>Cómo elegimos qué recomendar</h2>
      <p>
        Antes de recomendar cualquier formación, analizamos su contenido,
        sus recursos y el tipo de experiencia que ofrece a sus estudiantes.
        No elegimos una formación por la comisión que ofrece, sino por el
        valor que puede aportar a quien la necesita. Nuestro objetivo es
        ayudarte a elegir la opción que mejor se adapte a tu nivel y
        objetivos.
      </p>

      <h2>Nuestro compromiso</h2>
      <p>
        Preferimos perder una venta antes que recomendar una formación que
        no sea la adecuada para ti. Si aún tienes dudas sobre cuál
        formación se adapta mejor a tu situación, estaremos encantados de
        orientarte por WhatsApp.
      </p>
    </LegalPageTemplate>
  );
}
