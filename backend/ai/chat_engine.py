import re
import requests

from ai.router import classify_question
from ai.search import search_documents
from ai.sql_engine import query_database

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"
MODEL = "qwen2.5:1.5b"


# =====================================================
# FETCH DATA FROM DATABASE
# =====================================================

def fetch_table_data(question, table, id_column, pattern):

    match = re.search(pattern, question.upper())

    if match:

        value = match.group()

        # Inventory Product_ID is numeric
        if table == "inventory":
            value = re.sub(r"\D", "", value)

        rows = query_database(
            f"""
            SELECT *
            FROM {table}
            WHERE {id_column}=%s
            """,
            (value,)
        )

    else:

        rows = query_database(
            f"""
            SELECT *
            FROM {table}
            LIMIT 5
            """
        )

    return rows


# =====================================================
# AI ENGINE
# =====================================================

def ask_ai(question):

    category = classify_question(question)

    print("=" * 60)
    print("Question :", question)
    print("Category :", category)
    print("=" * 60)

    # =====================================================
    # DOCUMENTS (RAG)
    # =====================================================

    if category == "document":

        results = search_documents(question)

        if results["documents"] and len(results["documents"][0]) > 0:
            context = "\n\n".join(results["documents"][0])
        else:
            context = "No relevant company documents were found."

    # =====================================================
    # INVENTORY
    # =====================================================

    elif category == "inventory":

        rows = fetch_table_data(
            question,
            "inventory",
            "Product_ID",
            r"\d+"
        )

        context = str(rows)

    # =====================================================
    # SUPPLIERS
    # =====================================================

    elif category == "supplier":

        rows = fetch_table_data(
            question,
            "suppliers",
            "Supplier_ID",
            r"SUP\d+"
        )

        context = str(rows)

    # =====================================================
    # WAREHOUSE
    # =====================================================

    elif category == "warehouse":

        rows = fetch_table_data(
            question,
            "warehouse",
            "Warehouse_ID",
            r"WH\d+"
        )

        context = str(rows)

    # =====================================================
    # ORDERS
    # =====================================================

    elif category == "orders":

        rows = fetch_table_data(
            question,
            "orders",
            "Order_ID",
            r"ORD\d+"
        )

        context = str(rows)

    # =====================================================
    # FLEET
    # =====================================================

    elif category == "fleet":

        rows = fetch_table_data(
            question,
            "fleet",
            "Vehicle_ID",
            r"VEH\d+"
        )

        context = str(rows)

    # =====================================================
    # DELIVERY
    # =====================================================

    elif category == "delivery":

        rows = fetch_table_data(
            question,
            "delivery",
            "Delivery_ID",
            r"DEL\d+"
        )

        context = str(rows)

    # =====================================================
    # DEFAULT
    # =====================================================

    else:

        context = "No relevant information found."

    # =====================================================
    # AI PROMPT
    # =====================================================

    prompt = f"""
You are SupplyChainX Enterprise AI Copilot.

You are an expert Supply Chain Analyst helping business users understand
company documents and operational data.

Use ONLY the provided context.

Instructions:

1. Never output JSON, Python dictionaries, SQL queries or database field names.
2. Convert technical data into natural business language.
3. If a single record is found, explain that record clearly.
4. If multiple records are found, summarize the important insights.
5. Mention IDs, quantities, ratings, delays, regions and important values whenever available.
6. Write the answer in simple professional English.
7. Write 2-3 well-structured paragraphs.
8. If no information exists, reply:
"I could not find the requested information."

Context:
{context}

Question:
{question}

Professional Answer:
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

    print("Status :", response.status_code)

    if response.status_code != 200:
        raise Exception(data)

    return data["response"]