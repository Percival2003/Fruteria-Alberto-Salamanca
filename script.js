(() => {
  "use strict";

  /* ==========================================================================
     GALERÍAS DE FOTOS
     --------------------------------------------------------------------------
     Para añadir fotos reales:
       1. Guarda la imagen en la carpeta de su apartado dentro de assets/img/.
       2. Añade un objeto a la lista "fotos" de su apartado (fruta, verdura o cestas) con estas propiedades:
            src    → ruta del archivo, por ejemplo "assets/img/fruta/naranjas.jpg"
            alt    → descripción de la foto para personas que no pueden verla
            titulo → (opcional) texto que aparece sobre la foto

     Mientras "fotos" esté vacía, se muestran los marcadores de posición.
     En cuanto añadas al menos una foto a un apartado, sus marcadores desaparecen.
     Cada marcador admite "ilustracion" opcional ("illus-cesta" o "illus-navidad")
     para usar una ilustración distinta a la del apartado.
     ========================================================================== */
  const GALERIAS = {
    fruta: {
      etiqueta: "Fruta",
      ilustracion: "illus-fruta",
      fotos: [
        // { src: "assets/img/fruta/naranjas.jpg", alt: "Naranjas y mandarinas recién recogidas", titulo: "Cítricos de temporada" },
      ],
      placeholders: [
        { tono: "peach", titulo: "Fruta de temporada" },
        { tono: "sage", titulo: "Recién llegada" },
        { tono: "butter", titulo: "Para llevar" },
      ],
    },
    verdura: {
      etiqueta: "Verdura",
      ilustracion: "illus-verdura",
      fotos: [
        // { src: "assets/img/verdura/verduras.jpg", alt: "Verduras frescas de la huerta", titulo: "De la huerta" },
      ],
      placeholders: [
        { tono: "sage", titulo: "Verdura fresca" },
        { tono: "butter", titulo: "De la huerta" },
        { tono: "peach", titulo: "Para tu cocina" },
      ],
    },
    cestas: {
      etiqueta: "Cestas",
      ilustracion: "illus-cesta",
      fotos: [
        // { src: "assets/img/cestas/cesta.jpg", alt: "Cesta para regalo con fruta variada", titulo: "Cesta para regalar" },
        // { src: "assets/img/cestas/cesta-navidad.jpg", alt: "Cesta de Navidad con productos de temporada", titulo: "Cesta de Navidad" },
      ],
      placeholders: [
        { tono: "cream", titulo: "Cesta para regalar" },
        { tono: "rose", titulo: "Un detalle especial" },
        { tono: "butter", titulo: "Para sorprender" },
        { tono: "cream", titulo: "Cesta de Navidad", ilustracion: "illus-navidad" },
        { tono: "sage", titulo: "Detalles de fiesta", ilustracion: "illus-navidad" },
        { tono: "peach", titulo: "Para compartir", ilustracion: "illus-navidad" },
      ],
    },
  };

  const ICONO_AMPLIAR = '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-expand"></use></svg>';
  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ---------- Utilidades ---------- */
  const seleccionarTodos = (selector, contexto = document) => Array.from(contexto.querySelectorAll(selector));

  /* ---------- Galerías ---------- */
  function crearMarcador(datos, item) {
    const article = document.createElement("article");
    article.className = `gallery__item placeholder placeholder--${item.tono || "sage"}`;

    const badge = document.createElement("span");
    badge.className = "placeholder__badge";
    badge.textContent = "Foto próximamente";

    const art = document.createElement("div");
    art.className = "placeholder__art";
    art.setAttribute("aria-hidden", "true");

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 240 200");
    svg.setAttribute("focusable", "false");
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", `#${item.ilustracion || datos.ilustracion || "illus-fruta"}`);
    svg.append(use);
    art.append(svg);

    const caption = document.createElement("div");
    caption.className = "placeholder__caption";
    const titulo = document.createElement("strong");
    titulo.textContent = item.titulo || "Foto próximamente";
    const etiqueta = document.createElement("span");
    etiqueta.textContent = datos.etiqueta || "Frutería Alberto";
    caption.append(titulo, etiqueta);

    article.append(badge, art, caption);
    return article;
  }

  function crearFoto(foto, indice, alPulsar, cargarYa) {
    const article = document.createElement("article");
    article.className = "gallery__item gallery__item--photo";

    const alt = foto.alt || foto.titulo || "Foto de Frutería Alberto";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery__open";
    button.setAttribute("aria-label", `Ampliar foto: ${foto.titulo || alt}`);

    const img = document.createElement("img");
    img.src = foto.src;
    img.alt = alt;
    img.width = 900;
    img.height = 1125;
    img.loading = indice === 0 && cargarYa ? "eager" : "lazy";
    img.decoding = "async";

    img.addEventListener("error", () => {
      article.classList.add("is-error");
      button.disabled = true;
    }, { once: true });

    const zoom = document.createElement("span");
    zoom.className = "gallery__zoom";
    zoom.setAttribute("aria-hidden", "true");
    zoom.innerHTML = ICONO_AMPLIAR;

    button.append(img, zoom);

    if (foto.titulo) {
      const caption = document.createElement("span");
      caption.className = "gallery__caption";
      caption.textContent = foto.titulo;
      button.append(caption);
    }

    button.addEventListener("click", () => alPulsar(indice, button));

    const fallback = document.createElement("p");
    fallback.className = "gallery__fallback";
    const fallbackTitulo = document.createElement("strong");
    fallbackTitulo.textContent = "No se pudo cargar la foto";
    const fallbackTexto = document.createElement("span");
    fallbackTexto.textContent = "Prueba a recargar la página o escríbenos por WhatsApp.";
    fallback.append(fallbackTitulo, fallbackTexto);

    article.append(button, fallback);
    return article;
  }

  function renderizarGaleria(contenedor, datos, esPrimeraGaleria) {
    const fotos = Array.isArray(datos.fotos) ? datos.fotos.filter((foto) => foto && foto.src) : [];
    const placeholders = Array.isArray(datos.placeholders) ? datos.placeholders : [];
    const fragmento = document.createDocumentFragment();

    contenedor.replaceChildren();

    if (fotos.length > 0) {
      contenedor.dataset.count = String(fotos.length);
      contenedor.classList.add("gallery--photos");

      fotos.forEach((foto, indice) => {
        const article = crearFoto(foto, indice, (i, boton) => abrirLightbox(fotos, i, boton), esPrimeraGaleria);
        fragmento.append(article);
      });
    } else {
      contenedor.dataset.count = String(placeholders.length);
      contenedor.classList.add("gallery--placeholders");

      placeholders.forEach((item) => {
        fragmento.append(crearMarcador(datos, item));
      });
    }

    contenedor.append(fragmento);
  }

  function iniciarGalerias() {
    let primeraGaleria = true;

    Object.entries(GALERIAS).forEach(([clave, datos]) => {
      const contenedor = document.querySelector(`[data-gallery="${clave}"]`);
      if (!contenedor) return;

      renderizarGaleria(contenedor, datos, primeraGaleria);
      primeraGaleria = false;
    });
  }

  /* ---------- Visor de fotos ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxError = document.getElementById("lightbox-error");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const btnAnterior = lightbox ? lightbox.querySelector("[data-lightbox-prev]") : null;
  const btnSiguiente = lightbox ? lightbox.querySelector("[data-lightbox-next]") : null;
  const btnCerrar = lightbox ? lightbox.querySelector("[data-lightbox-close]") : null;

  const estadoLightbox = {
    fotos: [],
    indice: 0,
    disparador: null,
  };

  function pintarLightbox() {
    const foto = estadoLightbox.fotos[estadoLightbox.indice];
    if (!foto) return;

    const alt = foto.alt || foto.titulo || "Foto de Frutería Alberto";
    lightboxImg.hidden = false;
    if (lightboxError) lightboxError.hidden = true;
    lightboxImg.src = foto.src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = foto.titulo || foto.alt || "Foto de Frutería Alberto";
    lightboxCounter.textContent = `${estadoLightbox.indice + 1} / ${estadoLightbox.fotos.length}`;

    const hayVarias = estadoLightbox.fotos.length > 1;
    if (btnAnterior) btnAnterior.hidden = !hayVarias;
    if (btnSiguiente) btnSiguiente.hidden = !hayVarias;
  }

  function abrirLightbox(fotos, indice, disparador) {
    if (!lightbox || typeof lightbox.showModal !== "function") {
      window.open(fotos[indice].src, "_blank", "noopener");
      return;
    }

    estadoLightbox.fotos = fotos;
    estadoLightbox.indice = indice;
    estadoLightbox.disparador = disparador;

    pintarLightbox();

    if (!lightbox.open) lightbox.showModal();
    document.body.classList.add("lightbox-open");
  }

  function moverLightbox(paso) {
    const total = estadoLightbox.fotos.length;
    if (total < 2) return;

    estadoLightbox.indice = (estadoLightbox.indice + paso + total) % total;
    pintarLightbox();
  }

  function cerrarLightbox() {
    if (lightbox && lightbox.open) lightbox.close();
  }

  function iniciarLightbox() {
    if (!lightbox) return;

    if (btnAnterior) btnAnterior.addEventListener("click", () => moverLightbox(-1));
    if (btnSiguiente) btnSiguiente.addEventListener("click", () => moverLightbox(1));
    if (btnCerrar) btnCerrar.addEventListener("click", cerrarLightbox);

    lightboxImg.addEventListener("error", () => {
      lightboxImg.hidden = true;
      if (lightboxError) lightboxError.hidden = false;
    });

    lightboxImg.addEventListener("load", () => {
      lightboxImg.hidden = false;
      if (lightboxError) lightboxError.hidden = true;
    });

    lightbox.addEventListener("click", (evento) => {
      if (evento.target === lightbox) cerrarLightbox();
    });

    lightbox.addEventListener("keydown", (evento) => {
      if (estadoLightbox.fotos.length < 2) return;

      if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        moverLightbox(-1);
      } else if (evento.key === "ArrowRight") {
        evento.preventDefault();
        moverLightbox(1);
      }
    });

    lightbox.addEventListener("close", () => {
      document.body.classList.remove("lightbox-open");

      const disparador = estadoLightbox.disparador;
      estadoLightbox.fotos = [];
      estadoLightbox.indice = 0;
      estadoLightbox.disparador = null;

      if (disparador && document.contains(disparador) && !disparador.disabled) {
        disparador.focus();
      }
    });
  }

  /* ---------- Cabecera y menú ---------- */
  function iniciarCabecera() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    let pendiente = false;

    const actualizar = () => {
      pendiente = false;
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    const programar = () => {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(actualizar);
    };

    actualizar();
    window.addEventListener("scroll", programar, { passive: true });
  }

  function iniciarMenu() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    const establecerAbierto = (abierto) => {
      nav.classList.toggle("is-open", abierto);
      toggle.setAttribute("aria-expanded", String(abierto));
      toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    };

    toggle.addEventListener("click", () => {
      establecerAbierto(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (evento) => {
      if (evento.target.closest("a")) establecerAbierto(false);
    });

    document.addEventListener("click", (evento) => {
      if (nav.classList.contains("is-open") && !evento.target.closest(".site-header")) {
        establecerAbierto(false);
      }
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && nav.classList.contains("is-open")) {
        establecerAbierto(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024 && nav.classList.contains("is-open")) {
        establecerAbierto(false);
      }
    });
  }

  function iniciarNavegacionActiva() {
    const enlaces = seleccionarTodos(".nav__link");
    const secciones = enlaces
      .map((enlace) => {
        const destino = enlace.getAttribute("href") || "";
        return destino.startsWith("#") ? document.getElementById(destino.slice(1)) : null;
      })
      .filter(Boolean);

    if (secciones.length === 0) return;

    const activar = (id) => {
      enlaces.forEach((enlace) => {
        const activo = enlace.getAttribute("href") === `#${id}`;
        enlace.classList.toggle("is-active", activo);
        if (activo) {
          enlace.setAttribute("aria-current", "location");
        } else {
          enlace.removeAttribute("aria-current");
        }
      });
    };

    const calcular = () => {
      const linea = window.innerHeight * 0.4;
      let actual = secciones[0];

      secciones.forEach((seccion) => {
        if (seccion.getBoundingClientRect().top <= linea) actual = seccion;
      });

      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (alFinal) actual = secciones[secciones.length - 1];

      activar(actual.id);
    };

    let pendiente = false;

    const programar = () => {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(() => {
        pendiente = false;
        calcular();
      });
    };

    calcular();
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    window.addEventListener("hashchange", calcular);
  }

  function iniciarAnio() {
    const anio = document.getElementById("year");
    if (anio) anio.textContent = String(new Date().getFullYear());
  }

  /* ---------- Arranque ---------- */
  iniciarGalerias();
  iniciarLightbox();
  iniciarCabecera();
  iniciarMenu();
  iniciarNavegacionActiva();
  iniciarAnio();
})();
