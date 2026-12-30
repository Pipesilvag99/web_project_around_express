import express from "express";
import mongoose from "mongoose";
import router from "./routes/index.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";

const PORT = 3000;
const DATABASE_URL = "mongodb://127.0.0.1:27017/aroundb";

const app = express();

app.use(express.json());

// Autorización temporal: agrega un usuario fijo a cada petición.
// Pega aquí el _id del usuario de prueba que creaste con Postman.
app.use((req, res, next) => {
  req.user = {
    _id: "6b3456a44214e978fb693901",
  };

  next();
});

app.use(router);

// Cualquier ruta que no exista responde 404
app.use(notFoundHandler);

// El manejador de errores va al final, después de todas las rutas
app.use(errorHandler);

mongoose
  .connect(DATABASE_URL)
  .then(() => {
    console.warn("Conectado a MongoDB");
  })
  .catch((error) => {
    console.error("No se pudo conectar a MongoDB", error);
  });

app.listen(PORT, () => {
  console.warn(`Servidor ejecutándose en http://localhost:${PORT}`);
});
