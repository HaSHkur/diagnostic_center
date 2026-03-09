import { type Request, type Response, Router } from 'express';
import prisma from '../lib/prisma.js';

const router = Router();

// --- CREATE ---
router.post('/patients', async (req: Request, res: Response) => {
  try {
    const { name, phone } = req.body;
    // Prisma autogenerates the 'Patient' type for you
    const newPatient = await prisma.patient.create({
      data: { name, phone },
    });
    res.status(201).json(newPatient);
  } catch (error) {
    res.status(400).json({ error: "Could not create patient" });
  }
});

// --- READ (Single & List) ---
router.get('/patients/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const patient = await prisma.patient.findUnique({
    where: { id: Number(id) },
    include: { bills: true } // Fetches related bills automatically
  });
  
  if (!patient) return res.status(404).json({ error: "Not found" });
  res.json(patient);
});

// --- UPDATE ---
router.put('/patients/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    const updated = await prisma.patient.update({
      where: { id: Number(id) },
      data: { name }
    });
    res.json(updated);
  } catch (error) {
    res.status(404).json({ error: "Patient not found" });
  }
});

// --- DELETE ---
router.delete('/patients/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.patient.delete({
    where: { id: Number(id) }
  });
  res.status(204).send();
});

export default router;