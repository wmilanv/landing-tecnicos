# Landing Servicio Técnico Línea Blanca

Landing page en Next.js 15 + Tailwind CSS v4 optimizada para conversión local, SEO técnico, seguridad OWASP, consumo mínimo de ancho de banda en Vercel y panel privado de estadísticas (`/admin`).

## Despliegue rápido en Vercel (semiproducción / demo cliente)

1. Sube esta carpeta (`landing-tecnicos`) a un repositorio en GitHub.
2. Importa el repositorio en **Vercel → Add New Project**.
3. Configura en **Environment Variables**:

```env
NEXT_PUBLIC_BUSINESS_NAME="Servicio Técnico Línea Blanca"
NEXT_PUBLIC_CITY="Bogotá y alrededores"
NEXT_PUBLIC_WHATSAPP="573000000000"
NEXT_PUBLIC_PHONE_DISPLAY="300 000 0000"
NEXT_PUBLIC_DEMO_MODE="true"
ADMIN_PASSWORD="TuClaveSeguraMin8Chars!"
ADMIN_SESSION_SECRET="un-secreto-largo-aleatorio"
```

- Con `NEXT_PUBLIC_DEMO_MODE="true"`, el sitio queda protegido contra indexación prematura en Google (`noindex` + `robots.txt` cerrado) mientras el cliente lo revisa en tu URL `.vercel.app`.
- Si omites `NEXT_PUBLIC_SITE_URL`, la aplicación detecta automáticamente el dominio asignado por Vercel (`VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`).

## Paso a producción definitiva

1. Reemplaza `NEXT_PUBLIC_WHATSAPP` y `NEXT_PUBLIC_PHONE_DISPLAY` por los reales del cliente.
2. Configura `NEXT_PUBLIC_SITE_URL="https://dominio-real.com"` y cambia `NEXT_PUBLIC_DEMO_MODE="false"`.
3. (Recomendado) Conecta **Upstash Redis** (plan gratuito en Vercel Marketplace) agregando `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` para persistencia permanente de las estadísticas de `/admin`.

## Comandos locales

```bash
npm install
npm run dev        # Desarrollo en http://localhost:3000
npm run typecheck  # Verificación TypeScript
npm run lint       # Verificación ESLint
npm run build      # Compilación de producción
```
