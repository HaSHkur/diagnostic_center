import { type Request, type Response } from 'express';
import { patientService } from '../services/patient.service.js';

function parseId(rawId: unknown): number | null {
  if (typeof rawId !== 'string') {
    return null;
  }

  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function getPatients(_req: Request, res: Response) {
  const patients = await patientService.list();
  res.json(patients);
}

export async function getPatientById(req: Request, res: Response) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid patient id' });
  }

  const patient = await patientService.getById(id);
  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  res.json(patient);
}

export async function createPatient(req: Request, res: Response) {
  const { name, contactNo } = req.body as { name?: string; contactNo?: string };

  if (!name || !contactNo) {
    return res.status(400).json({ error: 'name and contactNo are required' });
  }

  const patient = await patientService.create({ name, contactNo });
  res.status(201).json(patient);
}

export async function updatePatient(req: Request, res: Response) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid patient id' });
  }

  const { name, contactNo } = req.body as { name?: string; contactNo?: string };
  if (!name && !contactNo) {
    return res.status(400).json({ error: 'At least one of name/contactNo is required' });
  }

  const data: { name?: string; contactNo?: string } = {};
  if (name) data.name = name;
  if (contactNo) data.contactNo = contactNo;

  try {
    const patient = await patientService.update(id, data);
    res.json(patient);
  } catch {
    res.status(404).json({ error: 'Patient not found' });
  }
}

export async function deletePatient(req: Request, res: Response) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid patient id' });
  }

  try {
    await patientService.remove(id);
    res.status(204).send();
  } catch {
    res.status(404).json({ error: 'Patient not found' });
  }
}
