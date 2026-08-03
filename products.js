/* ======================================================================
   PRODUCTOS — este es el único archivo que necesitas tocar para
   agregar o modificar productos. Los visitantes de la página NO pueden
   editar nada; todo el contenido sale de aquí.

   Para agregar un producto real, copia este bloque dentro del arreglo
   PRODUCTS (más abajo) y completa los campos:

   {
     category: "ninos",              // ninos | docentes | ia
     subcategory: "4 años",          // debe coincidir EXACTO con el nombre
                                      // de la subcategoría (ver CATS en script.js)
     name: "Nombre del recurso",
     image: "assets/productos/nombre.jpg",   // deja "" si aún no tienes imagen
     description: "Descripción del recurso: qué es, para quién es y qué resuelve.",
     includes: "Qué incluye el paquete",
     format: "PDF imprimible",
     pages: "12 páginas",
     age: "4 años",                  // o "No aplica" para docentes / IA
     hotmartUrl: "https://pay.hotmart.com/XXXXXXXXXX",  // enlace del producto en Hotmart
     previewUrl: ""                  // opcional: enlace a una vista previa (PDF, imagen, etc.)
   },

   Si una subcategoría no tiene productos todavía en este arreglo, la
   tienda muestra automáticamente 3 tarjetas de ejemplo para que puedas
   ver cómo se vería, con el botón de compra deshabilitado hasta que
   agregues un hotmartUrl real.
   ====================================================================== */

const PRODUCTS = [

  // --- Ejemplo real, descomenta y edita cuando tengas tu primer producto ---
  // {
  //   category: "ninos",
  //   subcategory: "4 años",
  //   name: "Cuaderno de lectoescritura",
  //   image: "assets/productos/lectoescritura-4-anos.jpg",
  //   description: "Un cuaderno imprimible para reforzar las primeras letras y sonidos.",
  //   includes: "20 fichas + portada",
  //   format: "PDF imprimible tamaño carta",
  //   pages: "20 páginas",
  //   age: "4 años",
  //   hotmartUrl: "https://pay.hotmart.com/XXXXXXXXXX",
  //   previewUrl: ""
  // },

];
