// src/app.ts
import express, { type Application, type Request, type Response } from 'express';
import dotenv from 'dotenv';
import { patientRouter } from './routes/patient.routes.js';
import { staffRouter } from './routes/staff.routes.js';

dotenv.config();

const app: Application = express();
app.use(express.json()); // Middleware to parse JSON bodies
app.use('/patients', patientRouter);
app.use('/staff', staffRouter);

const PORT = process.env.PORT || 3000;

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
