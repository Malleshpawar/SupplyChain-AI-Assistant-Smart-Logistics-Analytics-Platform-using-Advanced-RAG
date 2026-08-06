import pandas as pd
from sqlalchemy import create_engine

engine = create_engine(
    "mysql+pymysql://root:4847@localhost/supplychainx"
)

files = {
    "orders": "data/cleaned/orders_data.csv",
    "warehouse": "data/cleaned/warehouse_operations_data.csv",
    "suppliers": "data/cleaned/supplier_performance_data.csv",
    "inventory": "data/cleaned/inventory_movement_data.csv",
    "fleet": "data/cleaned/fleet_gps_tracking_data.csv",
    "delivery": "data/cleaned/delivery_events_data.csv",
    "shipments": "data/cleaned/port_shipment_operations.csv"
}

for table_name, file_path in files.items():

    df = pd.read_csv(file_path)

    df.to_sql(
        table_name,
        con=engine,
        if_exists="replace",
        index=False
    )

    print(f"{table_name} loaded successfully")

print("All datasets loaded into MySQL")