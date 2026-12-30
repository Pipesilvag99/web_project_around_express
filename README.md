# Alrededor de los EE. UU. — API (back end)

## Descripción

Servidor back end para el proyecto **"Alrededor de los EE. UU."**, desarrollado durante el bootcamp de TripleTen (Sprints 13 y 14).

Es una API REST que permite consultar y crear usuarios, actualizar el perfil y el avatar, y crear, eliminar y dar o quitar like a tarjetas. Los datos se guardan en una base de datos **MongoDB** a través de **Mongoose**, con esquemas que validan cada campo antes de guardarlo.

## Funcionalidad

### Usuarios

| Método | Ruta | Respuesta |
| ------ | ---- | --------- |
| GET | `/users` | Lista de todos los usuarios |
| GET | `/users/me` | Datos del usuario actual |
| GET | `/users/:id` | Usuario con ese `_id` |
| POST | `/users` | Crea un usuario (`name`, `about`, `avatar`) |
| PATCH | `/users/me` | Actualiza el perfil (`name`, `about`) |
| PATCH | `/users/me/avatar` | Actualiza el avatar (`avatar`) |

### Tarjetas

| Método | Ruta | Respuesta |
| ------ | ---- | --------- |
| GET | `/cards` | Lista de todas las tarjetas |
| POST | `/cards` | Crea una tarjeta (`name`, `link`) |
| DELETE | `/cards/:id` | Elimina la tarjeta con ese `_id` |
| PUT | `/cards/:id/likes` | Da like a la tarjeta |
| DELETE | `/cards/:id/likes` | Quita el like a la tarjeta |

Todas las rutas que devuelven tarjetas incluyen el campo booleano `isLiked`, calculado a partir del array `likes` y del usuario actual.

### Validación de datos

- `name` y `about`: texto de 2 a 30 caracteres, obligatorios.
- `avatar` y `link`: enlaces validados con una expresión regular (http o https, `www.` opcional, dominio y ruta opcional).
- `owner`: referencia (`ObjectId`) al usuario que creó la tarjeta.
- `likes`: array de `ObjectId` de usuarios, vacío por defecto. `$addToSet` evita likes repetidos y `$pull` los elimina.

### Manejo de errores

Un middleware centralizado (`src/middleware/error-handler.ts`) atrapa todos los errores y responde solo con el campo `message`:

| Código | Caso |
| ------ | ---- |
| 400 | Datos inválidos al crear o actualizar, o un `_id` con formato inválido |
| 404 | El usuario o la tarjeta no existen, o la ruta no existe |
| 500 | Error inesperado: `"Ha ocurrido un error en el servidor"` |

## Tecnologías y técnicas

- **Node.js** y **Express 5** (los errores de los controladores `async` llegan solos al manejador de errores)
- **MongoDB** y **Mongoose** (esquemas, modelos, validadores personalizados y referencias con `ref`)
- **TypeScript** compilado con `tsc`, con extensión del tipo `Request` para `req.user`
- **ES Modules** (`import` / `export`)
- **tsx** para el hot reload en desarrollo
- **ESLint** (typescript-eslint) y **Prettier** para la calidad del código
- **EditorConfig** para mantener un estilo consistente
- Estructura modular: `models/`, `controllers/`, `routes/` y `middleware/`

## Estructura

```
web_project_around_express/
├── src/
│   ├── controllers/
│   │   ├── cards.ts
│   │   └── users.ts
│   ├── middleware/
│   │   └── error-handler.ts
│   ├── models/
│   │   ├── card.ts
│   │   └── user.ts
│   ├── routes/
│   │   ├── cards.ts
│   │   ├── index.ts
│   │   └── users.ts
│   ├── types/
│   │   └── express/
│   │       └── index.d.ts
│   └── app.ts
├── .editorconfig
├── .gitignore
├── eslint.config.js
├── package.json
└── tsconfig.json
```

## Cómo ejecutarlo

Necesitas tener MongoDB ejecutándose en `mongodb://127.0.0.1:27017`.

```bash
npm install
npm run dev     # desarrollo con hot reload en http://localhost:3000
npm run build   # compila TypeScript a la carpeta dist/
npm run start   # ejecuta la versión compilada
npm run lint    # revisa el código con ESLint
```

## Capturas

### GET /users
![GET /users](images/users.png)

### GET /users/:id
![GET /users/:id](images/user_by_id.png)

### Error 404
![Error 404](images/not_found.png)
