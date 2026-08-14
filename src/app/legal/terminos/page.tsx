import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/templates/LegalPageTemplate";
import { SITE } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: `Condiciones de uso del sitio de ${SITE.name}.`,
};

export default function TerminosPage() {
  return (
    <LegalPageTemplate title="Términos y condiciones" updatedAt="agosto de 2026">
      <p>
        Al navegar por {SITE.name} aceptas los siguientes términos. Te
        pedimos que los leas con calma; están escritos para que sean fáciles
        de entender, no para ocultar información.
      </p>

      <h2>Qué es este sitio</h2>
      <p>
        {SITE.name} es un centro de recomendación independiente sobre
        formaciones de jabonería artesanal. No somos los creadores del
        Ebook, el Curso ni la Academia que recomendamos: analizamos su
        contenido y orientamos a cada visitante hacia la opción que
        consideramos más adecuada según su situación.
      </p>

      <h2>Compras y checkout</h2>
      <p>
        Todas las compras se procesan a través del checkout oficial de
        Hotmart. Jabones Rentables no almacena datos de pago ni tiene acceso
        a tu información financiera. Las condiciones de compra, facturación
        y garantía de cada formación son las establecidas por Hotmart y por
        el creador de cada producto.
      </p>

      <h2>Enlaces de afiliado</h2>
      <p>
        Algunos enlaces de este sitio son enlaces de afiliado: si compras a
        través de ellos, podemos recibir una comisión sin costo adicional
        para ti. Esto nunca influye en qué formación recomendamos primero —
        nuestras recomendaciones se basan en un análisis honesto del
        contenido de cada producto, no en la comisión que genera.
      </p>

      <h2>Uso del contenido</h2>
      <p>
        El contenido de este sitio (textos, comparaciones, evaluaciones) es
        propiedad de {SITE.name} y no puede reproducirse sin autorización.
      </p>

      <h2>Cambios en estos términos</h2>
      <p>
        Podemos actualizar estos términos ocasionalmente. La fecha de la
        última actualización siempre aparecerá en la parte superior de esta
        página.
      </p>
    </LegalPageTemplate>
  );
}
