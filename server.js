import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import productsRouter from "./routes/products.js";
import customersRouter from "./routes/customers.js";
import deliveriesRouter from "./routes/deliveries.js";
import transactionsRouter from "./routes/transactions.js";

dotenv.config();
const app = express();
app.use(express.json());

// 🔹 Permitir CORS desde frontend
app.use(cors({
  origin: "http://localhost:60699" // aquí pones el puerto donde está tu frontend
}));

// Rutas
app.use("/products", productsRouter);
app.use("/customers", customersRouter);
app.use("/deliveries", deliveriesRouter);
app.use("/transactions", transactionsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend corriendo en puerto ${PORT}`));