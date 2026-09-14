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






