import os
import chromadb

from ai.embeddings import get_embedding_model

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_FOLDER = os.path.join(BASE_DIR, "vector_db")

model = get_embedding_model()

client = chromadb.PersistentClient(path=DB_FOLDER)

collection = client.get_collection("supplychain_docs")


def search_documents(query, top_k=3):

    embedding = model.encode(query).tolist()

    results = collection.query(

        query_embeddings=[embedding],

        n_results=top_k

    )

    return results