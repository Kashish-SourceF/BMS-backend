import ModelFactory from '../factories/modelFactory.js';
import * as ModelAdapter from '../adapters/modelAdapter.js';
import modelObserver from '../observers/modelObserver.js';


const Book = ModelFactory.getModel('book');
const Author = ModelFactory.getModel('author');
const Category = ModelFactory.getModel('category');

const bookCtrl = {
    //GET 
    getAllBooks: async (req, res, next) => {
        try {
 
            
            const books = await Book.findAll({
                attributes: {
                    include: ['author_id', 'category_id']
                },
                include: [
                        {
                            model: Author,
                            attributes: ['author', 'id']
                        },
                        {
                            model: Category,
                            attributes: ['genre', 'id']
                        }]
            });
            // Use Adapter Pattern to shape the data before sending response
            const adaptedBooks = books.map(ModelAdapter.toFrontendBook);
            
            res.status(200).json(adaptedBooks);
        } catch (err) {
            next(err);
        }
    },

//GET by ID
getBookById: async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id, {
      attributes: {
        exclude: ['author_id', 'category_id'],
      },
      include: [
        {
          model: Author,
          attributes: ['author', 'id'],
        },
        {
          model: Category,
          attributes: ['genre', 'id'],
        },
      ],
    });

    if (!book) return res.status(404).json({ message: 'book not found!' });

    // Adapt single book response
    const adaptedBook = ModelAdapter.toFrontendBook(book);
    res.status(200).json(adaptedBook);
  } catch (err) {
    next(err);
  }
},


    //POST
    createBook: async (req, res, next) => {
        try {
            // Ensure the book exists first so we can return a clear message
            const bookInstance = await Book.findByPk(req.params.id);
            if (!bookInstance) return res.status(404).json({ message: 'book not found' });

            await Book.destroy({ where: { id: req.params.id } });
            return res.status(200).json({ message: 'book deleted' });

            const foundCategory = await Category.findOne({ where: { genre } });
            if (!foundCategory) {
                return res.status(400).json({ error: `Genre '${genre}' not found in DB.` });
            }

            const newBook = await Book.create({
                title,
                author_id: foundAuthor.id,
                isbn,
                publication_date: publicationDate,
                category_id: foundCategory.id,
                price
            });

                 // 🔔 Notify all observers (Observer Pattern)
            modelObserver.notify({
                model: 'Book',
                action: 'created',
                details: newBook.dataValues,
            });

        // Adapter response
            res.status(201).json(newBook)
        } catch (err) {
            console.error('Book creation error:', err);
            next(err);
        }
    }

    ,

    //DELETE
    deleteBook: async (req, res, next) => {
        try {
            const book = await Book.destroy({
                where: {
                    id: req.params.id
                }
            }
            );
            if (!book) return res.status(404).json({ message: 'book not found' });
             // 🔔 Notify observers
            modelObserver.notify({
                model: 'Book',
                action: 'deleted',
                 details: { id: req.params.id },
            });

            res.status(200).json({ message: 'book deleted' });
        } catch (err) {
            next(err);
        }
    },


    //PUT
    updateBook: async (req, res, next) => {
        try {
            const [updatedCount] = await Book.update(req.body, {
                where: { id: req.params.id }
            });

            console.log(updatedCount);
            

            if (updatedCount === 0) {
                return res.status(404).json({ message: 'book is not updated' });
            }
             console.log(updatedCount);

            const updatedBook = await Book.findByPk(req.params.id);
            console.log(updatedBook);

               // 🔔 Notify observers
            modelObserver.notify({
                model: 'Book',
                action: 'updated',
                details: { id, ...req.body },
            });
            
        // Adapter response
            res.status(200).json(ModelAdapter.toFrontendBook(updatedBook));
        } catch (err) {
            next(err);
        }
    }

}

export default bookCtrl;