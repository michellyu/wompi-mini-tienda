import express from "express";
import prisma from "../prisma/client.js";
const router = express.Router();

// Crear entrega
router.post("/", async (req, res) => {
  const { address, city } = req.body;
  const delivery = await prisma.delivery.create({ data: { address, city } });
  res.json(delivery);
});

// Listar entregas
router.get("/", async (req, res) => {
  const deliveries = await prisma.delivery.findMany();
  res.json(deliveries);
});

export default router;