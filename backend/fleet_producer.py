from kafka import KafkaProducer
import json
import random
import time

producer = KafkaProducer(
    bootstrap_servers='localhost:9092',
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

while True:

    data = {
        "vehicle": f"VH{random.randint(1000,9999)}",
        "status": random.choice([
            "On Time",
            "Delayed",
            "Maintenance"
        ]),
        "delay": random.randint(0,120)
    }

    producer.send(
        "fleet_updates",
        data
    )

    print(data)

    time.sleep(5)