import { Router } from "express";
import { Role } from "@prisma/client";
import { auth } from "../../middlewares/auth";
import { validateRequest } from "../../middlewares/validateRequest";
import { userController } from "./auth.controller";
import { authValidation } from "./auth.validation";

const router = Router();

router.post(
  "/register",
  validateRequest(authValidation.registerValidationSchema),
  userController.registerUser,
);

router.post(
  "/login",
  validateRequest(authValidation.loginValidationSchema),
  userController.loginUser,
);

router.get(
  "/me",
  auth(Role.USER, Role.ADMIN, Role.SUPER_ADMIN),
  userController.getMe,
);

router.post(
  "/refresh-token",
  userController.refreshToken,
);

router.post(
  "/logout",
  userController.logoutUser,
);

export const userRouter = router;
export const authRoutes = router;
