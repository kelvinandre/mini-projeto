from flask import Flask, request, jsonify
from flask_cors import CORS


app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return "Bem-vindo ao conversor de temperatura!"

@app.route("/celsius_to_fahrenheit", methods=["GET"])
def celsius_to_fahrenheit():
    celsius = float(request.args.get("celsius", 0))
    fahrenheit = (celsius * 9/5) + 32
    return jsonify({"celsius": celsius, "fahrenheit": fahrenheit})

@app.route("/fahrenheit_to_celsius", methods=["GET"])
def fahrenheit_to_celsius():
    fahrenheit = float(request.args.get("fahrenheit", 0))
    celsius = (fahrenheit - 32) * 5/9
    return jsonify({"fahrenheit": fahrenheit, "celsius": celsius})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
