import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET all
router.get("/", async (req, res) => {
  const entries = await prisma.media.findMany();
  res.json(entries);
});

export default router;
