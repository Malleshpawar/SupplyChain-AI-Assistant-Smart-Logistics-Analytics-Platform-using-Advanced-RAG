from ai.chat_engine import ask_ai

question = input("Ask Question: ")

answer = ask_ai(question)

print("\n")
print("=" * 60)
print("AI Answer")
print("=" * 60)

print(answer)