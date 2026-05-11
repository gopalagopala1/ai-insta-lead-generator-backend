import cors from "cors";
import express from "express";
import { env } from "./config/env";
import {
  errorMiddleware,
  notFoundMiddleware
} from "./middleware/error.middleware";
import routes from "./routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

app.listen(env.port, () => {
  console.log(`Server running on port ${env.port}`);
});
