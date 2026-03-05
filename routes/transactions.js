import express from "express";
import prisma from "../prismaClient.js"; // tu Prisma client

const router = express.Router();

// Crear transacción
router.post("/", async (req, res) => {
  try {
    const { productId, customerId, deliveryId, amount, status, wompiId, reference } = req.body;

    const transaction = await prisma.transaction.create({
      data: {
        productId,
        customerId,
        deliveryId,
        amount,
        status,
        wompiId,
        reference
      }
    });

    res.json(transaction);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creando transacción" });
  }
});

export default router;
// Listar todas las transacciones
router.get("/", async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error obteniendo transacciones" });
  }
});
import prisma from "../prismaClient.js";