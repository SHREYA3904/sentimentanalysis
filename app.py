from flask import Flask, render_template, request, jsonify
from transformers import pipeline

app = Flask(__name__)

classifier = pipeline(
    "text-classification",
    model="cardiffnlp/twitter-roberta-base-sentiment-latest"
)

label_map = {

    "positive": "Positive",

    "neutral": "Neutral",

    "negative": "Negative"
}

positive_count = 0
negative_count = 0
neutral_count = 0

@app.route("/")
def home():

    return render_template(
        "index.html"
    )

@app.route("/predict", methods=["POST"])
def predict():

    global positive_count
    global negative_count
    global neutral_count

    data = request.get_json()

    text = data["text"]

    result = classifier(text)[0]

    sentiment = label_map[
        result["label"].lower()
    ]

    score = round(
        result["score"] * 100,
        2
    )

    if sentiment == "Positive":

        positive_count += 1

    elif sentiment == "Negative":

        negative_count += 1

    else:

        neutral_count += 1

    return jsonify({

    "sentiment": sentiment,

    "score": score,

    "positive":
    score if sentiment == "Positive" else 0,

    "negative":
    score if sentiment == "Negative" else 0,

    "neutral":
    score if sentiment == "Neutral" else 0,
    "angry":
    score if sentiment == "Angry" else 0
    
})

        

if __name__ == "__main__":

    app.run(debug=True)