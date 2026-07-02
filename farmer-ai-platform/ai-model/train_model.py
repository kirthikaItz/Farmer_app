import pandas as pd
import pickle

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

# -----------------------------
# Load Dataset
# -----------------------------
data = pd.read_csv("crop_dataset.csv")

print("Dataset Loaded Successfully")
print(data.head())

# -----------------------------
# Features
# -----------------------------
X = data[
    [
        "N",
        "P",
        "K",
        "temperature",
        "humidity",
        "ph",
        "rainfall",
        "soil_type"
    ]
]

# -----------------------------
# Target
# -----------------------------
y = data["label"]

# -----------------------------
# Split Dataset
# -----------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# -----------------------------
# Train Model
# -----------------------------
model = RandomForestClassifier(
    n_estimators=300,
    random_state=42
)

model.fit(X_train, y_train)

# -----------------------------
# Test Accuracy
# -----------------------------
prediction = model.predict(X_test)

accuracy = accuracy_score(y_test, prediction)

print("Model Accuracy:", round(accuracy * 100, 2), "%")

# -----------------------------
# Save Model
# -----------------------------
pickle.dump(
    model,
    open("crop_model.pkl", "wb")
)

print("crop_model.pkl saved successfully.")