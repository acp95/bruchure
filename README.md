# Portafolio Profesional — Porfirio Antonio Cerna Pérez

Portafolio web de **Porfirio Antonio Cerna Pérez** (Ingeniero en Informática, CIP 326474, Desarrollador Full Stack), orientado a presentar soluciones tecnológicas para empresas e instituciones:

- **Sistemas de Gestión Web** a medida.
- **Analítica y Software a Medida**.
- **Infraestructura de Redes Ubiquiti UniFi y Cloud/Docker**.

## Stack Tecnológico

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** (`motion/react`)
- **Lucide React** y **React Icons**
- **GitHub Pages** (`gh-pages`)

## Desarrollo Local

Requisitos previos: Node.js 18+.

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:3000/bruchure/`.

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo Vite |
| `npm run lint` | Verifica tipos con TypeScript (`tsc --noEmit`) |
| `npm run build` | Genera el bundle de producción en `dist/` |
| `npm run preview` | Previsualiza el build de producción localmente |
| `npm run deploy` | Compila y publica `dist/` en GitHub Pages |

## Configuración de Contacto y Canales Directos

El formulario de contacto funciona sin configuración adicional abriendo el cliente de correo del visitante (`mailto:`) junto con una opción para copiar el resumen del mensaje.

Para habilitar envío directo mediante API o activar accesos directos de **WhatsApp** y **LinkedIn**, crea un archivo `.env.local` tomando como base [`.env.example`](.env.example).
