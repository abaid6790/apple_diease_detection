from flask import Flask, render_template, request
import tensorflow as tf
import numpy as np
from PIL import Image
import os
import uuid
app = Flask(__name__)
# Load model
model = tf.keras.models.load_model(
    "models/apple_disease_model.keras"
)
# Class names
classes = [
    "Blotch Apple",
    "Normal Apple",
    "Rot Apple",
    "Scab Apple"
]
IMG_SIZE = (128, 128)
UPLOAD_FOLDER = "static/uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
def predict_image(image_path):
    """
    Predict disease from image.
    """
    img = Image.open(image_path).convert("RGB")
    img = img.resize(IMG_SIZE)
    img_array = np.array(img, dtype=np.float32) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    prediction = model.predict(
        img_array,
        verbose=0
    )
    class_index = np.argmax(prediction)
    confidence = float(
        np.max(prediction)
    ) * 100
    return (
        classes[class_index],
        round(confidence, 2)
    )
@app.route("/", methods=["GET", "POST"])
def home():
    prediction = None
    confidence = None
    image_path = None
    if request.method == "POST":
        if "image" not in request.files:
            return render_template(
                "index.html",
                error="No file uploaded."
            )
        file = request.files["image"]
        if file.filename == "":
            return render_template(
                "index.html",
                error="Please select an image."
            )
        try:
            # Generate unique filename
            extension = os.path.splitext(
                file.filename
            )[1]
            filename = (
                f"{uuid.uuid4().hex}{extension}"
            )
            filepath = os.path.join(
                UPLOAD_FOLDER,
                filename
            )
            file.save(filepath)
            prediction, confidence = predict_image(
                filepath
            )
            image_path = filepath
        except Exception as e:
            return render_template(
                "index.html",
                error=f"Error: {str(e)}"
            )
    return render_template(
        "index.html",
        prediction=prediction,
        confidence=confidence,
        image_path=image_path
    )
if __name__ == "__main__":
    app.run(
        debug=True
    )