import mongoose from "mongoose";
import { urlRegex } from "./user.js";

const cardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "El nombre de la tarjeta es obligatorio"],
    minlength: [2, "El nombre debe tener al menos 2 caracteres"],
    maxlength: [30, "El nombre debe tener como máximo 30 caracteres"],
  },
  link: {
    type: String,
    required: [true, "El enlace de la imagen es obligatorio"],
    validate: {
      validator: (value: string) => urlRegex.test(value),
      message: "El enlace de la imagen debe ser un enlace válido",
    },
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "El autor de la tarjeta es obligatorio"],
  },
  likes: {
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Card = mongoose.model("Card", cardSchema);

export default Card;
