import app from "./app";
import config from "./config";
import { prisma } from "./lib/prisma";

const port = config.port;

async function main() {
  try {
    await prisma.$connect();
    console.log("Connected to the PostgreSQL database successfully via Prisma");

    const server = app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port} [${config.env}]`);
      console.log(`🔗 Local URL: http://localhost:${port}`);
    });

    const exitHandler = () => {
      if (server) {
        server.close(async () => {
          console.log("Server closed");
          await prisma.$disconnect();
          process.exit(1);
        });
      } else {
        process.exit(1);
      }
    };

    const unexpectedErrorHandler = (error: unknown) => {
      console.error("Unexpected error:", error);
      exitHandler();
    };

    process.on("uncaughtException", unexpectedErrorHandler);
    process.on("unhandledRejection", unexpectedErrorHandler);

    process.on("SIGTERM", async () => {
      console.log("SIGTERM received, shutting down gracefully");
      await prisma.$disconnect();
      process.exit(0);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

main();
