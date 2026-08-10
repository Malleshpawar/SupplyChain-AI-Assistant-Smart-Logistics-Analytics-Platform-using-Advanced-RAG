from ai.document_loader import load_documents
from ai.text_splitter import split_documents
from ai.vector_store import store_chunks


docs = load_documents()

chunks = split_documents(docs)

store_chunks(chunks)