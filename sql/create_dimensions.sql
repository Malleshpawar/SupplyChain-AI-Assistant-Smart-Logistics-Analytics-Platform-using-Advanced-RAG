CREATE TABLE Dim_Product (
    Product_ID INT PRIMARY KEY,
    Product_Name VARCHAR(100),
    Category VARCHAR(50),
    Brand VARCHAR(50),
    Unit_Price DECIMAL(10,2)
);

CREATE TABLE Dim_Time (
    Time_ID INT PRIMARY KEY AUTO_INCREMENT,
    Full_Date DATE,
    Month VARCHAR(20),
    Quarter VARCHAR(10),
    Year INT
);

CREATE TABLE Dim_Region (
    Region_ID INT PRIMARY KEY AUTO_INCREMENT,
    Region_Name VARCHAR(50)
);

CREATE TABLE Dim_Warehouse (
    Warehouse_ID INT PRIMARY KEY,
    Warehouse_Name VARCHAR(100),
    Location VARCHAR(100),
    Capacity INT
);

CREATE TABLE Dim_Supplier (
    Supplier_ID INT PRIMARY KEY,
    Supplier_Name VARCHAR(100),
    Region VARCHAR(50),
    Supplier_Rating FLOAT
);

CREATE TABLE Dim_Delivery (
    Delivery_ID INT PRIMARY KEY,
    Delivery_Status VARCHAR(50),
    Delivery_Region VARCHAR(50)
);