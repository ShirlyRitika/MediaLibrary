// import express from "express";
// import cors from "cors";
// import entryRouter from "./routes/entries";

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/api/entries", entryRouter);

// const PORT = process.env.PORT || 4000;

// app.listen(PORT, () => {
//   console.log(`✅ Backend running at: http://localhost:${PORT}/api/entries`);
// });
import express from "express";
import prisma from "./prismaClient";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// GET all media
app.get("/api/media", async (req, res) => {
  const items = await prisma.media.findMany();
  res.json(items);
});
app.post("/api/media", async (req, res) => {
  const item = await prisma.media.create({ data: req.body });
  res.json(item);
});
app.get("/api/media/:id", async (req, res) => {
  const item = await prisma.media.findUnique({
    where: { id: Number(req.params.id) },
  });
  res.json(item);
});

app.put("/api/media/:id", async (req, res) => {
  const item = await prisma.media.update({
    where: { id: Number(req.params.id) },
    data: req.body,
  });
  res.json(item);
});
app.delete("/api/media/:id", async (req, res) => {
  await prisma.media.delete({ where: { id: Number(req.params.id) } });
  res.sendStatus(200);
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
