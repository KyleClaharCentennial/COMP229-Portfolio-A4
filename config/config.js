import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load .env from the project root (one folder up from /config), whatever folder the server starts from
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", ".env") });

const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "dev_only_secret",
  mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio",
};
export default config;
