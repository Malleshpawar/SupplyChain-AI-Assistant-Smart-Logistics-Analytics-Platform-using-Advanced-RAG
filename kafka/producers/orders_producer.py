from kafka import KafkaProducer
import pandas as pd
import json
import time

producer = KafkaProducer(
    bootstrap_servers='localhost:9092',
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

df = pd.read_csv('data/cleaned/orders_data.csv')

print("Sending live orders...")

for _, row in df.iterrows():

    message = row.to_dict()

    producer.send('orders_topic', value=message)

    print("LIVE ORDER SENT:")
    print(message)

    time.sleep(3)