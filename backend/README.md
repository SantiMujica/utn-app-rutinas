# Sistema de Gestión de Rutinas de Gimnasio - Backend API

**Trabajo Final para Programación 4 - UTN**

API RESTful desarrollada con Python, FastAPI y PostgreSQL para gestionar planes de entrenamiento de manera modular y escalable.

## 1. Descripción del Proyecto

Este backend implementa una API RESTful para la gestión completa del ciclo de vida (CRUD) de Rutinas de entrenamiento. La API soporta la creación de rutinas con ejercicios anidados por día de la semana y garantiza la integridad de los datos, incluyendo validaciones de unicidad y formato.

La arquitectura sigue el patrón Repositorio y está organizada en capas (Core, Models, Schemas, Repositories, API) para garantizar una clara **Separación de Responsabilidades**.

## 2. Requisitos Previos

Asegúrate de tener instalados los siguientes componentes en tu sistema:

* **Python:** Versión 3.10 o superior (se recomienda 3.12).
* **PostgreSQL:** Servidor de base de datos instalado y ejecutándose (puerto 5432 por defecto).
* **Gestor de Paquetes:** `pip`.

## 3. Instalación

Sigue estos pasos dentro de la carpeta `backend/`:

1.  **Crear y Activar el Entorno Virtual:**
    ```bash
    # Crea la carpeta 'venv' para aislar las dependencias
    python -m venv venv
    
    # Activa el entorno virtual (IMPORTANTE)
    # En Windows PowerShell:
    .\venv\Scripts\activate
    # En Linux/macOS:
    source venv/bin/activate
    ```

2.  **Instalar Dependencias:**
    ```bash
    pip install -r requirements.txt
    ```

## 4. Configuración de la Base de Datos

### String de Conexión (Obligatorio)

La API utiliza el archivo `.env` para cargar la URL de conexión a PostgreSQL.

1.  **Crear la Base de Datos:**
    Asegúrate de que exista una base de datos con el nombre `gimnasio_db` en tu servidor PostgreSQL.
    ```sql
    CREATE DATABASE gimnasio_db;
    ```

2.  **Configurar Variables de Entorno (`.env`):**
    Crea el archivo `.env` **en la raíz de la carpeta `backend/`** (al lado de `main.py`) y completa tus credenciales:

    ```ini
    # Formato: postgresql://usuario:password@host:puerto/nombre_db
    DATABASE_URL=postgresql://postgres:TU_PASSWORD@localhost:5432/gimnasio_db
    PROJECT_NAME="Sistema de Gestión de Rutinas"
    ```

### Instrucciones para ejecutar Migraciones

El sistema utiliza **SQLModel** que realiza la creación de tablas (equivalente a una migración inicial) automáticamente al iniciar la aplicación, gracias a la función `init_db()` definida en `app/core/database.py`.

## 5. Ejecución del Servidor

Estando en la carpeta `backend/` y con el entorno virtual activo, ejecuta:

```bash
# Inicia el servidor Uvicorn en modo de desarrollo (con recarga automática)
uvicorn main:app --reload
```

El servidor estará corriendo en el puerto por defecto: `http://127.0.0.1:8000`

## 6. Endpoints Disponibles
La documentación interactiva de la API (Swagger UI) es accesible en: URL: `http://localhost:8000/docs`
```bash
Método	Endpoint	Descripción
GET	/api/rutinas	Listar todas las rutinas con información resumida.
GET	/api/rutinas/{id}	Obtener el detalle completo de una rutina (incluyendo todos sus ejercicios).
GET	/api/rutinas/buscar?nombre={texto}	Buscar rutinas por nombre (búsqueda parcial, no case-sensitive).
POST /api/rutinas	Crear una nueva rutina (con lista de ejercicios anidada). Retorna 201 Created.
PUT /api/rutinas/{id}	Actualizar cabecera y reemplazar completamente la lista de ejercicios de la rutina.
DELETE /api/rutinas/{id}	Eliminar una rutina y sus ejercicios asociados (en cascada). Retorna 204 No Content.
```

## 7. Estructura del Proyecto
La aplicación está organizada bajo una estructura modular que separa claramente las responsabilidades:

```bash
backend/
├── main.py             # Punto de entrada y configuración de CORS.
└── app/
    ├── core/           # Configuración (DB, Settings).
    ├── models/         # Modelos de Datos (SQLModel Rutina, Ejercicio).
    ├── schemas/        # Esquemas de Datos (Pydantic DTOs para CRUD).
    ├── repositories/   # Lógica de acceso a datos y reglas de negocio.
    └── api/            # Routers y Dependencias (Interacción HTTP).

```