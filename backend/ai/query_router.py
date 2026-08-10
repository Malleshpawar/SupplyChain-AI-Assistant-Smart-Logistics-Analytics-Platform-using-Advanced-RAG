def detect_question(question):

    q = question.lower()

    if "vehicle" in q:
        return "vehicle"

    elif "warehouse" in q:
        return "warehouse"

    elif "supplier" in q:
        return "supplier"

    elif "inventory" in q:
        return "inventory"

    elif "order" in q:
        return "order"

    else:
        return "document"