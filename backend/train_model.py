import pandas as pd
import joblib
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
import warnings
import os

warnings.filterwarnings('ignore')

def train_and_save_model():
    print("Loading data...")
    try:
        df = pd.read_csv("../Copy of zudio retail dataset.csv")
    except FileNotFoundError:
        print("Error: Dataset 'Copy of zudio retail dataset.csv' not found.")
        return

    # User's form takes features: Date, Store, Category, etc.
    # The dataset contains: ['Store', 'category', 'clothing_type', 'quantity', 'price', 'sales_profit']
    
    # We will predict 'sales_profit' using:
    # 'Store'
    # 'category'
    # 'clothing_type'
    # 'quantity'
    # 'price'
    
    features = ['Store', 'category', 'clothing_type', 'quantity', 'price']
    target = 'sales_profit'

    # Filter out missing values in selected columns
    df = df.dropna(subset=features + [target])

    X = df[features]
    y = df[target]

    print("Building and training pipeline...")

    # Preprocessing
    categorical_features = ['Store', 'category', 'clothing_type']
    numeric_features = ['quantity', 'price']

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ])

    # Model Pipeline
    model = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('regressor', LinearRegression())
    ])

    model.fit(X, y)
    
    print(f"Model trained successfully! R2 score (training): {model.score(X, y):.4f}")

    # Create model directory if it doesn't exist
    if not os.path.exists('app/model'):
        os.makedirs('app/model')
    
    model_path = 'app/model/model.pkl'
    joblib.dump(model, model_path)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    train_and_save_model()
