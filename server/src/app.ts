import Express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler.js";
import router from "./routes/index.js";

const app = Express();

app.use(Express.json());
app.use(cors({ origin: "http://localhost:5173" }));
app.use("/api/v1/", router);

app.use(errorHandler); // MUST BE AFTER ROUTERS

export default app