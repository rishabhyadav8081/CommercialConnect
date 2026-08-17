import "./config/env.js";
import app from "./app.js";
import { ensureDefaultAdmin } from "./config/bootstrap.js";
import { connectDatabase } from "./config/database.js";

await connectDatabase();
await ensureDefaultAdmin();

const port = Number(process.env.PORT || 4000);
const server = app.listen(port, () => {
  console.log(`Commercial Connect API running on http://localhost:${port}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE")
    console.error(
      `Port ${port} is already in use. Change PORT in backend/.env.`,
    );
  else console.error(error);
  process.exit(1);
});
