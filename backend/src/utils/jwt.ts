import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

const createToken = (
  payload: Record<string, unknown>,
  secret: string,
  expiresIn?: SignOptions["expiresIn"],
): string => {
  return jwt.sign(payload, secret, { expiresIn } as SignOptions);
};

const verifyToken = (token: string, secret: string) => {
  try {
    const verifiedToken = jwt.verify(token, secret) as JwtPayload;
    return {
      success: true as const,
      data: verifiedToken,
    };
  } catch (error: any) {
    return {
      success: false as const,
      error: error.message as string,
    };
  }
};

export const jwtUtils = {
  createToken,
  verifyToken,
};
