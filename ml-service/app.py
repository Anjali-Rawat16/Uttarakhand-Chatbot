
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
from pathlib import Path

app = Flask(__name__)
CORS(app)

# Load the trained ML model
MODEL_PATH = Path(__file__).with_name("intent_model.joblib")
model = joblib.load(MODEL_PATH)

@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "running",
        "message": "Uttarakhand Tourist Chatbot ML Service is working"
    })

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True) or {}
    user_text = data.get("text", "").strip()

    if not user_text:
        return jsonify({
            "success": False,
            "error": "Please enter a message"
        }), 400

    intent = model.predict([user_text])[0]

    scores = model.predict_proba([user_text])[0]
    confidence = float(max(scores))

    return jsonify({
        "success": True,
        "input": user_text,
        "intent": intent,
        "confidence_score": round(confidence, 3)
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000, debug=True)
