import pandas as pd
import joblib
import os
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler

# Sample dataset
data = pd.DataFrame({
    "number_of_donations": [1, 3, 5, 10, 2, 8, 4, 6, 7, 9],
    "months_since_first_donation": [2, 12, 24, 36, 6, 30, 18, 20, 22, 28],
    "pints_donated": [1, 3, 5, 10, 2, 8, 4, 6, 7, 9],
    "available": [1, 1, 1, 1, 0, 1, 0, 1, 1, 1]
})

X = data[[
    "number_of_donations",
    "months_since_first_donation",
    "pints_donated"
]]

y = data["available"]

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

model = LogisticRegression()
model.fit(X_scaled, y)

os.makedirs("model", exist_ok=True)

joblib.dump(model, "model/donor_model.pkl")
joblib.dump(scaler, "model/scaler.pkl")

print("✅ Model and scaler saved successfully!")
