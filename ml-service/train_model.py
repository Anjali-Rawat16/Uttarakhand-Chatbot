
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, classification_report

# Load dataset
data = pd.read_csv("dataset.csv")

# Check dataset
if not {"text", "intent"}.issubset(data.columns):
    raise ValueError("CSV must contain text and intent columns.")

data = data.dropna(subset=["text", "intent"])
data["text"] = data["text"].astype(str)
data["intent"] = data["intent"].astype(str)

X = data["text"]
y = data["intent"]

# Split data for testing
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

# Create and evaluate ML model
model = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2))),
    ("classifier", MultinomialNB(alpha=0.3))
])

model.fit(X_train, y_train)

predictions = model.predict(X_test)

print("\nModel Accuracy:", accuracy_score(y_test, predictions))
print("\nClassification Report:")
print(classification_report(y_test, predictions, zero_division=0))

# Train final model using the complete dataset
final_model = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2))),
    ("classifier", MultinomialNB(alpha=0.3))
])

final_model.fit(X, y)

# Save trained model
joblib.dump(final_model, "intent_model.joblib")

print("\nModel trained and saved successfully!")
print("Saved file: intent_model.joblib")
