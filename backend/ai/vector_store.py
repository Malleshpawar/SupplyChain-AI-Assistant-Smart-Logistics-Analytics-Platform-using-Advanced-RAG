import os
import chromadb

from ai.embeddings import get_embedding_model

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_FOLDER = os.path.join(BASE_DIR, "vector_db")

model = get_embedding_model()

client = chromadb.PersistentClient(path=DB_FOLDER)

# Delete old collection if it exists
try:
    client.delete_collection("supplychain_docs")
except:
    pass

collection = client.get_or_create_collection(
    name="supplychain_docs"
)

def store_chunks(chunks):

    for index, chunk in enumerate(chunks):

        embedding = model.encode(
            chunk.page_content
        ).tolist()

        collection.add(

            ids=[str(index)],

            embeddings=[embedding],

            documents=[chunk.page_content]

        )

    print()

    print("=" * 40)
    print("Stored", len(chunks), "Chunks")
    print("=" * 40)