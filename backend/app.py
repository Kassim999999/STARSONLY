from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import json

app = Flask(__name__)
CORS(app)  # allow frontend (React) to connect

# Folder to store images
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Products file (temporary storage)
PRODUCTS_FILE = "products.json"

# Load products
def load_products():
    if os.path.exists(PRODUCTS_FILE):
        with open(PRODUCTS_FILE) as f:
            return json.load(f)
    return []

# Save products
def save_products(products):
    with open(PRODUCTS_FILE, "w") as f:
        json.dump(products, f, indent=2)

# === Routes ===

@app.route("/api/products", methods=["GET"])
def get_products():
    return jsonify(load_products())

@app.route("/api/products", methods=["POST"])
def add_product():
    print("==== DEBUG ====")
    print("Form data:", request.form)
    print("Files:", request.files)

    name = request.form.get("name")
    price = request.form.get("price")
    image = request.files.get("image")

    if not name or not price or not image:
        return jsonify({"error": "Missing fields"}), 400

    # Save image
    filename = image.filename
    path = os.path.join(UPLOAD_FOLDER, filename)
    image.save(path)

    # Save product
    products = load_products()
    new_product = {
        "id": len(products) + 1,
        "name": name,
        "price": float(price),
        "image": f"/uploads/{filename}"
    }
    products.append(new_product)
    save_products(products)

    return jsonify(new_product), 201


# Serve images
@app.route("/uploads/<path:filename>")
def uploaded_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)


if __name__ == "__main__":
    app.run(port=5000, debug=True)
