import { env, isProd } from "./config/env";
import { createApp } from "./app";
import { connectDb } from "./database/connection";

// In development some tools set PORT for the website, so the API has its own variable.
const port = isProd ? env.PORT : env.API_PORT;
createApp().listen(port, () => console.log(`API ready on http://localhost:${port}/api/v1/health`));
connectDb()
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("Database not reachable. Check MONGODB_URI.", err.message));
