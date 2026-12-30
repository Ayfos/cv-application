# CV Builder — React

Aplicación web para crear, editar y previsualizar un currículum vitae en tiempo real.

🔗 **Demo en vivo:** https://cv-application-three-livid.vercel.app

## Características

- Edición en tiempo real de tres secciones: información general, formación académica y experiencia laboral.
- Vista previa del CV actualizada al instante mientras escribes.
- Ciclo de edición y envío por sección (botones Enviar / Editar).
- Diseño responsive (móvil, tablet y escritorio).
- Tema oscuro Deep Navy con hoja de CV clara tipo papel.
- Formato de fechas adaptado a CV (`MM/AAAA`).

## Tecnologías

- **React** (componentes funcionales, `useState`, props, estado centralizado en `App`)
- **Vite**
- **CSS puro** (variables CSS, Grid, Flexbox, media queries)
- **ESLint**
- **Vercel** (despliegue continuo desde GitHub)

## Estructura del proyecto

```text
src/
├── components/
│   ├── CVPreview.jsx
│   ├── Education.jsx
│   ├── Experience.jsx
│   ├── Field.jsx
│   └── GeneralInfo.jsx
├── styles/
│   ├── App.css
│   ├── CVPreview.css
│   ├── Education.css
│   ├── Experience.css
│   ├── Field.css
│   ├── GeneralInfo.css
│   └── base.css
├── utils/
│   └── formatDate.js
├── App.jsx
└── main.jsx
