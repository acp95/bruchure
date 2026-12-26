# Portafolio Profesional — Porfirio Antonio Cerna Pérez

Brochure digital y portafolio web de **Porfirio Antonio Cerna Pérez** (Ingeniero en Informática, CIP 326474, egresado de Maestría en Ciencias de la Computación), enfocado en:

- **Sistemas de Gestión Web** para empresas privadas e instituciones públicas.
- **Ciencia de Datos y Software a Medida**.
- **Infraestructura de Redes Ubiquiti UniFi y Cloud/Docker**.

## Stack Tecnológico

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** (`motion/react`) para transiciones suaves
- **Lucide React** y **React Icons**
- **GitHub Pages** (`gh-pages`) para despliegue estático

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

Si deseas **envío automático sin salir de la página** o activar botones directos de **WhatsApp** y **LinkedIn**, crea un archivo `.env.local` basado en [`.env.example`](.env.example):

```env
# Opción A: Formspree
VITE_FORMSPREE_ENDPOINT="https://formspree.io/f/tu_codigo"

# Opción B: Web3Forms
VITE_WEB3FORMS_KEY="tu_access_key"

# WhatsApp (formato internacional sin + ni espacios, ej. 51987654321)
VITE_WHATSAPP_NUMBER="519XXXXXXXX"

# LinkedIn
VITE_LINKEDIN_URL="https://www.linkedin.com/in/tu-perfil"
```
