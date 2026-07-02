from flask import Flask, request, jsonify
import pickle
import numpy as np

app = Flask(__name__)

# -----------------------------
# Load Crop Recommendation Model
# -----------------------------
try:
    crop_model = pickle.load(open("crop_model.pkl", "rb"))
    print("Crop model loaded successfully.")
except Exception as e:
    print("Error loading crop model:", e)
    crop_model = None


@app.route("/")
def home():
    return "🌱 Farmer AI Crop Prediction API Running"


# ---------------------------------
# Crop Recommendation API
# ---------------------------------
@app.route("/predict", methods=["POST"])
def predict():

    try:

        if crop_model is None:
            return jsonify({
                "error": "Crop model not found."
            }), 500

        data = request.get_json()

        required_fields = [
            "N",
            "P",
            "K",
            "temperature",
            "humidity",
            "ph",
            "rainfall",
            "soil_type"
        ]

        for field in required_fields:
            if field not in data:
                return jsonify({
                    "error": f"Missing field: {field}"
                }), 400

        features = np.array([[
            float(data["N"]),
            float(data["P"]),
            float(data["K"]),
            float(data["temperature"]),
            float(data["humidity"]),
            float(data["ph"]),
            float(data["rainfall"]),
            float(data["soil_type"])
        ]])

        prediction = crop_model.predict(features)

        return jsonify({
            "prediction": str(prediction[0])
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)