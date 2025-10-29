import express from 'express';
import bookCtrl from '../controllers/bookController.js'

const router = express.Router();

router.get('/', bookCtrl.getAllBooks);

router.get('/:id', bookCtrl.getBookById);

router.post('/', bookCtrl.createBook);

router.delete('/:id', bookCtrl.deleteBook);

router.put('/:id', bookCtrl.updateBook);


export default router;