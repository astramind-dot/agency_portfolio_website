import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 5000,
  database_url: process.env.DATABASE_URL,
  app_url: process.env.APP_URL || "http://localhost:5000",
  client_url: process.env.CLIENT_URL || "http://localhost:3000",
  bcrypt_salt_rounds: Number(process.env.BCRYPT_SALT_ROUNDS) || 10,
  jwt: {
    access_secret: process.env.JWT_ACCESS_SECRET || "default_jwt_access_secret_key",
    refresh_secret: process.env.JWT_REFRESH_SECRET || "default_jwt_refresh_secret_key",
    access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN || "1d",
    refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  },
};
