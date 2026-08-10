# SupplyChain AI Assistant: Smart Logistics Analytics Platform using Advanced RAG

## Overview

SupplyChain AI Assistant is an AI-powered logistics analytics platform that allows users to interact with supply chain data using natural language.

The system uses Retrieval-Augmented Generation (RAG) to retrieve relevant information from logistics data and generate context-aware responses using a Large Language Model (LLM).

The platform helps analyze inventory, deliveries, supplier performance, fleet operations, warehouse activities, and logistics trends through an intelligent conversational interface.

## Features

- AI-powered Supply Chain Assistant
- Retrieval-Augmented Generation (RAG)
- Natural Language Query Interface
- Semantic Search using Vector Embeddings
- Inventory Analytics
- Fleet Monitoring
- Supplier Performance Analysis
- Warehouse Insights
- Delivery Tracking
- Context-Aware AI Responses
- User Authentication

## Technology Stack

### Frontend

- React.js
- HTML5
- CSS3
- JavaScript
- Axios
- React Router

### Backend

- Python
- FastAPI
- Uvicorn

### AI and Machine Learning

- LangChain
- Large Language Models (LLM)
- Sentence Transformers
- HuggingFace Embeddings
- Retrieval-Augmented Generation (RAG)

### Vector Database

- FAISS

### Database

- MySQL
- SQLAlchemy
- PyMySQL

### Data Processing

- Pandas
- NumPy

### Streaming

- Apache Kafka

## System Architecture

```text
User
 |
 v
React Frontend
 |
 v
FastAPI Backend
 |
 +----> MySQL Database
 |
 v
RAG Pipeline
 |
 v
Embedding Model
 |
 v
FAISS Vector Database
 |
 v
Relevant Context
 |
 v
Large Language Model
 |
 v
AI Response
