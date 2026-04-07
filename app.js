import express from "express";
import cookieParser from "cookie-parser";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

import "./config/envConnect.js";
import { connectMongoDB } from "./config/mongoDB.js";
import { connectMySQL } from "./config/mySqlDB.js";

import AuthRouter from "./routes/auth.js";
import ProductRouter from "./routes/product.js";
import CartRouter from "./routes/cart.js";
import { protectedRoute } from "./middlewares/protectedRoute.js";
import refreshRouter from "./routes/refresh.js";
import logRouter from "./routes/log.js";

const app = express();
app.use(cookieParser());

app.use(express.json());

connectMongoDB();
connectMySQL();

app.use("/api", AuthRouter);
app.use("/api", refreshRouter);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(protectedRoute);

app.use("/api", ProductRouter);
app.use("/api/cart", CartRouter);

app.use("/api", logRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port http://localhost:${process.env.PORT}`);
});
