// src/controllers/media.controller.ts
import { prisma } from "../db";
import { mediaSchema } from "../schema/media.schema";

export const createMedia = async (req:any, res:any) => {
  try {
    const valid = mediaSchema.parse(req.body);
    const result = await prisma.media.create({ data: valid });
    res.json(result);
  } catch (e) {
    res.status(400).json(e);
  }
};

export const getMedia = async (req:any, res:any) => {
  const { page = 1 } = req.query;
  const limit = 10;
  const skip = (Number(page) - 1) * limit;
  const rows = await prisma.media.findMany({
    skip,
    take: limit,
    orderBy: { id: "desc" },
  });
  res.json(rows);
};

export const updateMedia = async (req:any, res:any) => {
  const id = Number(req.params.id);
  const valid = mediaSchema.parse(req.body);
  const result = await prisma.media.update({ where: { id }, data: valid });
  res.json(result);
};

export const deleteMedia = async (req:any, res:any) => {
  const id = Number(req.params.id);
  await prisma.media.delete({ where: { id } });
  res.json({ message: "deleted" });
};
