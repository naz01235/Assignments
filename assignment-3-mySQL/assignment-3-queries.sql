/* I will write queries to add new customers, products, orders and gaming sessions. 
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

