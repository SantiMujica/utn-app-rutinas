# Sistema de Gestión de Rutinas de Gimnasio - Frontend

**Trabajo Final para Programación 4 - UTN**

Interfaz de usuario moderna y reactiva desarrollada con **React**, **Vite** y **Material UI** para la gestión de planes de entrenamiento.

## 1. Descripción del Proyecto

Este proyecto constituye el cliente web (SPA) que interactúa con la API RESTful de Rutinas. Permite a los usuarios visualizar, crear, editar y eliminar rutinas de gimnasio mediante una interfaz intuitiva que incluye:
* Modo Oscuro/Claro (Dark Mode).
* Búsqueda en tiempo real.
* Gestión de formularios complejos (Maestro-Detalle).
* Diseño responsivo y adaptativo.

## 2. Requisitos Previos

Asegúrate de tener instalados los siguientes componentes:

* **Node.js:** Versión 18.0.0 o superior (Recomendado LTS).
* **npm:** Gestor de paquetes incluido con Node.js.

## 3. Instalación

Sigue estos pasos dentro de la carpeta `frontend/`:

1.  **Instalar Dependencias:**
    Ejecuta el siguiente comando para descargar las librerías necesarias (`react`, `mui`, `axios`, etc.):
    ```bash
    npm install
    ```

## 4. Configuración

### Conexión con el Backend

El frontend está configurado por defecto para comunicarse con el backend en el puerto `8000`.

* **Archivo de configuración:** `src/api/axiosClient.js`
* **URL Base:** `http://localhost:8000/api`

Si necesitas cambiar la dirección del servidor, edita la propiedad `baseURL` en dicho archivo.

## 5. Ejecución

### Modo Desarrollo (Recomendado)

Para iniciar la aplicación en modo local con recarga rápida (HMR):

```bash
npm run dev
```
La aplicación estará disponible generalmente en: `http://localhost:5173/`

Compilación para Producción
Para generar los archivos estáticos optimizados para despliegue:

```bash
npm run build
```
Esto generará una carpeta dist/ con los archivos listos para ser servidos.

## 6. Tecnologías Utilizadas
**React (v18):** Biblioteca principal para la interfaz de usuario.

**Vite:** Build tool y entorno de desarrollo de última generación.

**Material UI (MUI v5):** Biblioteca de componentes de diseño (Google Material Design).

**Axios:** Cliente HTTP para realizar peticiones al Backend.

**React Router Dom:** Manejo de rutas y navegación SPA.

**Context API:** Gestión del estado global para el Tema (Oscuro/Claro).

## 7. Estructura del Proyecto
El código fuente se encuentra organizado en la carpeta src/ siguiendo una arquitectura modular:

```bash
frontend/src/
├── api/
│   └── axiosClient.js     # Configuración centralizada de Axios (URL Base).
├── components/            # Componentes reutilizables.
│   └── common/            # Navbar, Layouts generales.
├── context/
│   └── ThemeContext.jsx   # Estado global para cambio de tema (Dark/Light).
├── pages/                 # Vistas principales de la aplicación.
│   ├── RutinasPage.jsx    # Listado principal y búsqueda.
│   ├── RutinaDetail.jsx   # Vista detallada de una rutina (Lectura).
│   └── RutinaForm.jsx     # Formulario unificado para Crear y Editar.
├── App.jsx                # Definición de Rutas y Navegación.
└── main.jsx               # Punto de entrada de la aplicación.

```