import { Router } from 'express';
import { apiEstatus, dbEstatus, mailerEstatus } from '../controllers/health';

const router = Router();

router.get('/service', apiEstatus);
router.get('/db', dbEstatus);
router.get('/mailer', mailerEstatus);

export default router;
