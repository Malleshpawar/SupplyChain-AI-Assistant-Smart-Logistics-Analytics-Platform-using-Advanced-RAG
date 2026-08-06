from kafka import KafkaConsumer
import json
import pandas as pd
from sqlalchemy import create_engine

engine = create_engine(
    "mysql+pymysql://root:4847@localhost/supplychainx"
)

consumer = KafkaConsumer(
    'orders_topic',
    bootstrap_servers='localhost:9092',
    auto_offset_reset='earliest',
    value_deserializer=lambda x: json.loads(x.decode('utf-8'))
)

print("Waiting for live orders...")

for message in consumer:

    data = message.value

    print("LIVE ORDER RECEIVED:")
    print(data)

    df = pd.DataFrame([data])

    df.to_sql(
        'orders_live',
        con=engine,
        if_exists='append',
        index=False
    )

    print("Inserted into MySQL orders_live table")