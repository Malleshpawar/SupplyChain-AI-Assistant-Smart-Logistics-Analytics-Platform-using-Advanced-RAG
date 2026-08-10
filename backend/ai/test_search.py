from ai.search import search_documents

query = "What is inventory policy?"

results = search_documents(query)

print("\n" + "=" * 60)
print("QUESTION:")
print(query)
print("=" * 60)

documents = results["documents"][0]

for i, doc in enumerate(documents, start=1):

    print(f"\nResult {i}\n")

    print(doc)

    print("-" * 60)