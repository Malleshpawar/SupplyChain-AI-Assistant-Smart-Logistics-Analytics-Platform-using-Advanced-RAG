import os

from langchain_community.document_loaders import (
    PyPDFLoader,
    TextLoader,
    UnstructuredWordDocumentLoader
)


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DOCUMENT_FOLDER = os.path.join(BASE_DIR, "documents")


def load_documents():

    documents = []

    for file in os.listdir(DOCUMENT_FOLDER):

        file_path = os.path.join(DOCUMENT_FOLDER, file)

        print(f"Loading {file}")

        if file.endswith(".pdf"):

            loader = PyPDFLoader(file_path)

            documents.extend(loader.load())

        elif file.endswith(".docx"):

            loader = UnstructuredWordDocumentLoader(file_path)

            documents.extend(loader.load())

        elif file.endswith(".txt"):

            loader = TextLoader(file_path)

            documents.extend(loader.load())

    return documents
