import pandas as pd
import os

raw_path = "data/raw/"
clean_path = "data/cleaned/"

os.makedirs(clean_path, exist_ok=True)

files = [
    "orders_data.csv",
    "warehouse_operations_data.csv",
    "supplier_performance_data.csv",
    "inventory_movement_data.csv",
    "fleet_gps_tracking_data.csv",
    "delivery_events_data.csv",
    "port_shipment_operations.csv"
]

for file in files:
    df = pd.read_csv(raw_path + file)

    print(f"Cleaning {file}...")

    # Remove duplicates
    df.drop_duplicates(inplace=True)

    # Remove missing values
    df.dropna(inplace=True)

    # Remove extra spaces from column names
    df.columns = df.columns.str.strip()

    # Save cleaned file
    cleaned_file = clean_path + file

    df.to_csv(cleaned_file, index=False)

    print(f"{file} cleaned successfully")

print("All datasets cleaned")