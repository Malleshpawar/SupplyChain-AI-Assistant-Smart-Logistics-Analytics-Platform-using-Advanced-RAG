USE supplychainx;

DELIMITER //

CREATE PROCEDURE sp_daily_supplychain_summary()

BEGIN

    SELECT
        COUNT(Order_ID) AS total_orders,
        SUM(Order_Value) AS total_revenue
    FROM orders;

END //

DELIMITER ;