import pandas as pd
import numpy as np
import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier

def main():
    # Load dataset
    data_path = '../reference_repo/data.csv'
    if not os.path.exists(data_path):
        print("Data file not found!")
        return

    df = pd.read_csv(data_path)
    
    # Preprocess
    # Drop ID column
    if 'ID' in df.columns:
        df = df.drop('ID', axis=1)
        
    # Map Diagnosis M=1, B=0
    df['Diagnosis'] = df['Diagnosis'].map({'M': 1, 'B': 0})
    
    X = df.drop('Diagnosis', axis=1)
    y = df['Diagnosis']
    
    # Save the feature columns for later reference
    feature_cols = X.columns.tolist()
    os.makedirs('models_pkl', exist_ok=True)
    joblib.dump(feature_cols, 'models_pkl/feature_columns.pkl')

    # Train test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Scale data
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    joblib.dump(scaler, 'models_pkl/scaler.pkl')
    
    # Train models
    models = {
        'Logistic_Regression': LogisticRegression(max_iter=10000),
        'KNN': KNeighborsClassifier(n_neighbors=5),
        'SVM': SVC(probability=True, random_state=42),
        'Decision_Tree': DecisionTreeClassifier(random_state=42),
        'Random_Forest': RandomForestClassifier(n_estimators=100, random_state=42)
    }
    
    for name, model in models.items():
        print(f"Training {name}...")
        model.fit(X_train_scaled, y_train)
        score = model.score(X_test_scaled, y_test)
        print(f"{name} Test Accuracy: {score:.4f}")
        joblib.dump(model, f'models_pkl/{name}.pkl')
        
    print("All models trained and saved successfully.")

if __name__ == "__main__":
    main()
