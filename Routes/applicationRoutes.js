import express from 'express';
import multer from 'multer';
import path from 'path';
import { submitApplication } from '../Controllers/applicationController.js';

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (file.fieldname === 'photo') {
            cb(null, 'uploads/photos/');
        } else if (file.fieldname === 'resume') {
            cb(null, 'uploads/resumes/');
        }
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    },
});

const upload = multer({ storage: storage });

router.post(
    '/apply',
    upload.fields([
        { name: 'photo', maxCount: 1 },
        { name: 'resume', maxCount: 1 }
    ]),
    submitApplication
);

export default router;