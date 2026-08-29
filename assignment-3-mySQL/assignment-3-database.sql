-- CREATING DATABASE --

DROP DATABASE IF EXISTS boardgames_books_cafe;

CREATE DATABASE boardgames_books_cafe;
USE boardgames_books_cafe;

-- CREATING TABLES --

CREATE TABLE customers (
	customer_id INT AUTO_INCREMENT PRIMARY KEY,
	first_name VARCHAR(250) NOT NULL,
	last_name VARCHAR (250) NOT NULL,
	email VARCHAR (250) NOT NULL UNIQUE,
	loyalty_points INT DEFAULT 0,
	CHECK (loyalty_points >= 0)
	);
	
CREATE TABLE products (
	product_id INT AUTO_INCREMENT PRIMARY KEY,
	name VARCHAR (250) NOT NULL,
	category VARCHAR (250) NOT NULL,
	price DECIMAL (10,2) NOT NULL,
	stock INT DEFAULT 0,
	CHECK (price >= 0),
	CHECK (stock >= 0)
	);
	
CREATE TABLE orders (
	order_id INT AUTO_INCREMENT PRIMARY KEY,
	customer_id INT NOT NULL,
	order_date DATE NOT NULL,
	total DECIMAL (10,2) NOT NULL,
	FOREIGN KEY (customer_id) REFERENCES customers (customer_id),
	CHECK (total >= 0)
	);
	
CREATE TABLE order_items (
	order_item_id INT AUTO_INCREMENT PRIMARY KEY,
	order_id INT NOT NULL,
	product_id INT NOT NULL,
	quantity INT NOT NULL,
	FOREIGN KEY (order_id) REFERENCES orders (order_id),
	FOREIGN KEY (product_id) REFERENCES products (product_id),
	CHECK (quantity > 0)
	);
	
CREATE TABLE gaming_sessions (
	gaming_session_id INT AUTO_INCREMENT PRIMARY KEY,
	game_name VARCHAR (350),
	session_date DATE NOT NULL,
	session_time TIME NOT NULL,
	num_of_players INT NOT NULL,
	price DECIMAL (10,2) NOT NULL, -- total price of gaming session
	CHECK (num_of_players > 0),
	CHECK (price >= 0)
	);

CREATE TABLE gaming_session_members (
	gaming_session_members_id INT AUTO_INCREMENT PRIMARY KEY,
	gaming_session_id INT NOT NULL,
	customer_id INT NOT NULL,
	FOREIGN KEY (gaming_session_id) REFERENCES gaming_sessions (gaming_session_id),
	FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
	UNIQUE (gaming_session_id, customer_id)
	);
	
CREATE TABLE books (
	book_id INT AUTO_INCREMENT PRIMARY KEY,
	product_id INT NOT NULL,
	author VARCHAR (300),
	ISBN VARCHAR (18),
	genre VARCHAR (30),
	FOREIGN KEY (product_id) REFERENCES products (product_id)
	);
	
CREATE TABLE boardgames (
	boardgame_id INT AUTO_INCREMENT PRIMARY KEY,
	product_id INT NOT NULL,
	min_players INT,
	max_players INT,
	age_rating INT,
	avg_playing_time INT,
	FOREIGN KEY (product_id) REFERENCES products (product_id),
	CHECK (min_players > 0),
	CHECK (max_players >= min_players),
	CHECK (age_rating > 0),
	CHECK (avg_playing_time > 0)
	);
	
-- INSERTING DATA --

INSERT INTO customers 

(first_name, last_name, email, loyalty_points)

VALUES

('Abeda', 'Abed', 'AbedaAb29@hotmail.com', 7),
('Baxter', 'McBaxterton', 'BaxterMcBaxterton@yahoo.com', 7),
('Chimaobi', 'Okoro', 'ChimaobiOkoro1111@gmail.com', 50),
('Destiny', 'Hope', 'Cyrus2008@icloud.com', 4),
('Emmanuel', 'Kant', 'EmKant222@hotmail.co.uk', 45),
('Forida', 'Akhter', 'ForidaAkhter2121@gmail.com', 21),
('Gabriela', 'Martinez', 'GabiMartinez50@gmail.com', 51),
('Hai', 'Wei', 'HaiWei666@gmail.com', 26),
('Isma', 'Noor', 'IzzyNoor90@gmail.com', 14);

INSERT INTO products 

(name, category, price, stock)

VALUES

