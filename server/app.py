from flask import Flask, request, jsonify
from flask_cors import CORS

from google import genai
from google.genai import types

from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

from dotenv import load_dotenv

from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)

from werkzeug.utils import secure_filename

import os
import sqlite3
import uuid


# =========================================================
# LOAD ENVIRONMENT VARIABLES
# =========================================================

load_dotenv()


# =========================================================
# CREATE FLASK APP
# =========================================================

app = Flask(__name__)

CORS(app)


# =========================================================
# GEMINI API KEY
# =========================================================

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:

    raise ValueError(
        "GEMINI_API_KEY was not found in your .env file."
    )


# =========================================================
# GEMINI CLIENT
# =========================================================

client = genai.Client(
    api_key=api_key
)


# =========================================================
# GOOGLE CLIENT ID
# =========================================================

GOOGLE_CLIENT_ID = (
    "821922914955-"
    "ehdkdtoqm69h3jukk06g1ndnhsieb15d"
    ".apps.googleusercontent.com"
)


# =========================================================
# DATABASE
# =========================================================

DATABASE = "nexus.db"


def get_db():

    conn = sqlite3.connect(
        DATABASE
    )

    conn.row_factory = sqlite3.Row

    return conn


def init_db():

    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)

    conn.commit()

    conn.close()


init_db()


# =========================================================
# PDF CONFIGURATION
# =========================================================

UPLOAD_FOLDER = "uploads"

ALLOWED_PDF_EXTENSIONS = {
    ".pdf"
}

MAX_PDF_SIZE = 50 * 1024 * 1024


os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


app.config["UPLOAD_FOLDER"] = (
    UPLOAD_FOLDER
)

app.config["MAX_CONTENT_LENGTH"] = (
    MAX_PDF_SIZE
)


# =========================================================
# PDF HELPER
# =========================================================

def is_pdf_file(filename):

    if not filename:
        return False

    extension = os.path.splitext(
        filename
    )[1].lower()

    return (
        extension
        in ALLOWED_PDF_EXTENSIONS
    )


# =========================================================
# HOME ROUTE
# =========================================================

@app.route("/")
def home():

    return (
        "Nexus AI server is running!"
    )


# =========================================================
# SIGNUP API
# =========================================================

@app.route(
    "/api/signup",
    methods=["POST"]
)
def signup():

    data = request.get_json(
        silent=True
    )

    if not data:

        return jsonify({
            "error": "Invalid request."
        }), 400


    name = data.get(
        "name",
        ""
    ).strip()


    email = data.get(
        "email",
        ""
    ).strip().lower()


    password = data.get(
        "password",
        ""
    )


    if not name or not email or not password:

        return jsonify({
            "error":
                "All fields are required."
        }), 400


    if len(password) < 8:

        return jsonify({
            "error":
                "Password must contain at least 8 characters."
        }), 400


    conn = get_db()


    try:

        existing_user = conn.execute(
            """
            SELECT id
            FROM users
            WHERE email = ?
            """,
            (email,)
        ).fetchone()


        if existing_user:

            return jsonify({
                "error":
                    "An account with this email already exists."
            }), 409


        hashed_password = (
            generate_password_hash(
                password
            )
        )


        conn.execute(
            """
            INSERT INTO users
            (name, email, password)
            VALUES (?, ?, ?)
            """,
            (
                name,
                email,
                hashed_password
            )
        )


        conn.commit()


        return jsonify({
            "message":
                "Account created successfully."
        }), 201


    except Exception as error:

        print(
            "SIGNUP ERROR:",
            error
        )

        return jsonify({
            "error":
                "Could not create account."
        }), 500


    finally:

        conn.close()


# =========================================================
# LOGIN API
# =========================================================

