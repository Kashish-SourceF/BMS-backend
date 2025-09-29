
-- CREATE DATABASE IF NOT EXISTS bms_db;
-- USE bms_db;

-- CREATE TABLE IF NOT EXISTS Author (
--     author_id INT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(100) NOT NULL
-- );


-- INSERT INTO Author (name) VALUES
-- ('J.K. Rowling'),
-- ('George R.R. Martin'),
-- ('J.R.R. Tolkien');

-- SHOW TABLES;
-- SELECT * FROM Author;

-- CREATE TABLE IF NOT EXISTS Category (
--     category_id INT AUTO_INCREMENT PRIMARY KEY,
--     category_name VARCHAR(50) NOT NULL UNIQUE
-- );


-- INSERT INTO Category (category_name) VALUES
-- ('Fantasy'),
-- ('Adventure'),
-- ('Science Fiction');

-- SELECT * FROM Category;


-- CREATE TABLE IF NOT EXISTS Book (
--     book_id INT AUTO_INCREMENT PRIMARY KEY,
--     title VARCHAR(150) NOT NULL,
--     author_id INT NOT NULL,
--     isbn VARCHAR(10) UNIQUE,
--     category_id INT, -- allow NULL so ON DELETE SET NULL works
--     price DECIMAL(8,2),

--     -- Foreign key to Author (delete book if author is deleted)
--     FOREIGN KEY (author_id) REFERENCES Author(author_id)
--         ON DELETE CASCADE
--         ON UPDATE CASCADE,

--     -- Foreign key to Category (set category_id to NULL if category is deleted)
--     FOREIGN KEY (category_id) REFERENCES Category(category_id)
--         ON DELETE SET NULL
--         ON UPDATE CASCADE,

--     -- Combined unique constraint: no duplicate book title for same author
--     UNIQUE(title, author_id)
-- );


-- INSERT INTO Book (title, author_id, isbn, category_id, price) VALUES
-- ('Harry Potter and the Sorcerer''s Stone', 1, 'HP001', 1, 499.99),
-- ('Harry Potter and the Chamber of Secrets', 1, 'HP002', 1, 549.99),
-- ('A Game of Thrones', 2, 'GOT001', 1, 599.99),
-- ('The Hobbit', 3, 'TH001', 2, 399.99);

-- SELECT * FROM Book;

-- ==========================
-- 5️⃣ Indexes for Foreign Keys (Optional but Recommended)
-- ==========================
-- CREATE INDEX idx_author_id ON Book(author_id);
-- CREATE INDEX idx_category_id ON Book(category_id);

-- ==========================
-- 6️⃣ Test Queries
-- ==========================
-- View all books with author and category names
-- SELECT b.book_id, b.title, a.name AS author, c.category_name AS category, b.price
-- FROM Book b
-- LEFT JOIN Author a ON b.author_id = a.author_id
-- LEFT JOIN Category c ON b.category_id = c.category_id;

-- Check table structures
-- DESCRIBE Author;
-- DESCRIBE Category;
-- DESCRIBE Book;

SHOW TABLES;