import sqlite3
import json
from pathlib import Path
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

DB_PATH = Path(__file__).parent / "portfolio.db"

SECTIONS = [
    "portfolioProfile",
    "portfolioAbout",
    "portfolioAboutEducation",
    "portfolioCertifications",
    "portfolioSkills",
    "portfolioProjects",
    "portfolioExperience",
    "portfolioContact"
]

def get_db():
    db = sqlite3.connect(DB_PATH)
    db.row_factory = sqlite3.Row
    return db

def initialize_database():
    with get_db() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS portfolio_data (
                section TEXT PRIMARY KEY,
                content TEXT NOT NULL,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        """)
        db.execute("""
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT,
                message TEXT NOT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        """)

@app.route("/api/health")
def health():
    return jsonify({"status": "connected", "database": "SQLite"})

@app.route("/api/portfolio", methods=["GET"])
def get_portfolio():
    with get_db() as db:
        rows = db.execute(
            "SELECT section, content FROM portfolio_data"
        ).fetchall()
    return jsonify({
        row["section"]: json.loads(row["content"]) for row in rows
    })

@app.route("/api/portfolio/<section>", methods=["GET"])
def get_section(section):
    if section not in SECTIONS:
        return jsonify({"error": "Invalid section"}), 400
    with get_db() as db:
        row = db.execute(
            "SELECT content FROM portfolio_data WHERE section = ?",
            (section,)
        ).fetchone()
    return jsonify({"content": json.loads(row["content"]) if row else None})

@app.route("/api/portfolio/<section>", methods=["PUT"])
def save_section(section):
    if section not in SECTIONS:
        return jsonify({"error": "Invalid section"}), 400
    data = request.get_json(silent=True)
    if data is None or "content" not in data:
        return jsonify({"error": "Content is required"}), 400
    with get_db() as db:
        db.execute("""
            INSERT INTO portfolio_data (section, content, updated_at)
            VALUES (?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(section) DO UPDATE SET
                content = excluded.content,
                updated_at = CURRENT_TIMESTAMP
        """, (section, json.dumps(data["content"])))
    return jsonify({"success": True, "section": section})

@app.route("/api/contact", methods=["POST"])
def save_contact():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    subject = str(data.get("subject", "")).strip()
    message = str(data.get("text", data.get("message", ""))).strip()
    if not name or not email or not message:
        return jsonify({"error": "Name, email and message are required"}), 400
    with get_db() as db:
        cursor = db.execute("""
            INSERT INTO contact_messages (name, email, subject, message)
            VALUES (?, ?, ?, ?)
        """, (name, email, subject, message))
    return jsonify({"success": True, "id": cursor.lastrowid}), 201

if __name__ == "__main__":
    initialize_database()
    app.run(host="127.0.0.1", port=5000, debug=True)