@app.route(
    "/api/login",
    methods=["POST"]
)
def login():

    data = request.get_json(
        silent=True
    )

    if not data:

        return jsonify({
            "error": "Invalid request."
        }), 400


    email = data.get(
        "email",
        ""
    ).strip().lower()


    password = data.get(
        "password",
        ""
    )


    if not email or not password:

        return jsonify({
            "error":
                "Email and password are required."
        }), 400


    conn = get_db()


    try:

        user = conn.execute(
            """
            SELECT
                id,
                name,
                email,
                password
            FROM users
            WHERE email = ?
            """,
            (email,)
        ).fetchone()


        if not user:

            return jsonify({
                "error":
                    "Invalid email or password."
            }), 401


        password_correct = (
            check_password_hash(
                user["password"],
                password
            )
        )


        if not password_correct:

            return jsonify({
                "error":
                    "Invalid email or password."
            }), 401


        return jsonify({

            "message":
                "Login successful.",

            "user": {

                "id":
                    user["id"],

                "name":
                    user["name"],

                "email":
                    user["email"]

            }

        }), 200


    except Exception as error:

        print(
            "LOGIN ERROR:",
            error
        )

        return jsonify({
            "error":
                "Could not log in."
        }), 500


    finally:

        conn.close()


# =========================================================
# GOOGLE LOGIN
# =========================================================

@app.route(
    "/api/google-login",
    methods=["POST"]
)
def google_login():

    data = request.get_json(
        silent=True
    )

    if not data:

        return jsonify({
            "error":
                "Invalid request."
        }), 400


    credential = data.get(
        "credential"
    )


    if not credential:

        return jsonify({
            "error":
                "Google credential is missing."
        }), 400


    try:

        # -------------------------------------------------
        # VERIFY GOOGLE TOKEN
        # -------------------------------------------------

        google_user = (
            id_token.verify_oauth2_token(
                credential,
                google_requests.Request(),
                GOOGLE_CLIENT_ID
            )
        )


        google_id = google_user.get(
            "sub"
        )


        email = google_user.get(
            "email",
            ""
        ).lower()


        name = google_user.get(
            "name",
            ""
        )


        if not google_id or not email:

            return jsonify({
                "error":
                    "Could not get Google account information."
            }), 400


        conn = get_db()


        try:

            user = conn.execute(
                """
                SELECT
                    id,
                    name,
                    email
                FROM users
                WHERE email = ?
                """,
                (email,)
            ).fetchone()


            # ---------------------------------------------
            # EXISTING USER
            # ---------------------------------------------

            if user:

                return jsonify({

                    "message":
                        "Google login successful.",

                    "user": {

                        "id":
                            user["id"],

                        "name":
                            user["name"],

                        "email":
                            user["email"]

                    }

                }), 200


            # ---------------------------------------------
            # NEW GOOGLE USER
            # ---------------------------------------------

            random_password = (
                generate_password_hash(
                    os.urandom(
                        32
                    ).hex()
                )
            )


            cursor = conn.execute(
                """
                INSERT INTO users
                (name, email, password)
                VALUES (?, ?, ?)
                """,
                (
                    name or "Google User",
                    email,
                    random_password
                )
            )


            conn.commit()


            user_id = cursor.lastrowid


            return jsonify({

                "message":
                    "Google account created successfully.",

                "user": {

                    "id":
                        user_id,

                    "name":
                        name or "Google User",

                    "email":
                        email

                }

            }), 201


        finally:

            conn.close()


    except ValueError:

        return jsonify({
            "error":
                "Invalid or expired Google credential."
        }), 401


    except Exception as error:

        print(
            "GOOGLE LOGIN ERROR:",
            error
        )

        return jsonify({
            "error":
                "Google login failed."
        }), 500


# =========================================================
# NORMAL CHAT API
# =========================================================

