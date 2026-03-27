# CRM Dashboard Full Stack

Dashboard administrativo tipo CRM enfocado en la gestión de clientes, métricas y seguimiento comercial en tiempo real. Aplicación full stack con frontend moderno desarrollado en Next.js y conectado a una API REST real desplegada en la nube con persistencia en base de datos.

* Demo en producción (frontend): https://crm-dashboard-front.vercel.app/login

* Backend API: https://crm-api-backend-production.up.railway.app

* Video demo: https://www.loom.com/share/dedeb43e54e04083ae30f029a23dc993


Este sistema incluye autenticación segura con JWT, un dashboard con métricas dinámicas, visualización de clientes, gráficas, filtros avanzados y operaciones CRUD completas. La interfaz está diseñada bajo un enfoque SaaS moderno, con estados visuales claros, feedback inmediato mediante toasts y una experiencia de usuario fluida.

## Funcionalidades principales

* Autenticación segura con JWT
* Dashboard con métricas dinámicas en tiempo real
* Visualización de clientes y actividad comercial
* Gráficas de distribución y crecimiento
* Listado de clientes con búsqueda y filtros
* Creación, edición y eliminación de clientes (CRUD)
* Feedback visual con toasts y estados de carga
* Persistencia real en base de datos
* Interfaz moderna tipo SaaS

## Filtros avanzados (Backend)

La API permite realizar filtros dinámicos directamente desde el backend utilizando parámetros de consulta:

* GET /api/clients
* GET /api/clients?search=empresa
* GET /api/clients?status=Nuevo
* GET /api/clients?search=empresa&status=Nuevo

## Stack tecnológico

Frontend:

* Next.js
* TypeScript
* Tailwind CSS
* shadcn/ui
* Recharts
* Sonner

Backend:

* Node.js
* Express
* PostgreSQL
* JWT Authentication

Infraestructura:

* Vercel (frontend)
* Railway (backend y base de datos)

## Ejecución local

1. Clonar el repositorio
2. Instalar dependencias:
   npm install
3. Ejecutar el proyecto:
   npm run dev

## Variables de entorno

NEXT_PUBLIC_API_URL=http://localhost:3000

## Sobre el proyecto

Este proyecto fue desarrollado como una solución SaaS moderna para la gestión de clientes, demostrando integración full stack, arquitectura limpia, consumo de APIs reales y despliegue en la nube.

## Autor

Martín Hernández

Full-Stack Developer | API Integrations | Microservices
