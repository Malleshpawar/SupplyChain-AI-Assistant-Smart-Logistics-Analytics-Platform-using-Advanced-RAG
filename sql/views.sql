USE supplychainx;

-- =====================================
-- VIEW 1 : SUPPLY CHAIN PERFORMANCE
-- =====================================

CREATE VIEW vw_supplychain_performance AS
SELECT
    Region,
    COUNT(Order_ID) AS total_orders,
    SUM(Order_Value) AS total_revenue
FROM orders
GROUP BY Region;

-- =====================================
-- VIEW 2 : WAREHOUSE EFFICIENCY
-- =====================================

CREATE VIEW vw_warehouse_efficiency AS
SELECT
    Warehouse_ID,
    AVG(Storage_Utilization) AS avg_storage_utilization,
    AVG(Picking_Time) AS avg_picking_time,
    AVG(Workforce_Count) AS avg_workforce
FROM warehouse
GROUP BY Warehouse_ID;

-- =====================================
-- VIEW 3 : FLEET INTELLIGENCE
-- =====================================

CREATE VIEW vw_fleet_intelligence AS
SELECT
    Vehicle_ID,
    AVG(Fuel_Consumption) AS avg_fuel_consumption,
    AVG(Delay_Minutes) AS avg_delay
FROM fleet
GROUP BY Vehicle_ID;

-- =====================================
-- VIEW 4 : SUPPLIER INTELLIGENCE
-- =====================================

CREATE VIEW vw_supplier_intelligence AS
SELECT
    Supplier_ID,
    AVG(Supplier_Rating) AS avg_supplier_rating,
    AVG(Defect_Rate) AS avg_defect_rate,
    AVG(Procurement_Cost) AS avg_procurement_cost
FROM suppliers
GROUP BY Supplier_ID;

-- =====================================
-- VIEW 5 : DELIVERY PERFORMANCE
-- =====================================

CREATE VIEW vw_delivery_performance AS
SELECT
    Delivery_Status,
    COUNT(*) AS total_deliveries,
    AVG(Customer_Rating) AS avg_customer_rating
FROM delivery
GROUP BY Delivery_Status;