@app.route(
    "/api/chat",
    methods=["POST"]
)
def chat():

    data = request.get_json(
        silent=True
    )


    if not data:

        return jsonify({
            "error":
                "Invalid request."
        }), 400


    message = data.get(
        "message",
        ""
    ).strip()


    if not message:

        return jsonify({
            "error":
                "Message cannot be empty."
        }), 400


    response_style = data.get(
        "response_style",
        "balanced"
    )


    language = data.get(
        "language",
        "en"
    )


    personalization = data.get(
        "personalization",
        True
    )


    user = data.get(
        "user"
    )


    try:

        system_instruction = (
            "You are Nexus AI, a helpful "
            "student assistant. "
            "Explain concepts clearly and "
            "step by step. "
            "Help with studying, coding, "
            "mathematics, problem solving, "
            "and technical questions. "
            "Keep explanations appropriate "
            "for students."
        )


        response = (
            client.models.generate_content(

                model="gemini-3.6-flash",

                contents=message,

                config=types.GenerateContentConfig(

                    system_instruction=(
                        system_instruction
                    )

                )

            )
        )


        answer = response.text


        if not answer:

            return jsonify({
                "error":
                    "Nexus returned an empty response."
            }), 500


        return jsonify({

            "response":
                answer

        }), 200


    except Exception as error:

        print(
            "GEMINI ERROR:",
            error
        )

        return jsonify({

            "error":
                "Nexus could not generate a response."

        }), 500


# =========================================================
# PDF UPLOAD API
# =========================================================

@app.route(
    "/api/upload-pdf",
    methods=["POST"]
)
def upload_pdf():

    # -----------------------------------------------------
    # CHECK FILE
    # -----------------------------------------------------

    if "file" not in request.files:

        return jsonify({
            "error":
                "No PDF file was uploaded."
        }), 400


    file = request.files[
        "file"
    ]


    if not file.filename:

        return jsonify({
            "error":
                "Please select a PDF file."
        }), 400


    # -----------------------------------------------------
    # CHECK EXTENSION
    # -----------------------------------------------------

    if not is_pdf_file(
        file.filename
    ):

        return jsonify({
            "error":
                "Only PDF files are allowed."
        }), 400


    # -----------------------------------------------------
    # SAVE PDF LOCALLY
    # -----------------------------------------------------

    original_filename = (
        secure_filename(
            file.filename
        )
    )


    unique_filename = (
        f"{uuid.uuid4().hex}_"
        f"{original_filename}"
    )


    local_path = os.path.join(
        app.config[
            "UPLOAD_FOLDER"
        ],
        unique_filename
    )


    try:

        file.save(
            local_path
        )


        # -------------------------------------------------
        # UPLOAD TO GEMINI FILES API
        # -------------------------------------------------

        uploaded_file = (
            client.files.upload(
                file=local_path
            )
        )


        # -------------------------------------------------
        # REMOVE LOCAL COPY
        # -------------------------------------------------

        try:

            os.remove(
                local_path
            )

        except OSError:

            pass


        # -------------------------------------------------
        # RETURN GEMINI FILE INFORMATION
        # -------------------------------------------------

        return jsonify({

            "message":
                "PDF uploaded successfully.",

            "filename":
                original_filename,

            "file_name":
                uploaded_file.name,

            "file_uri":
                uploaded_file.uri,

            "mime_type":
                uploaded_file.mime_type

        }), 200


    except Exception as error:

        print(
            "PDF UPLOAD ERROR:",
            error
        )


        # Try to clean up local file
        try:

            if os.path.exists(
                local_path
            ):

                os.remove(
                    local_path
                )

        except OSError:

            pass


        return jsonify({

            "error":
                "Could not upload the PDF."

        }), 500


# =========================================================
# PDF QUESTION & ANSWER API
# =========================================================

