import type { Request, Response } from "express";
import type { Types } from "mongoose";
import Card from "../models/card.js";

const cardNotFoundMessage = "No se encontró ninguna tarjeta con ese id";

function createCardNotFoundError() {
  return Object.assign(new Error(cardNotFoundMessage), { statusCode: 404 });
}

// Devuelve la tarjeta como objeto plano con el campo isLiked calculado
// a partir del array likes y del usuario actual
function addIsLiked(
  card: { toObject: () => object; likes: Types.ObjectId[] },
  userId?: string,
) {
  return {
    ...card.toObject(),
    isLiked: card.likes.some((likeId) => likeId.toString() === userId),
  };
}

export const getCards = async (req: Request, res: Response) => {
  const cards = await Card.find({});
  const userId = req.user?._id;

  res.send(cards.map((card) => addIsLiked(card, userId)));
};

export const createCard = async (req: Request, res: Response) => {
  const { name, link } = req.body;
  const userId = req.user?._id;

  const card = await Card.create({ name, link, owner: userId });

  res.status(201).send(addIsLiked(card, userId));
};

export const deleteCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndDelete(req.params.id);

  if (!card) {
    throw createCardNotFoundError();
  }

  res.send(addIsLiked(card, req.user?._id));
};

export const likeCard = async (req: Request, res: Response) => {
  const userId = req.user?._id;
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { likes: userId } }, // agrega el _id solo si aún no está en el array
    { new: true },
  );

  if (!card) {
    throw createCardNotFoundError();
  }

  res.send(addIsLiked(card, userId));
};

export const dislikeCard = async (req: Request, res: Response) => {
  const userId = req.user?._id;
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $pull: { likes: userId } }, // elimina el _id del array
    { new: true },
  );

  if (!card) {
    throw createCardNotFoundError();
  }

  res.send(addIsLiked(card, userId));
};
