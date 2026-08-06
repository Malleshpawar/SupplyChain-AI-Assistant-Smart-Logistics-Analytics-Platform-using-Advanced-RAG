from kafka import KafkaConsumer
import json

consumer = KafkaConsumer(
    'fleet_updates',
    bootstrap_servers='localhost:9092',
    auto_offset_reset='latest',
    value_deserializer=lambda x: json.loads(x.decode('utf-8'))
)

for message in consumer:
    print(message.value)