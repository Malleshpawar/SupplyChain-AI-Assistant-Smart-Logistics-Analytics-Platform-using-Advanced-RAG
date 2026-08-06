import pandas as pd
from sqlalchemy import create_engine

engine = create_engine(
    "mysql+pymysql://root:4847@localhost/supplychainx"
)

orders = pd.read_csv("data/cleaned/orders_data.csv")

orders.to_sql(
    "Fact_Orders",
    engine,
    if_exists="append",
    index=False
)

print("Fact Orders Loaded")