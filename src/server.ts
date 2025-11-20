import express from "express";
import { routes } from "./routes";
import { errorHandler } from "./middlewares/error-handling";

const app = express();
app.use(express.json());
app.use(routes);
app.use(errorHandler);

app.listen(3333, () => console.log("Servidor rodando na porta 3333"));
