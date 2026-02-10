from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Home page
@app.route("/")
def home():
    return render_template("Index.html")


# Contact form API
@app.route("/contact", methods=["POST"])
def contact():
    data = request.json

    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    print(f"New message -> {name} | {email} | {message}")

    return jsonify({"status": "Message received successfully!"})


if __name__ == "__main__":
    app.run(debug=True)
