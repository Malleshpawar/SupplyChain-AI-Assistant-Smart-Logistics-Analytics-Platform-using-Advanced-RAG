import mysql.connector


def get_connection():

    return mysql.connector.connect(
        host="localhost",
        user="root",
        password = "mypassword"
        database="databasenaem"
    )


def query_database(sql, values=None):

    conn = get_connection()

    cursor = conn.cursor(dictionary=True)

    if values:
        cursor.execute(sql, values)
    else:
        cursor.execute(sql)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return data