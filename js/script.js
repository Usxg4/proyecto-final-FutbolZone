document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu");
    const linksMenu = menu ? menu.querySelectorAll("a") : [];

    
    if (menuToggle && menu) {
        menuToggle.addEventListener("click", () => {
            menu.classList.toggle("activo");
        });

        linksMenu.forEach((link) => {
            link.addEventListener("click", () => {
                menu.classList.remove("activo");
            });
        });
    }

    
    const inputBuscar = document.getElementById("buscar");
    const botonLimpiar = document.getElementById("limpiar");
    const sinResultados = document.getElementById("sin-resultados");

    const tarjetas = document.querySelectorAll(
        ".tarjeta-equipo, .tarjeta-jugador, .tarjeta-partido, .tarjeta-noticia"
    );
    const seccionesFiltrables = [
        document.getElementById("equipos"),
        document.getElementById("jugadores"),
        document.getElementById("partidos"),
        document.getElementById("noticias"),
    ].filter(Boolean);

    const filtrarContenido = () => {
        if (!inputBuscar) return;
        const termino = inputBuscar.value.trim().toLowerCase();
        let totalVisibles = 0;

        tarjetas.forEach((tarjeta) => {
            const texto = tarjeta.textContent.toLowerCase();
            const coincide = termino === "" || texto.includes(termino);
            tarjeta.hidden = !coincide;
            if (coincide) totalVisibles++;
        });

        seccionesFiltrables.forEach((seccion) => {
            const tarjetasSeccion = seccion.querySelectorAll(
                ".tarjeta-equipo, .tarjeta-jugador, .tarjeta-partido, .tarjeta-noticia"
            );
            const hayVisibleEnSeccion = Array.from(tarjetasSeccion).some(
                (item) => !item.hidden
            );
            seccion.hidden = termino !== "" && !hayVisibleEnSeccion;
        });

        if (sinResultados) {
            sinResultados.hidden = totalVisibles > 0;
        }
    };

    if (inputBuscar) {
        inputBuscar.addEventListener("input", filtrarContenido);
    }

    if (botonLimpiar && inputBuscar) {
        botonLimpiar.addEventListener("click", () => {
            inputBuscar.value = "";
            filtrarContenido();
            inputBuscar.focus();
        });
    }

    
    const modal = document.getElementById("modal");
    const cerrarModal = document.getElementById("cerrar-modal");
    const modalTitulo = document.getElementById("modal-titulo");
    const modalInformacion = document.getElementById("modal-informacion");

    const infoEquipos = {
        "real-madrid": {
            nombre: "Real Madrid CF",
            pais: "España",
            liga: "LaLiga",
            descripcion: "Club histórico de Madrid reconocido por su trayectoria en competiciones nacionales e internacionales.",
        },
        barcelona: {
            nombre: "FC Barcelona",
            pais: "España",
            liga: "LaLiga",
            descripcion: "Club catalán conocido por su estilo de juego asociativo y la formación de talentos en La Masia.",
        },
        "manchester-city": {
            nombre: "Manchester City FC",
            pais: "Inglaterra",
            liga: "Premier League",
            descripcion: "Club de Mánchester protagonista en el fútbol inglés y europeo en las últimas temporadas.",
        },
        liverpool: {
            nombre: "Liverpool FC",
            pais: "Inglaterra",
            liga: "Premier League",
            descripcion: "Tradicional club inglés con sede en Anfield y una amplia historia en el fútbol europeo.",
        },
    };

    document.querySelectorAll(".boton-info").forEach((boton) => {
        boton.addEventListener("click", () => {
            const clave = boton.dataset.equipo;
            const datos = infoEquipos[clave];
            if (!datos || !modal || !modalTitulo || !modalInformacion) return;

            modalTitulo.textContent = datos.nombre;
            modalInformacion.innerHTML = `
                <p><strong>País:</strong> ${datos.pais}</p>
                <p><strong>Liga:</strong> ${datos.liga}</p>
                <p>${datos.descripcion}</p>
            `;
            modal.hidden = false;
        });
    });

    const ocultarModal = () => {
        if (modal) modal.hidden = true;
    };

    if (cerrarModal) {
        cerrarModal.addEventListener("click", ocultarModal);
    }

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) ocultarModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") ocultarModal();
    });
});