from sentence_transformers import SentenceTransformer

print("Loading Embedding Model...")

model = SentenceTransformer(
    "sentence-transformers/paraphrase-MiniLM-L3-v2"
)

print("Embedding Model Loaded Successfully")

def get_embedding_model():
    return model