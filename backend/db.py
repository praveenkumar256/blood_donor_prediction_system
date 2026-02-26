import mysql.connector

def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="praveen@123",
        database="blood_donor_db"
    )

