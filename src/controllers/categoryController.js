import ModelFactory from '../factories/modelFactory.js';
import * as ModelAdapter from '../adapters/modelAdapter.js';

const Category = ModelFactory.getModel('category');
const Book = ModelFactory.getModel('book');
const sequelize = ModelFactory.getSequelize(); // if you need sequelize transactions

const categoryCtrl = {
    //GET
    getCategory: async (req, res, next) => {
        try {
            const categories = await Category.findAll({
                include: {
                    model: Book,
                    attributes: {
                        exclude: ['author_id', 'category_id']
                    }
                }
            });

            // Adapt the response
            const adaptedCategories = categories.map(ModelAdapter.toFrontendCategory);
            res.status(200).json(adaptedCategories);
        } catch (err) {
            next(err);
        }
    },


    //GET by id
    getCategoryById: async (req, res, next) => {
        try {
            const category = await Category.findByPk(req.params.id);
            if (!category) return res.status(404).json({ message: 'category not found!' });
            
             // Adapt single category
            const adaptedCategory = ModelAdapter.toFrontendCategory(category);
            res.status(200).json(adaptedCategory);
        } catch (err) {
            next(err);
        }
    },

    //POST
    createCategory: async (req, res, next) => {
        try {
            const newCategory = await Category.create(req.body);
             res.status(201).json(ModelAdapter.toFrontendCategory(newCategory));
        } catch (err) {
            next(err);
        }
    },

    // DELETE
    deleteCategory: async (req, res, next) => {
    const t = await sequelize.transaction();  // Start transaction

    try {
        // Step 1: Check if category exists
        const category = await Category.findByPk(req.params.id, { transaction: t });
        if (!category) {
            await t.rollback();
            return res.status(404).json({ message: 'Category not found!' });
        }

        // Step 2: Delete all books under this category
        await Book.destroy({
            where: { category_id: req.params.id },
            transaction: t
        });

        // Step 3: Delete the category
        await Category.destroy({
            where: { id: req.params.id },
            transaction: t
        });

        // Step 4: Commit all if everything succeeds
        await t.commit();
        res.status(200).json({ message: 'Category and related books deleted successfully!' });

    } catch (err) {
        // Step 5: Rollback if anything fails
        await t.rollback();
        next(err);
    }
},



    //PUT
    updateCategory: async (req, res, next) => {
        try {
            const [updateCount] = await Category.update(req.body, {
                where: { id: req.params.id }
            });

            if (updateCount == 0) return res.status(404).json({ message: 'Category not found' });
            const updatedCategory = await Category.findByPk(req.params.id);
            res.status(200).json(ModelAdapter.toFrontendCategory(updatedCategory));
        } catch (err) {
            next(err);


        }
    }
}


export default categoryCtrl;