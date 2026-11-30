import express from "express"
import "dotenv/config";
import helmet from "helmet";
import routerService from "./routes/routes-service.js"
import routerProduct from "./routes/routes-product.js"

const app = express();
app.use(helmet());

const PORT = process.env.PORT || 3000;

app.use(express.urlencoded())
app.use(express.json());
app.use("/", routerService);
app.use("/", routerProduct);

app.listen(PORT, () => {
    console.log(`server running on port: ${PORT}`);
});