@app.route(
    "/api/pdf-chat",
    methods=["POST"]
)
def pdf_chat():

    data = request.get_json(
        silent=True
    )


    if not data:

        return jsonify({
            "error":
                "Invalid request."
        }), 400


    question = data.get(
        "question",
        ""
    ).strip()


    file_name = data.get(
        "file_name",
        ""
    ).strip()


    # -----------------------------------------------------
    # VALIDATE QUESTION
    # -----------------------------------------------------

    if not question:

        return jsonify({
            "error":
                "Question cannot be empty."
        }), 400


    # -----------------------------------------------------
    # VALIDATE PDF
    # -----------------------------------------------------

    if not file_name:

        return jsonify({
            "error":
                "Please upload a PDF first."
        }), 400


    try:

        # -------------------------------------------------
        # GET GEMINI FILE
        # -------------------------------------------------

        pdf_file = (
            client.files.get(
                name=file_name
            )
        )


        # -------------------------------------------------
        # ASK QUESTION ABOUT PDF
        # -------------------------------------------------

        prompt = f"""
You are Nexus AI, a helpful student
assistant.

The student has uploaded a PDF document.

Use the uploaded PDF as the primary
source for answering the question.

Student question:

{question}

Important rules:

1. Answer using information from the PDF.

2. Do not invent facts that are not
   supported by the PDF.

3. If the answer cannot be found or
   reasonably determined from the PDF,
   say that the information is not
   available in the document.

4. Explain the answer clearly and in
   student-friendly language.

5. If the question requires reasoning,
   explain the reasoning step by step.

6. When possible, mention the relevant
   page, section, heading, or concept
   from the PDF.

7. If the student asks for a summary,
   summarize the PDF accurately.

8. If the student asks for questions,
   quizzes, notes, flashcards, or
   explanations, create them from the
   uploaded PDF.
"""


        response = (
            client.models.generate_content(

                model="gemini-3.6-flash",

                contents=[
                    prompt,
                    pdf_file
                ],

                config=types.GenerateContentConfig(

                    system_instruction=(
                        "You are Nexus AI, a "
                        "student-focused PDF "
                        "question answering "
                        "assistant. "
                        "Use the uploaded PDF "
                        "as the main source."
                    )

                )

            )
        )


        answer = response.text


        if not answer:

            return jsonify({
                "error":
                    "Nexus could not answer the question."
            }), 500


        return jsonify({

            "response":
                answer

        }), 200


    except Exception as error:

        print(
            "PDF CHAT ERROR:",
            error
        )


        return jsonify({

            "error":
                "Nexus could not process the PDF question."

        }), 500


# =========================================================
# PDF DOWNLOAD / FILE INFO IS NOT EXPOSED
# =========================================================
#
# The PDF itself is sent directly to Gemini.
# Users do not need direct access to the
# server's uploads folder.
#
# =========================================================


# =========================================================
# 413 ERROR — PDF TOO LARGE
# =========================================================

@app.errorhandler(
    413
)
def request_entity_too_large(error):

    return jsonify({

        "error":
            "PDF is too large. Maximum size is 50 MB."

    }), 413


# =========================================================
# GENERAL ERROR HANDLER
# =========================================================

@app.errorhandler(
    Exception
)
def handle_unexpected_error(error):

    print(
        "UNEXPECTED SERVER ERROR:",
        error
    )


    return jsonify({

        "error":
            "An unexpected server error occurred."

    }), 500


# =========================================================
# START SERVER
# =========================================================

if __name__ == "__main__":

    print(
        "================================="
    )

    print(
        "Nexus AI server starting..."
    )

    print(
        "Frontend:",
        "http://127.0.0.1:8080"
    )

    print(
        "Backend:",
        "http://127.0.0.1:5000"
    )

    print(
        "Normal Chat:",
        "http://127.0.0.1:5000/api/chat"
    )

    print(
        "PDF Upload:",
        "http://127.0.0.1:5000/api/upload-pdf"
    )

    print(
        "PDF Q&A:",
        "http://127.0.0.1:5000/api/pdf-chat"
    )

    print(
        "================================="
    )


    app.run(

        host="127.0.0.1",

        port=5000,

        debug=True

    )

