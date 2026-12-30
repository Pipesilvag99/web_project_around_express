import type { Request, Response } from "express";
import User from "../models/user.js";

const userNotFoundMessage = "No se encontró ningún usuario con ese id";

// Opciones para actualizar: devolver el documento nuevo y aplicar las validaciones del esquema
const updateOptions = { new: true, runValidators: true };

function createUserNotFoundError() {
  return Object.assign(new Error(userNotFoundMessage), { statusCode: 404 });
}

export const getUsers = async (req: Request, res: Response) => {
  const users = await User.find({});
  res.send(users);
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw createUserNotFoundError();
  }

  res.send(user);
};

export const getCurrentUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.user?._id);

  if (!user) {
    throw createUserNotFoundError();
  }

  res.send(user);
};

export const createUser = async (req: Request, res: Response) => {
  const { name, about, avatar } = req.body;
  const user = await User.create({ name, about, avatar });
  res.status(201).send(user);
};

export const updateProfile = async (req: Request, res: Response) => {
  const { name, about } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { name, about },
    updateOptions,
  );

  if (!user) {
    throw createUserNotFoundError();
  }

  res.send(user);
};

export const updateAvatar = async (req: Request, res: Response) => {
  const { avatar } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { avatar },
    updateOptions,
  );

  if (!user) {
    throw createUserNotFoundError();
  }

  res.send(user);
};
