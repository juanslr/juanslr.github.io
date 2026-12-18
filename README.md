# Juan Sergio Lora Ruiz · CV web

Currículum online de una sola página. Web estática hecha con **HTML, CSS y JavaScript**, sin frameworks ni paso de compilación.

## Características

- Gráfica interactiva de la carrera profesional: experiencia, prácticas, formación y certificaciones. Cada año es una columna del eje.
- Al seleccionar una etapa se ven sus tareas y las competencias técnicas adquiridas, con nivel por puntos y etiqueta **New** la primera vez que aparece cada una.
- Diseño responsive (de 320 px a pantallas grandes) y tema claro / oscuro automático.
- Accesible con teclado (flechas arriba/abajo en la gráfica) y respeta `prefers-reduced-motion`.
- Versión imprimible: `Ctrl + P` → *Guardar como PDF* genera el CV completo en lista.

## Estructura

```
.
├── index.html            # Estructura de la página
├── assets/
│   ├── css/style.css     # Estilos, colores y tema
│   ├── js/data.js        # TODO el contenido del CV (edita aquí)
│   ├── js/main.js        # Pinta el contenido y la gráfica
│   ├── img/favicon.svg   # Icono de la pestaña
│   └── docs/             # Pon aquí CV-Juan-Sergio-Lora.pdf
├── .vscode/              # Extensiones recomendadas (Live Server, Prettier)
└── README.md
```

## Editar el contenido

Todo está en `assets/js/data.js`:

- `profile`: nombre, cargo, ubicación, correo y enlaces.
- `about`: párrafos del perfil.
- `experience` / `education`: cada etapa con `from` y `to` (años para la gráfica; `to` es el año siguiente al último, p. ej. 2021–2022 → `from: 2021, to: 2023`), `tasks` y `skills`. Las prácticas llevan `type: "practicas"`.
- `certs`: certificaciones con `at` (posición en la gráfica) y `skills`.

El nivel de cada competencia se calcula solo: sube un punto cada vez que la competencia se repite en una etapa posterior. La primera vez que aparece lleva **New**.

## Ver en local

Abre la carpeta en VS Code, instala **Live Server** y pulsa *Go Live*. También funciona abriendo `index.html` con doble clic.

## Publicar en GitHub Pages

1. Crea un repositorio, por ejemplo `juanslr.github.io` para que sea tu web principal.
2. Sube el contenido de esta carpeta a la rama `main`.
3. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. En unos minutos estará en `https://juanslr.github.io/`.

## Contacto

- Correo: contactojuansergio@gmail.com
- LinkedIn: [juansergiolora](https://www.linkedin.com/in/juansergiolora/)
- GitHub: [juanslr](https://github.com/juanslr)
