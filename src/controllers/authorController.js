import ModelFactory from '../factories/modelFactory.js';
import * as ModelAdapter from '../adapters/modelAdapter.js';


const Author = ModelFactory.getModel('author');
const Book = ModelFactory.getModel('book');
const sequelize = ModelFactory.getSequelize(); // optional


const authorCtrl = {
    //GET
    getAuthor: async (req, res, next) => {
        try {
            const authors = await Author.findAll({
                include: {
                    model: Book,
                    
                    attributes: {
                        exclude: ['author_id', 'category_id']
                    }
                }
            });
            const adaptedAuthors = authors.map(ModelAdapter.toFrontendAuthor);
            res.status(200).json(adaptedAuthors);
        } catch (err) {
            next(err);
        }
    },


    //GET by id
    getAuthorById: async (req, res, next) => {
        try {
            const author = await Author.findByPk(req.params.id);
            if (!author) return res.status(404).json({ message: 'author not found!' });
            
            // Adapt single author
            const adaptedAuthor = ModelAdapter.toFrontendAuthor(author);
            res.status(200).json(adaptedAuthor);
        } catch (err) {
            next(err);
        }
    },

    //POST
    createAuthor: async (req, res, next) => {
    try {
        const newAuthor = await Author.create(req.body);
    res.status(201).json(ModelAdapter.toFrontendAuthor(newAuthor));

    } catch (err) {
        next(err);
    }
    },


    //DELETE
    deleteAuthor: async (req, res, next) => {
        const t = await sequelize.transaction();
      try {
      // Find the author first
      const author = await Author.findByPk(req.params.id, { transaction: t });
      if (!author) {
        await t.rollback();
        return res.status(404).json({ message: 'Author not found' });
      }

      // Delete all books belonging to this author
      await Book.destroy({
        where: { author_id: req.params.id },
        transaction: t,
      });

      // Delete the author
      await Author.destroy({
        where: { id: req.params.id },
        transaction: t,
      });

      await t.commit(); // commit if all succeed
      res.status(200).json({ message: 'Author and related books deleted successfully' });
    } catch (err) {
      await t.rollback(); //  rollback everything if error
      next(err);
    }
  },



    //PUT
    updateAuthor: async (req, res, next) => {
        try {
            const [updateCount] = await Author.update(req.body, {
                where: { id: req.params.id }
            });
            

            if (updateCount == 0) return res.status(404).json({ message: 'Author not found' });
            const updatedAuthor = await Author.findByPk(req.params.id);
            res.status(200).json(ModelAdapter.toFrontendAuthor(updatedAuthor));
        } catch (err) {
            next(err);


        }
    }
};

export default authorCtrl;