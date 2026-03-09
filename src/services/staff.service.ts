import { prisma } from '../config/prisma.js';
import { Role } from '../generated/prisma/enums.js';

export type CreateStaffInput = {
  name: string;
  contactNo: string;
  role: Role;
};

export type UpdateStaffInput = Partial<CreateStaffInput>;

export const staffService = {
  list() {
    return prisma.staff.findMany({ orderBy: { id: 'asc' } });
  },

  getById(id: number) {
    return prisma.staff.findUnique({ where: { id } });
  },

  create(data: CreateStaffInput) {
    return prisma.staff.create({ data });
  },

  update(id: number, data: UpdateStaffInput) {
    return prisma.staff.update({ where: { id }, data });
  },

  remove(id: number) {
    return prisma.staff.delete({ where: { id } });
  },
};
