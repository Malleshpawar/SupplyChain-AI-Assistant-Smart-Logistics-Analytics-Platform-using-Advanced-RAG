from document_loader import load_documents
from text_splitter import split_documents

docs = load_documents()

chunks = split_documents(docs)

print("=" * 50)

print("Total Documents :", len(docs))

print("Total Chunks :", len(chunks))

print("=" * 50)

print()

print(chunks[0].page_content)

print()

print(chunks[1].page_content)