<div align="center">

# FútbolZone

**Clubes, figuras, agenda y actualidad del fútbol en una sola página.**

Sitio web estático construido con HTML, CSS y JavaScript, con búsqueda instantánea,
fichas de equipo en ventana modal y diseño adaptable a móvil.

[![Demo en vivo](https://img.shields.io/badge/Ver_demo-en_vivo-20d47b?style=flat-square&labelColor=0b1220)](https://usxg4.github.io/proyecto-final-FutbolZone/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-181717?style=flat-square&logo=github&logoColor=white)](https://usxg4.github.io/proyecto-final-FutbolZone/)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-3DA639?style=flat-square)](LICENSE)

[Demo](https://usxg4.github.io/proyecto-final-FutbolZone/) · [Vista completa](docs/preview.png) · [Reportar un problema](https://github.com/Usxg4/proyecto-final-FutbolZone/issues)

</div>

---

![Vista de la portada de FútbolZone](docs/hero.png)

## Sobre el proyecto

FútbolZone reúne en una sola página los cuatro frentes que sigue un aficionado:
los clubes más reconocidos, las figuras del momento, los próximos partidos y las
noticias de actualidad. La navegación es por anclas, la búsqueda filtra el
contenido mientras se escribe y cada club abre una ficha con su información
básica.

El proyecto no requiere backend ni proceso de compilación: son tres archivos
principales (`index.html`, `css/styles.css` y `js/script.js`) que se publican
directamente con GitHub Pages.

## Características

| Característica | Detalle |
| --- | --- |
| **Búsqueda instantánea** | Filtra equipos, jugadores, partidos y noticias en tiempo real; muestra un estado vacío cuando no hay coincidencias. |
| **Fichas de club** | Cada equipo abre una ventana modal con país, liga y una breve descripción. Se cierra con el botón, con `Esc` o haciendo clic fuera. |
| **Secciones temáticas** | Portada, equipos, jugadores, partidos y noticias, con navegación fija y desplazamiento suave. |
| **Diseño adaptable** | Rejillas fluidas y menú hamburguesa en pantallas pequeñas. |
| **Accesibilidad básica** | Textos alternativos en las imágenes, etiquetas ARIA en el menú y el modal, y foco visible en los controles. |
| **Sin dependencias** | HTML, CSS y JavaScript nativos; no hay frameworks, gestores de paquetes ni build. |

<details>
<summary><strong>Ver la página completa</strong></summary>

<br>

![Captura completa de FútbolZone](docs/preview.png)

</details>

## Tecnologías

- **HTML5** — estructura semántica y contenido.
- **CSS3** — variables, Grid, Flexbox, transiciones y *media queries*.
- **JavaScript (ES6)** — menú móvil, búsqueda, modal y filtrado del DOM.
- **GitHub Pages** — alojamiento estático del sitio.

## Estructura del proyecto

```text
proyecto-final-FutbolZone/
├── index.html          # Estructura y contenido de las secciones
├── css/
│   └── styles.css      # Estilos globales, componentes y responsive
├── js/
│   └── script.js       # Menú, búsqueda, modal y lógica de interacción
├── img/                # Escudos y fotografías de jugadores
├── docs/               # Capturas usadas en esta documentación
├── LICENSE
└── README.md
```

## Ejecutar en local

No hace falta instalar dependencias. Clona el repositorio y sirve la carpeta con
cualquier servidor estático:

```bash
git clone https://github.com/Usxg4/proyecto-final-FutbolZone.git
cd proyecto-final-FutbolZone

# Opción 1: Python
python -m http.server 8000

# Opción 2: Node.js
npx serve .
```

Luego abre <http://localhost:8000>. También puedes abrir `index.html` directamente
en el navegador, aunque se recomienda usar un servidor local para que las rutas se
comporten igual que en producción.

## Despliegue

El sitio se publica con **GitHub Pages** desde la rama `main`, en la raíz del
repositorio. Cualquier cambio enviado a esa rama se refleja automáticamente en:

<https://usxg4.github.io/proyecto-final-FutbolZone/>

## Equipo

| Integrante | GitHub |
| --- | --- |
| Euliser Andrés Urrego | [@Usxg4](https://github.com/Usxg4) |
| Santiago Luna | [@santiluna1505-create](https://github.com/santiluna1505-create) |
| Kevin Suárez | [@Kevin-R7-S](https://github.com/Kevin-R7-S) |
| Alex Hernández | [@AlexHernandez-g](https://github.com/AlexHernandez-g) |

## Créditos

Las fotografías y escudos provienen de **Wikimedia Commons** y se usan con fines
educativos. Las licencias y atribuciones de cada archivo están disponibles en su
página original.

## Licencia

Distribuido bajo la licencia [MIT](LICENSE). © 2026 FútbolZone.

## ✨ Funcionalidades principales

* Navegación intuitiva entre las secciones del sitio.
* Diseño responsive adaptable a dispositivos móviles, tabletas y escritorio.
* Secciones dinámicas con interactividad en JavaScript (partidos, noticias y equipos destacados).

## 🔮 Mejoras futuras

*  Integrar consumo de API externa para actualizar resultados de partidos en tiempo real.
*  Agregar modo oscuro (Dark Mode) con persistencia en `localStorage`.
*  Implementar filtros de búsqueda por equipo y fecha en la sección de noticias. ponga eso
