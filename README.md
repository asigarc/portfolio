# Portfolio Personal — Asier García Anta

Portfolio web bilingüe (Español / Inglés) desarrollado con **React**, **Vite** y **Tailwind CSS**, orientado a mostrar mi perfil académico, stack tecnológico y proyectos como estudiante de **Ingeniería Informática en la Universidad de Valladolid (UVa)**, con el objetivo de conectar para **prácticas en empresa** y **Trabajo de Fin de Grado (TFG)**.

🌐 **Demo en vivo:** *(Añade aquí tu enlace de Vercel o Netlify una vez desplegado)*

---

## Características principales

- **Diseño tecnológico y responsive:** Interfaz oscura con acentos cyan, avatar tipográfico (`student.json`) y adaptabilidad completa a escritorio, tablet y móvil.
- **Soporte bilingüe (ES / EN):** Cambio instantáneo de idioma en toda la aplicación sin recargas.
- **Arquitectura modular:** Separación clara entre datos, traducciones, hooks personalizados, componentes reutilizables y secciones.
- **Contacto directo:** Copia rápida del correo institucional al portapapeles con confirmación visual y enlaces directos a LinkedIn, GitHub y GitLab UVa.

---

## Stack Tecnológico

- **Frontend:** React 19, JavaScript (ES6+)
- **Estilos:** Tailwind CSS v4
- **Iconografía:** Lucide React + iconos SVG personalizados
- **Empaquetador y Linter:** Vite, Oxlint

---

## Estructura del Proyecto

```text
src/
├── components/     # Componentes reutilizables (Navbar, Footer, LanguageToggle, SocialLinks, SectionTitle)
├── sections/       # Secciones principales (Hero, About, Projects, Skills, Contact)
├── data/           # Datos desacoplados (profile.js, projects.js, skills.js, translations.js)
├── hooks/          # Custom hooks (useCopyEmail.js)
├── icons/          # Iconos SVG de redes y plataformas
├── App.jsx         # Componente raíz coordinador
├── main.jsx        # Punto de entrada
└── index.css       # Configuración de Tailwind CSS