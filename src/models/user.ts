import mongoose from "mongoose";

// Enlace válido:
// - empieza con http:// o https://
// - "www." es opcional
// - nombre del dominio con letras, números o guiones, y una zona DNS (.com, .co...)
// - ruta opcional después de "/" con letras, números y ._~:/?%#[]@!$&'()*+,;=
// - puede terminar en "#"
export const urlRegex =
  /^https?:\/\/(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}(\/[\w.~:/?%#[\]@!$&'()*+,;=-]*)?#?$/;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "El nombre es obligatorio"],
    minlength: [2, "El nombre debe tener al menos 2 caracteres"],
    maxlength: [30, "El nombre debe tener como máximo 30 caracteres"],
  },
  about: {
    type: String,
    required: [true, "La información del usuario es obligatoria"],
    minlength: [2, "La información debe tener al menos 2 caracteres"],
    maxlength: [30, "La información debe tener como máximo 30 caracteres"],
  },
  avatar: {
    type: String,
    required: [true, "El enlace del avatar es obligatorio"],
    validate: {
      validator: (value: string) => urlRegex.test(value),
      message: "El avatar debe ser un enlace válido",
    },
  },
});

const User = mongoose.model("User", userSchema);

export default User;
