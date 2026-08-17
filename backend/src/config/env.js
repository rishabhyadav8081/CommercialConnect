import dotenv from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const backendRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

// Hostinger runs the process from different working directories depending on
// how the Node app is launched, so resolve environment files absolutely.
dotenv.config({ path: resolve(backendRoot, ".env"), quiet: true });
dotenv.config({ path: resolve(backendRoot, "src/.env"), quiet: true });
