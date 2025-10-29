import express from "express";
import authorCtrl from "../controllers/authorController.js";

const router =express.Router();

router.get('/', authorCtrl.getAuthor);

router.get('/:id', authorCtrl.getAuthorById);

router.post('/', authorCtrl.createAuthor);

router.delete('/:id', authorCtrl.deleteAuthor);

router.put('/:id', authorCtrl.updateAuthor);


export default router;
