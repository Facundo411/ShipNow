# ShipNow

API Backend para la gestión de productos y usuarios, desarrollada con **Node.js, Express, MongoDB y Mongoose**.

## Tecnologías

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- Nodemon
- ES Modules (ESM)

## Estructura

```text
src/
├── config/
├── constants/
├── controllers/
├── models/
├── repositories/
├── routes/
├── services/
├── app.js
└── server.js
```

El proyecto utiliza la arquitectura:

**Controller → Service → Repository → Model → MongoDB**

- **Controller:** recibe las peticiones y devuelve las respuestas.
- **Service:** contiene la lógica de negocio.
- **Repository:** centraliza las operaciones con MongoDB.
- **Model:** define los schemas de Mongoose.
- **Routes:** define los endpoints de la API.

## Configuración

Crear un archivo `.env` en la raíz:

```env
PORT=8080
MONGODB_URI=TU_URI_DE_MONGODB
NODE_ENV=development
```

Las variables son validadas al iniciar la aplicación. Si falta una variable obligatoria, el servidor no inicia.

> El archivo `.env` no debe subirse al repositorio.

## Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

### Producción

```bash
npm start
```

## Endpoints

### Products

```text
GET    /api/products
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
```

### Users

```text
GET  /api/users
GET  /api/users/:id
POST /api/users
```

Los productos utilizan los estados `AVAILABLE` y `OUT_OF_STOCK`, mientras que los usuarios utilizan los roles `ADMIN` y `USER`, definidos mediante constantes.

## Funcionalidades implementadas

- Conexión con MongoDB mediante Mongoose.
- CRUD de productos.
- Gestión de usuarios.
- Arquitectura Controller-Service-Repository.
- Validación de variables de entorno.
- Uso de constantes para estados y roles.
- Configuración mediante `.env`.