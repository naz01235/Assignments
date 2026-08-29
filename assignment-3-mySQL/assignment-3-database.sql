/* #Assignment 3 - SQL

I have a boardgames and books café where customers can eat, drink, read or buy books and play or buy boardgames.
Customers can only access the reading nook if they have purchased something, be it food, drink, a book, a boardgame or a gaming session that day. 
There is also a loyalty program where every £1 spend will be converted into 1 loyalty point.

I will create a database to store customers (id, first name, last name, email, loyalty points), products (id, name, category, price, stock), orders (id, customer id, order date, total), order items (id, order id, product id, quantity), gaming sessions (id, game name, session date, time, number of players, price) and gaming session members (id, session id, customer id) in seperate tables.

I will also use tables for books (id, product id, author, isbn, genre) and boardgames (id, product id, minimum players, maximum players, age rating, average playing time) because they contain additional data that will help my cafe's individual organisation. 
The product id will link these tables to the product table, while the category in the products table will identify whether it is a food, drink, book or game item that is being bought. 
I will also make sure each table will have at least eight rows of mock data.

I will use primary keys for unique id's and foreign keys to link tables with relationships together which in turn will help my café manage its products and sale and organise gaming sessions.
By creating these tables I will normalise the database by separating the data into appropriate tables because it will ensure data is not duplicated and information will be stored appropriately. 
For example, customer details will be stored in the customers table once rather than repeatedly with every order they make.

I will write queries to add new customers, products, orders and gaming sessions. 
I will also write queries to retrieve available products, upcoming gaming sessions, customer orders and products in low-stock. 
As well as, write UPDATE queries to reduce product stock when an item is purchased, to change gaming session information like when the amount of players change due to unforseen circumstances and DELETE queries to remove incorrect orders or cancelled gaming sessions.

I will have all id's which are also all primary keys to AUTO_INCREMENT. 
I will use VARCHAR with various amounts for text data like names, emails, product names.
I will use DECIMAL for prices and total and INT for id names, stock, number of players and available spaces.
 I will use constraints like NOT NULL, UNIQUE and CHECK, also.


I will use aggregate functions like SUM, AVG, MIN and MAX to calculate statistics like total stock, average product price and the cheapest and expensive products.
I will connect tables with JOIN to show how much a customer has bought already alongside their total loyalty points by including what items they have bought and the date they bought it.
As well as search for customers that have already bought something today, hence are eligible for the reading nook or check how many customers are attending which differing sessions.

I will use in-built functions like CONCAT to combine customers' first and last names, DAYNAME to identify the day of gaming sessions and FLOOR to round down to the nearest pound for loyalty points from customer spending.
I will use ORDER BY to sort results by displaying newest orders first, arranging products by price or display upcoming game sessions in chronological order.

I will create and use a stored procedure for my café's loyalty program, it will calculate and add loyalty points to a customers account based on how much they spend, with every full £1 spend being converted into 1 loyalty point.

I will add a scenario where I will run all commands for someone coming in and ordering a drink, and booking a gaming session for four people.
Their purchase would be recorded as an order and a gaming session which means the stock levels would change and their loyalty points would increase. 
If the customer also wanted to use the reading nook, the staff could use the database to check if they have already made a purchase. 
Staff could also use the database to monitor stock, view upcoming game sessions and check loyalty points. */

-- CREATING DATABASE --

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
	price DECIMAL (10,2) NOT NULL,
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
	





