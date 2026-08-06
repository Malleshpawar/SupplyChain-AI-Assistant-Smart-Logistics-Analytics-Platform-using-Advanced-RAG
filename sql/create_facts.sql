CREATE TABLE Fact_Orders (
    Order_ID INT PRIMARY KEY,
    Product_ID INT,
    Warehouse_ID INT,
    Order_Value DECIMAL(10,2),
    Quantity INT,
    Region VARCHAR(50),
    Order_Date DATE
);

CREATE TABLE Fact_Warehouse (
    Warehouse_Fact_ID INT PRIMARY KEY AUTO_INCREMENT,
    Warehouse_ID INT,
    Inbound_Quantity INT,
    Outbound_Quantity INT,
    Storage_Utilization FLOAT,
    Workforce_Count INT,
    Timestamp DATETIME
);

CREATE TABLE Fact_Fleet (
    Fleet_Fact_ID INT PRIMARY KEY AUTO_INCREMENT,
    Vehicle_ID INT,
    Fuel_Consumption FLOAT,
    Delay_Minutes INT,
    Route_Status VARCHAR(50),
    Timestamp DATETIME
);

CREATE TABLE Fact_Suppliers (
    Supplier_Fact_ID INT PRIMARY KEY AUTO_INCREMENT,
    Supplier_ID INT,
    Delivery_Delay INT,
    Defect_Rate FLOAT,
    Procurement_Cost FLOAT
);

CREATE TABLE Fact_Inventory (
    Inventory_Fact_ID INT PRIMARY KEY AUTO_INCREMENT,
    Warehouse_ID INT,
    Product_ID INT,
    Inventory_Level INT,
    Reorder_Flag VARCHAR(10)
);

CREATE TABLE Fact_Delivery (
    Delivery_Fact_ID INT PRIMARY KEY AUTO_INCREMENT,
    Delivery_ID INT,
    Order_ID INT,
    Delivery_Time FLOAT,
    Delivery_Cost FLOAT,
    Customer_Rating FLOAT
);

CREATE TABLE Fact_Shipments (
    Shipment_Fact_ID INT PRIMARY KEY AUTO_INCREMENT,
    Shipment_ID INT,
    Container_Count INT,
    Customs_Delay INT,
    Shipment_Status VARCHAR(50)
);