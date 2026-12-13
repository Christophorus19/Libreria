/*
 * ============================================================
 * Librería El Rincón — js/app.js
 * ------------------------------------------------------------
 * Programación estructurada: sin objetos complejos de diseño
 * orientado a objetos y sin librerías externas. Solo consta de:
 *   - constantes y variables locales,
 *   - funciones modulares (declaraciones simples),
 *   - estructuras secuenciales, condicionales (if / else)
 *     y bucles (for / forEach).
 * ============================================================
 */

"use strict";

/* ------------------------------------------------------------
 * CONFIGURACIÓN
 * Cambia este número por tu WhatsApp real cuando lo tengas:
 * código de país de México (52) + tus 10 dígitos,
 * sin el signo "+" y sin espacios. Ejemplo: "52" + "9931234567".
 * ------------------------------------------------------------ */
const TELEFONO_WHATSAPP = "529930000000";

/* ------------------------------------------------------------
 * DATOS
 * Catálogo de ejemplo: arreglo de objetos literales simples.
 * modalidad puede ser: "prestamo", "venta" o "reserva"
 * (disponible para reserva).
 * ------------------------------------------------------------ */
const CATALOGO_LIBROS = [
  { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", categoria: "Novela", modalidad: "prestamo" },
  { id: 2, titulo: "El Principito", autor: "Antoine de Saint-Exupéry", categoria: "Fábula infantil", modalidad: "venta" },
  { id: 3, titulo: "La sombra del viento", autor: "Carlos Ruiz Zafón", categoria: "Novela", modalidad: "prestamo" },
  { id: 4, titulo: "Hábitos atómicos", autor: "James Clear", categoria: "Desarrollo personal", modalidad: "venta" },
  { id: 5, titulo: "Orgullo y prejuicio", autor: "Jane Austen", categoria: "Novela clásica", modalidad: "reserva" },
  { id: 6, titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", categoria: "Clásico", modalidad: "reserva" },
  { id: 7, titulo: "Harry Potter y la piedra filosofal", autor: "J. K. Rowling", categoria: "Fantasía juvenil", modalidad: "prestamo" },
  { id: 8, titulo: "El arte de la guerra", autor: "Sun Tzu", categoria: "Estrategia", modalidad: "venta" }
];

/* ------------------------------------------------------------
 * FUNCIÓN 1: construirEnlaceWhatsApp(accion, tituloLibro)
 * Función pura: no modifica el DOM ni los datos globales.
 * Arma el mensaje según la acción, lo codifica con
 * encodeURIComponent() y devuelve la URL de WhatsApp
 * (https://wa.me/<telefono>?text=<mensaje>).
 * Acciones válidas: "pedir prestado", "reservar", "comprar"
 * o cualquier otro valor para una "consulta general".
 * ------------------------------------------------------------ */
function construirEnlaceWhatsApp(accion, tituloLibro) {
  let mensaje = "";

  if (accion === "pedir prestado") {
    mensaje = "Hola, quiero pedir prestado el libro \"" + tituloLibro + "\". ¿Sigue disponible?";
  } else if (accion === "reservar") {
    mensaje = "Hola, quiero reservar el libro \"" + tituloLibro + "\". ¿Me lo apartan, por favor?";
  } else if (accion === "comprar") {
    mensaje = "Hola, quiero comprar el libro \"" + tituloLibro + "\". ¿Cuál es el precio?";
  } else {
    mensaje = "Hola, quiero hacer una consulta general sobre libros de Librería El Rincón.";
  }

  const mensajeCodificado = encodeURIComponent(mensaje);
  return "https://wa.me/" + TELEFONO_WHATSAPP + "?text=" + mensajeCodificado;
}

/* ------------------------------------------------------------
 * FUNCIÓN 2: crearTarjetaLibroHTML(libro)
 * Recibe un libro y devuelve el texto HTML de su tarjeta.
 * Con condicionales (if / else) asigna la etiqueta visible,
 * el texto del botón, la acción de WhatsApp y la variante
 * visual según la modalidad del libro.
 * ------------------------------------------------------------ */
function crearTarjetaLibroHTML(libro) {
  let etiqueta = "";
  let textoBoton = "";
  let accion = "";
  let modalidadVisible = "";

  if (libro.modalidad === "prestamo") {
    etiqueta = "Préstamo";
    textoBoton = "Pedir prestado";
    accion = "pedir prestado";
    modalidadVisible = "prestamo";
  } else if (libro.modalidad === "venta") {
    etiqueta = "Venta";
    textoBoton = "Comprar";
    accion = "comprar";
    modalidadVisible = "venta";
  } else {
    // Cualquier otra modalidad se trata como "disponible para reserva".
    etiqueta = "Disponible para reserva";
    textoBoton = "Reservar";
    accion = "reservar";
    modalidadVisible = "reserva";
  }

  const enlaceWhatsApp = construirEnlaceWhatsApp(accion, libro.titulo);
  const inicial = libro.titulo.charAt(0).toUpperCase();

  const tarjetaHTML =
    "<article class=\"tarjeta-libro tarjeta-libro--" + modalidadVisible + "\">" +
      "<div class=\"libro-portada\" aria-hidden=\"true\"><span>" + inicial + "</span></div>" +
      "<div class=\"tarjeta-cuerpo\">" +
        "<p class=\"libro-categoria\">" + libro.categoria + "</p>" +
        "<h3 class=\"libro-titulo\">" + libro.titulo + "</h3>" +
        "<p class=\"libro-autor\">de " + libro.autor + "</p>" +
        "<p class=\"etiqueta etiqueta--" + modalidadVisible + "\">" + etiqueta + "</p>" +
        "<a class=\"boton boton-whatsapp boton-tarjeta\" href=\"" + enlaceWhatsApp + "\" " +
           "target=\"_blank\" rel=\"noopener\" " +
           "aria-label=\"" + textoBoton + " por WhatsApp el libro " + libro.titulo + "\">" + textoBoton + "</a>" +
      "</div>" +
    "</article>";

  return tarjetaHTML;
}

/* ------------------------------------------------------------
 * FUNCIÓN 3: renderizarCatalogo(listaLibros)
 * Limpia el contenedor de la cuadrícula y lo rellena
 * recorriendo la lista con un bucle for, insertando la
 * tarjeta HTML de cada libro. También actualiza el texto
 * de cuántos libros se están mostrando.
 * ------------------------------------------------------------ */
function renderizarCatalogo(listaLibros) {
  const contenedor = document.getElementById("rejilla-libros");
  const mensajeResultado = document.getElementById("mensaje-resultado");

  // Si el contenedor no existe en la página, no hay nada que hacer.
  if (contenedor === null) {
    return;
  }

  // 1) Limpiar el contenedor antes de volver a dibujar.
  contenedor.innerHTML = "";

  // 2) Si la lista está vacía, mostrar un aviso.
  if (listaLibros.length === 0) {
    contenedor.innerHTML = "<p class=\"sin-resultados\">No hay libros en esta modalidad por el momento. Escríbenos por WhatsApp y te avisamos cuando lleguen.</p>";

    if (mensajeResultado !== null) {
      mensajeResultado.textContent = "No se encontraron libros en esta modalidad.";
    }
    return;
  }

  // 3) Recorrer la lista e ir acumulando las tarjetas.
  let tarjetasHTML = "";

  for (let i = 0; i < listaLibros.length; i++) {
    tarjetasHTML = tarjetasHTML + crearTarjetaLibroHTML(listaLibros[i]);
  }

  // 4) Insertar todas las tarjetas de una sola vez.
  contenedor.innerHTML = tarjetasHTML;

  // 5) Informar cuántos libros se muestran.
  if (mensajeResultado !== null) {
    if (listaLibros.length === 1) {
      mensajeResultado.textContent = "Mostrando 1 libro.";
    } else {
      mensajeResultado.textContent = "Mostrando " + listaLibros.length + " libros.";
    }
  }
}

/* ------------------------------------------------------------
 * FUNCIÓN 4: filtrarLibros(modalidad)
 * Filtra el catálogo original según la modalidad elegida
 * ("todos", "prestamo", "venta" o "reserva") y manda la
 * lista resultante a renderizarCatalogo().
 * El arreglo original nunca se modifica.
 * ------------------------------------------------------------ */
function filtrarLibros(modalidad) {
  let listaFiltrada = [];

  if (modalidad === "todos") {
    listaFiltrada = CATALOGO_LIBROS;
  } else {
    for (let i = 0; i < CATALOGO_LIBROS.length; i++) {
      if (CATALOGO_LIBROS[i].modalidad === modalidad) {
        listaFiltrada.push(CATALOGO_LIBROS[i]);
      }
    }
  }

  renderizarCatalogo(listaFiltrada);
}

/* ------------------------------------------------------------
 * FUNCIÓN 5: inicializarAplicacion()
 * Función principal: se ejecuta al cargar el DOM.
 * 1) Asigna el evento de clic a cada botón de filtro y
 *    marca visualmente el botón activo.
 * 2) Actualiza los enlaces fijos de WhatsApp (hero,
 *    sección de ubicación y pie de página) usando la
 *    misma función construirEnlaceWhatsApp(), de modo que
 *    todo depende de la única constante TELEFONO_WHATSAPP.
 * 3) Dibuja el catálogo completo ("Todos") al inicio.
 * ------------------------------------------------------------ */
function inicializarAplicacion() {
  const botonesFiltro = document.querySelectorAll(".boton-filtro");

  botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
      // Quitar el estado activo de todos los botones.
      botonesFiltro.forEach(function (otroBoton) {
        otroBoton.classList.remove("activo");
        otroBoton.setAttribute("aria-pressed", "false");
      });

      // Activar el botón pulsado y filtrar con su modalidad.
      boton.classList.add("activo");
      boton.setAttribute("aria-pressed", "true");
      filtrarLibros(boton.getAttribute("data-modalidad"));
    });
  });

  // Enlace del botón principal del hero.
  const enlaceGeneral = document.getElementById("enlace-whatsapp-general");
  if (enlaceGeneral !== null) {
    enlaceGeneral.setAttribute("href", construirEnlaceWhatsApp("consulta general", ""));
  }

  // Enlace del botón de la sección de ubicación.
  const enlaceUbicacion = document.getElementById("enlace-whatsapp-ubicacion");
  if (enlaceUbicacion !== null) {
    enlaceUbicacion.setAttribute("href", construirEnlaceWhatsApp("consulta general", ""));
  }

  // Enlace rápido de WhatsApp del pie de página.
  const enlacePie = document.getElementById("enlace-whatsapp-footer");
  if (enlacePie !== null) {
    enlacePie.setAttribute("href", construirEnlaceWhatsApp("consulta general", ""));
  }

  // Renderizado inicial: mostrar todos los libros.
  filtrarLibros("todos");
}

// Arrancar la aplicación cuando el DOM esté listo.
document.addEventListener("DOMContentLoaded", inicializarAplicacion);
