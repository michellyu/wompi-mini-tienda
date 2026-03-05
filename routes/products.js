import express from "express";
import prisma from "../prisma/client.js";
const router = express.Router();

// Crear producto
router.post("/", async (req, res) => {
  const { name, price, stock } = req.body;
  const product = await prisma.product.create({ data: { name, price, stock } });
  res.json(product);
});

// Listar productos
router.get("/", async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
});

export default router;
import prisma from "../prismaClient.js";