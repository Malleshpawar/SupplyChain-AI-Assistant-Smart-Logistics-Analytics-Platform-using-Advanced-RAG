from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import mysql.connector
from routes.auth import router as auth_router
from fastapi import Depends
from auth.oauth2 import get_current_user

from pydantic import BaseModel
from ai.chat_engine import ask_ai

from routes.auth import router as auth_router

app = FastAPI()

class AIRequest(BaseModel):
    question: str

app.include_router(auth_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================
# DATABASE CONNECTION
# ==========================

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="mypassword",
        database="supplychainx"
    )


# ==========================
# HOME API
# ==========================

@app.get("/")
def home():
    return {"message": "SupplyChainX Backend Running"}


# ==========================
# ORDERS API
# ==========================

@app.get("/orders")
def get_orders(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM orders LIMIT 100")

    data = cursor.fetchall()

    conn.close()

    return data


# ==========================
# ALERTS API
# ==========================

@app.get("/alerts")
def get_alerts(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM inventory_alerts")

    data = cursor.fetchall()

    conn.close()

    return data


# ==========================
# FLEET API
# ==========================

@app.get("/fleet/live")
def fleet_live(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM fleet LIMIT 100")

    data = cursor.fetchall()

    conn.close()

    return data


# ==========================
# SUPPLIERS API
# ==========================

@app.get("/suppliers")
def get_suppliers(
    current_user=Depends(get_current_user)
):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM suppliers LIMIT 100")

    data = cursor.fetchall()

    conn.close()

    return data


# ==========================
# WAREHOUSE API
# ==========================

@app.get("/warehouse")
def get_warehouse(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM warehouse LIMIT 100")

    data = cursor.fetchall()

    conn.close()

    return data


# ==========================
# DELIVERIES API
# ==========================

@app.get("/deliveries")
def get_deliveries(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM delivery LIMIT 100")

    data = cursor.fetchall()

    conn.close()

    return data


# ==========================
# ANALYTICS API
# ==========================

@app.get("/analytics/orders-by-region")
def orders_by_region(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
            Region,
            COUNT(*) AS total_orders
        FROM orders
        GROUP BY Region
    """)

    data = cursor.fetchall()

    conn.close()

    return data


# ==========================
# DASHBOARD SUMMARY API
# ==========================

@app.get("/dashboard-summary")
def dashboard_summary(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT COUNT(*) total_orders FROM orders")
    orders = cursor.fetchone()

    cursor.execute("SELECT COUNT(*) total_alerts FROM inventory_alerts")
    alerts = cursor.fetchone()

    cursor.execute("SELECT COUNT(*) total_fleet FROM fleet")
    fleet = cursor.fetchone()

    cursor.execute("SELECT COUNT(*) total_suppliers FROM suppliers")
    suppliers = cursor.fetchone()

    conn.close()

    return {
        "total_orders": orders["total_orders"],
        "total_alerts": alerts["total_alerts"],
        "total_fleet": fleet["total_fleet"],
        "total_suppliers": suppliers["total_suppliers"]
    }


# ==========================
# DELIVERY SUCCESS %
# ==========================

@app.get("/analytics/delivery-success")
def delivery_success(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
        ROUND(
            SUM(CASE WHEN Delivery_Status='Delivered' THEN 1 ELSE 0 END)
            *100.0/COUNT(*),2
        ) AS success_rate
        FROM delivery
    """)

    result = cursor.fetchone()

    conn.close()

    return result


# ==========================
# TOTAL REVENUE
# ==========================

@app.get("/analytics/revenue")
def revenue(
    current_user=Depends(get_current_user)
):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
        ROUND(SUM(Order_Value),2) AS revenue
        FROM orders
    """)

    result = cursor.fetchone()

    conn.close()

    return result


# ==========================
# ACTIVE SHIPMENTS
# ==========================

@app.get("/analytics/active-shipments")
def active_shipments(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT COUNT(*) AS active_shipments
        FROM delivery
        WHERE Delivery_Status <> 'Delivered'
    """)

    result = cursor.fetchone()

    conn.close()

    return result


# ==========================
# TOTAL INVENTORY
# ==========================

@app.get("/analytics/total-inventory")
def total_inventory(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT SUM(Inventory_Level) AS total_inventory
        FROM inventory
    """)

    result = cursor.fetchone()

    conn.close()

    return result

    # ---------------------------
# AI RISK SCORE
# ---------------------------

@app.get("/ai/risk-score")
def risk_score(
    current_user=Depends(get_current_user)
):

    return {
        "risk_score": 72
    }


# ---------------------------
# DEMAND FORECAST
# ---------------------------

@app.get("/ai/demand-forecast")
def demand_forecast(
    current_user=Depends(get_current_user)
):

    return [
        {"month": "Jun", "forecast": 1200},
        {"month": "Jul", "forecast": 1500},
        {"month": "Aug", "forecast": 1800},
        {"month": "Sep", "forecast": 2200},
        {"month": "Oct", "forecast": 2600}
    ]


# ---------------------------
# WAREHOUSE RISK
# ---------------------------

@app.get("/ai/warehouse-risk")
def warehouse_risk(
    current_user=Depends(get_current_user)
):

    return [
        {
            "warehouse": "WH0183",
            "risk": "HIGH"
        },
        {
            "warehouse": "WH0162",
            "risk": "LOW"
        },
        {
            "warehouse": "WH0084",
            "risk": "MEDIUM"
        }
    ]

# ==========================
# ORDER STATUS
# ==========================

@app.get("/analytics/order-status")
def order_status(
    current_user=Depends(get_current_user)
):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
            Delivery_Status AS name,
            COUNT(*) AS value
        FROM delivery
        GROUP BY Delivery_Status
    """)

    data = cursor.fetchall()

    conn.close()

    return data

   # ==========================
# AI COPILOT API
# ==========================

@app.post("/ask")
def ask_question(request: AIRequest):

    answer = ask_ai(request.question)

    return {
        "question": request.question,
        "answer": answer
    }

