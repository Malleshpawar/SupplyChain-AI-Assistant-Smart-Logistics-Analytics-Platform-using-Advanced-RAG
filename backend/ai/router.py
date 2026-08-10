import requests

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"

MODEL = "qwen2.5:1.5b"


def classify_question(question):

    prompt = f"""
You are an AI Router for SupplyChainX.

Your job is to classify the user's question.

Return ONLY ONE of these words.

document
warehouse
inventory
supplier
orders
fleet
delivery
general

Examples:

Question: What is inventory policy?
Answer: document

Question: Explain warehouse guide
Answer: document

Question: Show warehouse data
Answer: warehouse

Question: Show inventory
Answer: inventory

Question: Show supplier details
Answer: supplier

Question: Show orders
Answer: orders

Question: Show vehicle details
Answer: fleet

Question: Delivery status
Answer: delivery

Question: Hello
Answer: general

Question:
{question}

Answer:
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False
        }
    )

    data = response.json()

    return data["response"].strip().lower()