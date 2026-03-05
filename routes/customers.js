import express from "express";
import prisma from "../prisma/client.js";
const router = express.Router();

// Crear cliente
router.post("/", async (req, res) => {
  const { fullName, email } = req.body;
  const customer = await prisma.customer.create({ data: { fullName, email } });
  res.json(customer);
});

// Listar clientes
router.get("/", async (req, res) => {
  const customers = await prisma.customer.findMany();
  res.json(customers);
});

export default router;