import bcrypt from "bcryptjs";
import httpStatus from "http-status";
import { SignOptions } from "jsonwebtoken";
import config from "../../config";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/AppError";
import { jwtUtils } from "../../utils/jwt";
import { LoginUserPayload, RegisterUserPayload } from "./auth.interface";

const registerUserDB = async (payload: RegisterUserPayload) => {
  const normalizedEmail = payload.email.toLowerCase().trim();
  const isUserExist = await prisma.user.findUnique({
    where: {
      email: normalizedEmail,
    },
  });

  if (isUserExist) {
    throw new AppError(httpStatus.CONFLICT, "User already exists with this email");
  }

  const hashedPassword = await bcrypt.hash(
    payload.password,
    Number(config.bcrypt_salt_rounds),
  );

  const user = await prisma.user.create({
    data: {
      name: payload.name,
      email: normalizedEmail,
      password: hashedPassword,
      role: payload.role || "USER",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
};

const loginUserDB = async (payload: LoginUserPayload) => {
  const email = payload.email.toLowerCase().trim();
  const { password } = payload;

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Invalid email or password");
  }

  if (user.status === "BANNED") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Your account has been banned. Please contact support.",
    );
  }

  const isPasswordMatched = await bcrypt.compare(password, user.password);
  if (!isPasswordMatched) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Invalid email or password");
  }

  const jwtPayload = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };

  const accessToken = jwtUtils.createToken(
    jwtPayload,
    config.jwt.access_secret,
    config.jwt.access_expires_in as SignOptions["expiresIn"],
  );

  const refreshToken = jwtUtils.createToken(
    jwtPayload,
    config.jwt.refresh_secret,
    config.jwt.refresh_expires_in as SignOptions["expiresIn"],
  );

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const getMeDB = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }

  return user;
};

const refreshTokenDB = async (refreshToken: string) => {
  if (!refreshToken) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Refresh token is missing");
  }

  const verifiedRefreshToken = jwtUtils.verifyToken(
    refreshToken,
    config.jwt.refresh_secret,
  );

  if (!verifiedRefreshToken.success) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      `Invalid or expired refresh token: ${verifiedRefreshToken.error}`,
    );
  }

  const { id } = verifiedRefreshToken.data;

  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }

  if (user.status === "BANNED") {
    throw new AppError(httpStatus.FORBIDDEN, "Your account has been banned");
  }

  const jwtPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwtUtils.createToken(
    jwtPayload,
    config.jwt.access_secret,
    config.jwt.access_expires_in as SignOptions["expiresIn"],
  );

  return {
    accessToken,
  };
};

export const userService = {
  registerUserDB,
  loginUserDB,
  getMeDB,
  refreshTokenDB,
};
