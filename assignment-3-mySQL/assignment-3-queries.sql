-- QUERIES --

USE boardgames_books_cafe;

-- Checking stock for available products 

SELECT * 
FROM products
WHERE stock > 0
ORDER BY stock DESC;

-- Upcoming gaming sessions

SELECT game_name,
		session_date,
		DAYNAME(session_date) AS day_of_week,
		session_time,
		num_of_players,
		price
FROM gaming_sessions
WHERE session_date >= '2026-08-29'
ORDER BY session_date ASC, session_time ASC;

-- Check how many customers are attending each gaming session

SELECT gs.game_name,
		gs.session_date,
		COUNT(gsm.customer_id) AS num_customers
FROM gaming_sessions gs
JOIN gaming_session_members gsm 
	ON gs.gaming_session_id = gsm.gaming_session_id
GROUP BY gs.gaming_session_id, gs.game_name, gs.session_date
ORDER BY gs.session_date ASC;

-- What customers have bought overall, loyalty points and the date they bought it.

SELECT
	CONCAT (c.first_name, ' ', c.last_name) AS full_name,
	c.loyalty_points,
	p.name AS product_name,
	oi.quantity,
	(p.price * oi.quantity) AS item_total,
	o.order_date
FROM customers c
JOIN orders o 
	ON c.customer_id = o.customer_id
JOIN order_items oi 
	ON o.order_id = oi.order_id
JOIN products p 
	ON oi.product_id = p.product_id
ORDER BY o.order_date DESC;

-- Products in low-stock

SELECT name, category, price, stock
FROM products
WHERE stock <= 2
ORDER BY stock ASC;

-- Aggregate functions to check stock and prices

SELECT SUM(stock) AS total_stock,
		AVG(price) AS avg_product_price,
		MIN(price) AS cheapest_product,
		MAX(price) AS most_expensive_product
FROM products;

-- Check average price by product category

SELECT 
    category,
    COUNT(*) AS num_of_products,
    AVG(price) AS avg_price
FROM products
GROUP BY category
ORDER BY num_of_products DESC;

-- Update product stock

UPDATE products
SET stock = stock - 1
WHERE product_id = 2;

-- Update a gaming session with one less member

UPDATE gaming_sessions
SET num_of_players = 5
WHERE gaming_session_id = 1;

-- Deleting a cancelled gaming session 

DELETE FROM gaming_session_members
WHERE gaming_session_id = 9;

DELETE FROM gaming_sessions
WHERE gaming_session_id = 9;

-- Check if eligible for reading nook

SELECT DISTINCT
	CONCAT (c.first_name, ' ', c.last_name) AS full_name,
	'Eligible' AS reading_nook_access
FROM customers c
JOIN orders o
	ON c.customer_id = o.customer_id
WHERE o.order_date = '2026-08-28'
ORDER BY full_name ASC;

-- Stored procedure to add loyalty points

DROP PROCEDURE IF EXISTS add_loyalty_points;

DELIMITER //

CREATE PROCEDURE add_loyalty_points(
	IN customer_id_to_change INT,
	IN order_total DECIMAL (10,2)
)
BEGIN
    UPDATE customers
    SET loyalty_points = loyalty_points + FLOOR(order_total)
    WHERE customer_id = customer_id_to_change;
END //

DELIMITER ;

SELECT * FROM customers;  

CALL add_loyalty_points(1, 7.25);

SELECT * FROM customers
WHERE customer_id = 1;

-- Insert new customer

INSERT INTO customers

(first_name, last_name, email, loyalty_points)

VALUES 

('Jamil', 'Ali', 'JALI@yahoo.com', 0);

-- SCENARIO --

-- Abeda comes in and orders a drink

INSERT INTO orders

(customer_id, order_date, total)

VALUES

(1, '2026-08-29', 2.80);

INSERT INTO order_items

(order_id, product_id, quantity)

VALUES (10, 1, 1);

-- Abeda then books a gaming session for four people who are already members

INSERT INTO gaming_sessions

(game_name, session_date, session_time, num_of_players, price)

VALUES 

('Open Booking', '2026-09-01', '18:00:00', 4, 28.00);

INSERT INTO gaming_session_members 

(gaming_session_id, customer_id)

VALUES

(10, 1),
(10, 2),
(10, 3),
(10, 4);


-- Purchase recorded as an order which means stock levels would change 
-- Loyalty points would increase from Abeda's £2.80 drink and £7 booking
-- Loyalty points for others would increase by £7 also

UPDATE products
SET stock = stock - 1
WHERE product_id = 1;

CALL add_loyalty_points(1, 9.80);
CALL add_loyalty_points(2, 7.00);
CALL add_loyalty_points(3, 7.00);
CALL add_loyalty_points(4, 7.00);

-- Check if Abeda is eligible for reading nook

SELECT DISTINCT
	CONCAT (c.first_name, ' ', c.last_name) AS full_name,
	'Eligible' AS reading_nook_access
FROM customers c
JOIN orders o
	ON c.customer_id = o.customer_id
WHERE o.order_date = '2026-08-29'
ORDER BY full_name ASC;

-- Staff use database to monitor stock, view upcoming game sessions and check a customer's (Abeda's) loyalty points

SELECT  *
FROM products
ORDER BY stock ASC;

SELECT game_name,
		session_date,
		DAYNAME(session_date) AS day_of_week,
		session_time,
		num_of_players,
		price
FROM gaming_sessions
WHERE session_date >= '2026-08-29'
ORDER BY session_date ASC, session_time ASC;

SELECT
	CONCAT(first_name, ' ', last_name) AS full_name,
	loyalty_points
FROM customers
WHERE customer_id = 1;

