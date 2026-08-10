from embeddings import get_embedding_model

model = get_embedding_model()

embedding = model.encode("Inventory management policy")

print("Embedding Length:", len(embedding))

print()

print(embedding[:10])