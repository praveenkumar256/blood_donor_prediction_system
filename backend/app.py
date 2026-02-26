from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mail import Mail, Message
import mysql.connector
import random
import os

app = Flask(__name__)
CORS(app)

# =======================================================
# 1. CONFIGURATION
# =======================================================

# ✅ DATABASE CONFIG
db_config = {
    'host': 'localhost',
    'user': 'root',
    'password': 'praveen@123',   # Your MySQL Password
    'database': 'blood_donor_db' # Your Database Name
}

# ✅ EMAIL CONFIG (Gmail)
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'praveen2005abc@gmail.com'
app.config['MAIL_PASSWORD'] = 'xkoyaubbptoadkdm'
app.config['MAIL_DEFAULT_SENDER'] = 'praveen2005abc@gmail.com'

mail = Mail(app)

# =======================================================
# 2. HELPER FUNCTIONS
# =======================================================

def get_db_connection():
    return mysql.connector.connect(**db_config)

# =======================================================
# 3. ROUTES
# =======================================================

@app.route("/")
def home():
    return "✅ Backend is Running!"

# 🟢 REGISTER ENDPOINT
@app.route('/register', methods=['POST'])
def register():
    try:
        data = request.json
        conn = get_db_connection()
        cursor = conn.cursor()

        # Check for duplicate email
        cursor.execute("SELECT * FROM users WHERE email = %s", (data['email'],))
        if cursor.fetchone():
            return jsonify({"message": "Email already exists!", "success": False}), 400

        # Insert new user
        query = "INSERT INTO users (name, email, phone, blood_group, password) VALUES (%s, %s, %s, %s, %s)"
        values = (data['name'], data['email'], data['phone'], data['bloodGroup'], data['password'])
        
        cursor.execute(query, values)
        conn.commit()
        
        cursor.close()
        conn.close()
        return jsonify({"message": "Registration Successful!", "success": True}), 201

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"message": f"Database Error: {str(e)}", "success": False}), 500

# 🔴 EMERGENCY ENDPOINT (Saves Request & Sends Email)
@app.route('/emergency', methods=['POST'])
def emergency():
    try:
        data = request.json
        required_blood = data.get('bloodGroup')
        location = data.get('location')

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        # 1. SAVE THE REQUEST TO DATABASE (For Dashboard)
        # ------------------------------------------------
        try:
            save_query = "INSERT INTO requests (blood_group, location, status) VALUES (%s, %s, 'Pending')"
            cursor.execute(save_query, (required_blood, location))
            conn.commit()
            print(f"✅ Emergency Request Saved: {location}")
        except Exception as db_err:
            print(f"⚠️ Failed to save request to DB: {db_err}")

        # 2. FIND DONORS
        # ------------------------------------------------
        print(f"🔍 Searching for {required_blood} donors...")
        query = "SELECT name, email FROM users WHERE blood_group = %s"
        cursor.execute(query, (required_blood,))
        donors = cursor.fetchall()

        if not donors:
            cursor.close()
            conn.close()
            return jsonify({"message": "Request saved, but no registered donors found.", "success": True, "donors": []}), 200

        # 3. SEND EMAILS
        # ------------------------------------------------
        alerted_donors = []
        with mail.connect() as email_conn:
            for donor in donors:
                score = random.randint(80, 99) # Mock AI Score
                
                alerted_donors.append({
                    "name": donor['name'],
                    "score": f"{score}%",
                    "status": "Alert Sent 📩"
                })

                try:
                    msg = Message(
                        subject=f"🚨 URGENT: {required_blood} Blood Needed!",
                        recipients=[donor['email']],
                        body=f"Hello {donor['name']},\n\nAn emergency request for {required_blood} blood has been raised at {location}.\n\nPlease log in to your Dashboard to accept.\n\n- Team Guardian"
                    )
                    email_conn.send(msg)
                    print(f"✅ Email sent to {donor['email']}")
                except Exception as e:
                    print(f"❌ Email Failed for {donor['name']}: {e}")

        cursor.close()
        conn.close()

        return jsonify({
            "message": f"Alerts sent to {len(alerted_donors)} donors!", 
            "success": True, 
            "donors": alerted_donors
        }), 200

    except Exception as e:
        return jsonify({"message": f"Server Error: {str(e)}", "success": False}), 500

# 🔵 DASHBOARD: FETCH REQUESTS
@app.route('/requests', methods=['GET'])
def get_requests():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        # Get all 'Pending' requests, newest first
        cursor.execute("SELECT * FROM requests WHERE status = 'Pending' ORDER BY created_at DESC")
        requests = cursor.fetchall()

        # Add Mock Distance (Since we don't have real GPS yet)
        for req in requests:
            req['distance'] = round(random.uniform(0.5, 15.0), 1)

        cursor.close()
        conn.close()
        return jsonify(requests), 200

    except Exception as e:
        print(f"Fetch Error: {e}")
        return jsonify({"message": f"Error: {e}", "success": False}), 500

# 🟣 DASHBOARD: ACCEPT REQUEST
@app.route('/accept', methods=['POST'])
def accept_request():
    try:
        data = request.json
        request_id = data.get('id')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Update status to 'Accepted'
        cursor.execute("UPDATE requests SET status = 'Accepted' WHERE id = %s", (request_id,))
        conn.commit()
        
        cursor.close()
        conn.close()
        return jsonify({"message": "Request Accepted! details sent.", "success": True}), 200
    except Exception as e:
        return jsonify({"message": f"Error: {e}", "success": False}), 500

# 🟠 LOGIN ENDPOINT (Basic)
@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.json
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        query = "SELECT * FROM users WHERE email = %s AND password = %s"
        cursor.execute(query, (data['email'], data['password']))
        user = cursor.fetchone()
        
        cursor.close()
        conn.close()
        
        if user:
            return jsonify({"message": "Login Successful", "success": True, "user": user}), 200
        else:
            return jsonify({"message": "Invalid credentials", "success": False}), 401
    except Exception as e:
        return jsonify({"message": f"Login Error: {e}", "success": False}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)