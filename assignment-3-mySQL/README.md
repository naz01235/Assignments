# Assignment 3 - SQL

I have a boardgames and books café where customers can eat, drink, read or buy books and
play or buy boardgames. Customers can only access the reading nook if they have purchased something
that day. There is also a loyalty program where every £1 spend will be converted into 1 loyalty point.

I will create a database to store customers (id, first name, last name, email, loyalty points),
products (id, name, category, price, stock), orders (id, customer id, order date, total),
order items (id, order id, product id, quantity),
gaming sessions (id, game name, date, time, number of players, price, available spaces) and
gaming session members (id, session id, customer id) in seperate tables.

I will use primary keys for unique id's and foreign keys to link tables with relationships together which in turn will help my café manage its products and sale and organise gaming sessions and if gaming members wish their indvidual tab. By creating these tables I will normalise the database by separating the data into appropriate tables because it will ensure data is not duplicated and information will be stored appropriately. For example, customer details will be stored in the customers table once rather than repeatedly with every order they make.

I will also use tables for books (id, product id, author, isbn, genre) and boardgames (id, product id, minimum players, maximum players, age rating, average playing time) because they contain additional data that will help my cafe's individual organisation. The product id will link these tables to the product table, while the category in the products table will identify whether it is a food, drink, book or game item that is being bought. I will also make sure each table will have at least eight rows of mock data.

I will write queries to add new customers, products, orders and gaming sessions. I will also write queries
to retrieve available products, upcoming gaming sessions, customer orders and products in low-stock. As well as,
write UPDATE queries to reduce product stock when an item is purchased, to change gaming session information like when the amount of players and available spaces change due to unforseen circumstances and DELETE queries to remove incorrect orders or cancelled gaming sessions.

I will have all id's which are also all primary keys to AUTO_INCREMENT. I will use VARCHAR with various amounts for text data like names, emails, product names. I will use DECIMAL for prices and total and INT for id names, stock, number of players and available spaces. I will use constraints like NOT NULL, UNIQUE and CHECK, also.

I will use aggregate functions like SUM, AVG, MIN and MAX to calculate statistics like total stock, average product price
and the cheapest and expensive products. I will connect tables with JOIN to show how much a customer has bought already
alongside their total loyalty points by including what items they have bought and the date they bought it. As well as search for customers that have already bought something today, hence are eligible for the reading nook or check how many customers are attending which differing sessions.

I will use in-built functions like CONCAT to combine customers' first and last names, DAYNAME to identify the day of gaming sessions and FLOOR to round down to the nearest pound for loyalty points from customer spending. I will use ORDER BY to sort results by displaying newest orders first, arranging products by price or display upcoming game sessions in chronological order.

I will create and use a stored procedure for my café's loyalty program, it will calculate and add loyalty points to a customers account based on how much they spend, with every full £1 spend being converted into 1 loyalty point.

I will add a scenario where I will run all commands for someone coming in and ordering a drink, and booking a gaming session for four people. Their purchase would be recorded as an order and a gaming session which means the stock levels would change and their loyalty points would increase. If the customer also wanted to use the reading nook, the staff could use the database to check if they have already made a purchase. Staff could also use the database to monitor stock, view upcoming game sessions and check loyalty points.