('Mocha', 'Drink', 2.90, 10),
('Latte', 'Drink', 2.80, 10 ),
('Cuppacino', 'Drink', 2.80, 10),
('Flat White', 'Drink', 2.80, 10),
('BLT', 'Food', 3.25, 7),
('Posh Cheddar Sandwich', 'Food', 4.50, 7),
('Tomato Pasta', 'Food', 5.99, 7),
('Prawn Cocktail Crisps', 'Food', 1.80, 15),
('Things Fall Apart', 'Book', 7.00, 1),
('Beloved', 'Book', 4.00, 2),
('The God of Small Things', 'Book', 4.59, 1),
('Gender Trouble', 'Book', 13.20, 2),
('Monopoly', 'Boardgame', 21.98, 3),
('Catan', 'Boardgame', 15.99, 4),
('Werewolf', 'Boardgame', 19.00, 2),
('Cluedo', 'Boardgame', 14.99, 2),
('The 1% Club', 'Boardgame', 15.99, 1),
('Notes of a Crocodile', 'Book', 9.55, 2),
('The Lies of Locke Lamora', 'Book', 7.99, 1),
('Red Seas Under Red Skies', 'Book', 5.09, 1),
('The Republic of Thieves', 'Book', 9.99, 1 ),
('The Thorn of Emberlain', 'Book', 18.99, 1),
('Ludo', 'Boardgame',  8.99, 4),
('Herd Mentality', 'Boardgame', 19.99, 2),
('Chess', 'Boardgame', 5.00,  3),
('Articulate', 'Boardgame', 18.00, 2);

INSERT INTO orders 

(customer_id, order_date, total)

VALUES

(1, '2026-08-18', 21.98),
(2, '2026-08-28', 7.25),
(3, '2026-08-27', 5.60),
(4, '2026-08-26', 15.99),
(5, '2026-08-28', 5.99),
(6, '2026-08-27', 19.00),
(7, '2026-08-24', 6.50),
(8, '2026-08-23', 15.99),
(9, '2026-08-25', 13.20);

INSERT INTO order_items 

(order_id, product_id, quantity)

VALUES

(1, 13, 1),
(2, 5, 1),
(2, 10, 1),
(3, 3, 2),
(4, 14, 1),
(5, 7, 1),
(6, 15, 1),
(7, 5, 2),
(8, 14, 1),
(9, 12, 1);

INSERT INTO gaming_sessions 

(game_name, session_date, session_time, num_of_players, price)

VALUES

('Open Booking', '2026-09-01', '14:00:00', 6, 42.00),
('Open Booking', '2026-10-02', '15:00:00', 8, 56.00),
('Open Booking', '2026-08-23', '16:00:00', 6, 42.00),
('Open Booking', '2026-08-27', '13:00:00', 5, 35.00),
('Catan', '2026-08-26', '14:00:00', 4, 28.00),
('Werewolf', '2026-09-02', '15:00:00', 12, 84.00),
('Cluedo', '2026-08-25', '16:00:00', 4,  28.00),
('The 1 % Club', '2026-08-24', '12:00:00', 4, 28.00),
('Catan', '2026-09-26', '14:00:00', 4, 28.00);

INSERT INTO gaming_session_members 

(gaming_session_id, customer_id)

VALUES

(1, 1),
(1, 2),
(1, 3),
(1, 4),
(1, 5),
(1, 6),
(2, 7),
(2, 8),
(3, 1),
(3, 2),
(3, 3),
(4, 4),
(4, 5),
(4, 6),
(4, 7),
(5, 8),
(6, 9),
(6, 8),
(6, 6),
(6, 5),
(6, 4),
(7, 8),
(7, 5),
(7, 6),
(7, 7),
(8, 9),
(9, 9),
(9, 1),
(9, 2),
(9, 3);


INSERT INTO books 

(product_id, author, ISBN, genre)

VALUES

(9, 'Chinua Achebe', '9780141023380', 'Literary Fiction'),
(10, 'Toni Morrison', '9781400033416', 'Literary Fiction'),
(11, 'Arundhati Roy', '9780006550686', 'Literary Fiction'),
(12, 'Judith Butler', '9780415389556', 'Theory'),
(18, 'Qiu Miaojin', '9781681370767', 'Bildungsroman'),
(19, 'Scott Lynch', '9780575079755', 'Fantasy'),
(20, 'Scott Lynch', '9780575079670', 'Fantasy' ),
(21, 'Scott Lynch', '9780575084469', 'Fantasy'),
(22, 'Scott Lynch', '9780575077058', 'Fantasy');

INSERT INTO boardgames 

(product_id, min_players, max_players, age_rating, avg_playing_time)

VALUES

(13, 2, 8, 8, 90),
(14, 3, 4, 10, 90),
(15, 7, 75, 14, 60),
(16, 2, 6, 8, 60),
(17, 3, 6, 8, 45),
(23, 2, 4, 3, 45),
(24, 4, 20, 10, 20),
(25, 2, 2, 7, 60),
(26, 4, 20, 12, 60);







