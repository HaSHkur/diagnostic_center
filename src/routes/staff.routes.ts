import { Router } from 'express';
import {
  createStaff,
  deleteStaff,
  getStaff,
  getStaffById,
  updateStaff,
} from '../controllers/staff.controller.js';

const staffRouter = Router();

staffRouter.get('/', getStaff);
staffRouter.get('/:id', getStaffById);
staffRouter.post('/', createStaff);
staffRouter.patch('/:id', updateStaff);
staffRouter.delete('/:id', deleteStaff);

export { staffRouter };
