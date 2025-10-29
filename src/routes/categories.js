import express from "express";
import categoryCtrl from "../controllers/categoryController.js";

const router =express.Router();

router.get('/', categoryCtrl.getCategory);

router.get('/:id', categoryCtrl.getCategoryById);

router.post('/', categoryCtrl.createCategory);

router.delete('/:id', categoryCtrl.deleteCategory);

router.put('/:id', categoryCtrl.updateCategory);


export default router;
