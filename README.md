# CRUD de Productos

## Nombre del proyecto

**CRUD de Productos**

## Descripción

Aplicación web tipo CRUD desarrollada con **React** y **Node.js**.

El sistema permite gestionar productos mediante una interfaz web conectada a una API REST.  
Cada producto cuenta con los siguientes campos:

- Nombre
- Descripción
- Categoría
- Precio
- Stock
- Proveedor

La aplicación permite registrar, consultar, editar y eliminar productos.  
Los datos se guardan en un archivo JSON dentro del backend, por lo que no es necesario instalar una base de datos adicional.

## Tecnologías utilizadas

### Frontend

- React
- Vite
- JavaScript
- CSS
- Fetch API

### Backend

- Node.js
- Express
- CORS
- File System de Node.js
- JSON como almacenamiento local

## Funcionalidades

- Registrar nuevos productos.
- Consultar la lista de productos registrados.
- Editar productos existentes.
- Eliminar productos.
- Validar campos obligatorios.
- Mostrar el valor total del inventario por producto.
- Guardar la información en un archivo JSON.
- Interfaz organizada y adaptable a diferentes tamaños de pantalla.

## Estructura del proyecto

```bash
crud-productos-react-node/
│
├── backend/
│   ├── data/
│   │   └── productos.json
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── styles.css
│       └── services/
│           └── productService.js
│
├── screenshots/
│   └── .gitkeep
│
├── .gitignore
├── package.json
└── README.md
```

## Instrucciones para ejecutar el proyecto

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd crud-productos-react-node
```

### 2. Instalar dependencias

Desde la carpeta principal del proyecto, ejecutar:

```bash
npm install
npm run install:all
```

El primer comando instala las dependencias generales del proyecto.  
El segundo comando instala las dependencias del backend y del frontend.

### 3. Ejecutar el proyecto

Desde la carpeta principal del proyecto, ejecutar:

```bash
npm run dev
```

Esto iniciará ambos proyectos:

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`

### 4. Abrir la aplicación

Abrir en el navegador:

```bash
http://localhost:5173
```

## Endpoints principales del backend

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/productos` | Consulta todos los productos |
| GET | `/api/productos/:id` | Consulta un producto por ID |
| POST | `/api/productos` | Registra un nuevo producto |
| PUT | `/api/productos/:id` | Edita un producto existente |
| DELETE | `/api/productos/:id` | Elimina un producto |

## Evidencias o capturas de pantalla

Agregar aquí las capturas del sistema funcionando.

Ejemplo:

```md
### Pantalla principal

![Pantalla principal](screenshots/pantalla-principal.png)

### Registro de producto

![Registro de producto](screenshots/registro-producto.png)

### Edición de producto

![Edición de producto](screenshots/edicion-producto.png)
```

## Indicación de uso de IA

Sí se utilizó inteligencia artificial como apoyo para el desarrollo del proyecto.

La IA fue utilizada para:

- Proponer la estructura del proyecto.
- Generar el código base del frontend con React.
- Generar el backend con Node.js y Express.
- Crear las rutas CRUD de la API.
- Diseñar la interfaz de usuario.
- Redactar el archivo README.md.
- Organizar las instrucciones de instalación y ejecución.

## Explicación general del funcionamiento

La aplicación está dividida en dos partes principales: frontend y backend.

### Frontend

El frontend fue desarrollado con React.  
Desde la interfaz se puede registrar un producto mediante un formulario, consultar los productos registrados en una tabla, editar un producto existente o eliminarlo.

React se comunica con el backend usando peticiones HTTP mediante `fetch`.

### Backend

El backend fue desarrollado con Node.js y Express.  
Expone una API REST con rutas para crear, consultar, actualizar y eliminar productos.

Los datos se almacenan en el archivo:

```bash
backend/data/productos.json
```

Cada vez que se crea, edita o elimina un producto, el backend actualiza ese archivo.

## Cómo subir el proyecto a GitHub

### 1. Inicializar Git

```bash
git init
```

### 2. Agregar archivos

```bash
git add .
```

### 3. Crear commit

```bash
git commit -m "feat: agregar crud de productos con react y node"
```

### 4. Crear repositorio en GitHub

Crear un repositorio nuevo en GitHub, por ejemplo:

```bash
crud-productos-react-node
```

### 5. Conectar el repositorio local con GitHub

```bash
git remote add origin URL_DEL_REPOSITORIO
```

### 6. Subir el proyecto

```bash
git branch -M main
git push -u origin main
```

## Autor

Proyecto desarrollado como práctica académica de aplicación web tipo CRUD.
