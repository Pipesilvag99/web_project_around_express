import { Router } from "express";
import {
  createUser,
  getCurrentUser,
  getUserById,
  getUsers,
  updateAvatar,
  updateProfile,
} from "../controllers/users.js";

const usersRouter = Router();

usersRouter.get("/", getUsers);
// /me va antes de /:id: si no, Express trataría "me" como si fuera un _id
usersRouter.get("/me", getCurrentUser);
usersRouter.patch("/me", updateProfile);
usersRouter.patch("/me/avatar", updateAvatar);
usersRouter.get("/:id", getUserById);
usersRouter.post("/", createUser);

export default usersRouter;
