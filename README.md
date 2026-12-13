# 📚 Librería El Rincón

Landing page informativa y catálogo digital diseñado bajo un enfoque *Mobile-First* para facilitar a los lectores de la comunidad la consulta de disponibilidad, préstamo, reserva y compra de libros mediante contacto directo por **WhatsApp**.

---

## 🎯 Problema que resuelve
Los usuarios locales desconocían el catálogo disponible y debían acudir físicamente al mostrador solo para preguntar existencias o apartar ejemplares. Este sitio centraliza los títulos disponibles y conecta cada acción directamente con el WhatsApp de la librería.

---

## ✨ Características principales
- **Diseño Responsivo (*Mobile-First*):** Adaptado principalmente para consulta rápida desde teléfonos celulares, escalando a cuadrícula de 3 columnas en escritorio.
- **Catálogo Dinámico Filtrable:** Clasificación por modalidad (**Todos**, **Préstamo** y **Venta**) mediante programación estructurada en JavaScript puro (*Vanilla JS*).
- **Acción Directa a WhatsApp:** Botones con enlaces `wa.me` y mensajes prellenados automáticamente según el trámite seleccionado (*Pedir prestado*, *Reservar*, *Comprar* o *Consultar dudas*).
- **Ubicación y Horarios:** Información de contacto, horarios de atención y mapa integrado de Google Maps.
- **Optimización Web y SEO:** HTML5 semántico, imágenes optimizadas en formato `.webp` y estructura preparada para obtener puntajes altos en Google Lighthouse.

---

## 🛠️ Tecnologías utilizadas
- **HTML5:** Estructura semántica (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **CSS3:** Variables nativas (`:root`), Flexbox, CSS Grid y *Media Queries* sin dependencias externas.
- **JavaScript (ES6+):** Programación estructurada con funciones modulares para el renderizado y filtrado del catálogo.
- **Git & GitHub Pages:** Control de versiones y despliegue continuo con certificado HTTPS.

---

## 📂 Estructura del proyecto

```text
libreria-el-rincon/
├── index.html          # Estructura principal del sitio
├── css/
│   └── styles.css      # Estilos responsivos y paleta de colores
├── js/
│   └── app.js          # Lógica estructurada del catálogo y enlaces a WhatsApp
├── img/
│   ├── logo.webp       # Logotipo de Librería El Rincón
│   └── portada.webp    # Ilustración principal del hero
└── README.md           # Documentación del proyecto
