import { prisma } from '../config/prisma.js';

export type CreatePatientInput = {
  name: string;
  contactNo: string;
};

export type UpdatePatientInput = Partial<CreatePatientInput>;

export const patientService = {
  list() {
    return prisma.patient.findMany({ orderBy: { id: 'asc' } });
  },

  getById(id: number) {
    return prisma.patient.findUnique({ where: { id } });
  },

  create(data: CreatePatientInput) {
    return prisma.patient.create({ data });
  },

  update(id: number, data: UpdatePatientInput) {
    return prisma.patient.update({ where: { id }, data });
  },

  remove(id: number) {
    return prisma.patient.delete({ where: { id } });
  },
};
