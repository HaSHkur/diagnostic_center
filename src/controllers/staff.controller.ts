import { type Request, type Response } from 'express';
import { Role } from '../generated/prisma/enums.js';
import { staffService } from '../services/staff.service.js';

function parseId(rawId: unknown): number | null {
  if (typeof rawId !== 'string') {
    return null;
  }

  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function isRole(value: string): value is Role {
  return Object.values(Role).includes(value as Role);
}

export async function getStaff(_req: Request, res: Response) {
  const staff = await staffService.list();
  res.json(staff);
}

export async function getStaffById(req: Request, res: Response) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid staff id' });
  }

  const staff = await staffService.getById(id);
  if (!staff) {
    return res.status(404).json({ error: 'Staff not found' });
  }

  res.json(staff);
}

export async function createStaff(req: Request, res: Response) {
  const { name, contactNo, role } = req.body as {
    name?: string;
    contactNo?: string;
    role?: string;
  };

  if (!name || !contactNo || !role) {
    return res.status(400).json({ error: 'name, contactNo and role are required' });
  }

  if (!isRole(role)) {
    return res.status(400).json({ error: 'Invalid role value' });
  }

  const staff = await staffService.create({ name, contactNo, role });
  res.status(201).json(staff);
}

export async function updateStaff(req: Request, res: Response) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid staff id' });
  }

  const { name, contactNo, role } = req.body as {
    name?: string;
    contactNo?: string;
    role?: string;
  };

  if (!name && !contactNo && !role) {
    return res.status(400).json({ error: 'At least one of name/contactNo/role is required' });
  }

  if (role && !isRole(role)) {
    return res.status(400).json({ error: 'Invalid role value' });
  }

  const data: { name?: string; contactNo?: string; role?: Role } = {};
  if (name) data.name = name;
  if (contactNo) data.contactNo = contactNo;
  if (role && isRole(role)) data.role = role;

  try {
    const staff = await staffService.update(id, data);
    res.json(staff);
  } catch {
    res.status(404).json({ error: 'Staff not found' });
  }
}

export async function deleteStaff(req: Request, res: Response) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid staff id' });
  }

  try {
    await staffService.remove(id);
    res.status(204).send();
  } catch {
    res.status(404).json({ error: 'Staff not found' });
  }
}
