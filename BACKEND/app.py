import torch
import torch.nn.functional as F
from torch_geometric.nn import GCNConv
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from asgiref.wsgi import WsgiToAsgi
import pandas as pd
from io import StringIO
import joblib
import numpy as np
import os

# ✅ FastAPI app setup
app = FastAPI(title="Fraud Detection API (GCN Model)")

# ✅ Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model", "modell.pt")
ENCODER_PATH = os.path.join(BASE_DIR, "model", "encoder.pkl")
SCALER_PATH = os.path.join(BASE_DIR, "model", "scalers.pkl")

# ✅ Feature columns (same as training)
FEATURE_COLS = [
    'TransactionAmt', 'TransactionDT', 'ProductCD',
    'card1', 'card2', 'card3', 'card4', 'card5', 'card6',
    'addr1', 'addr2', 'P_emaildomain', 'R_emaildomain',
    'DeviceType', 'DeviceInfo'
]

# ✅ Define GCN model
class GCN(torch.nn.Module):
    def __init__(self, num_features, hidden_channels=64, dropout=0.3):
        super().__init__()
        self.conv1 = GCNConv(num_features, hidden_channels)
        self.conv2 = GCNConv(hidden_channels, hidden_channels)
        self.conv3 = GCNConv(hidden_channels, 2)
        self.dropout = dropout

    def forward(self, data):
        x, edge_index = data.x, data.edge_index
        x = self.conv1(x, edge_index)
        x = F.relu(x)
        x = F.dropout(x, p=self.dropout, training=self.training)
        x = self.conv2(x, edge_index)
        x = F.relu(x)
        x = F.dropout(x, p=self.dropout, training=self.training)
        x = self.conv3(x, edge_index)
        return F.log_softmax(x, dim=1)

# ✅ Load model + encoders/scalers safely
try:
    label_encoders = joblib.load(ENCODER_PATH)
    scalers = joblib.load(SCALER_PATH)
    model = GCN(num_features=len(FEATURE_COLS))
    state_dict = torch.load(MODEL_PATH, map_location=torch.device("cpu"))
    model.load_state_dict(state_dict)
    model.eval()
    print("✅ Model, encoder, and scaler loaded successfully!")
except Exception as e:
    print("❌ Error loading model or preprocessing files:", e)
    model, label_encoders, scalers = None, None, None

# ✅ Predict CSV route
@app.post("/predict_csv")
async def predict_csv(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        df = pd.read_csv(StringIO(contents.decode("utf-8")))
        df.columns = df.columns.str.strip()

        # Ensure all columns exist
        for col in FEATURE_COLS:
            if col not in df.columns:
                df[col] = 0

        df = df[FEATURE_COLS].copy()

        # Encode categorical columns safely
        cat_cols = ['ProductCD', 'card4', 'card6', 'DeviceType', 'DeviceInfo', 'P_emaildomain', 'R_emaildomain']
        for col in cat_cols:
            if col in label_encoders:
                le = label_encoders[col]
                df[col] = df[col].astype(str)
                unseen = set(df[col].unique()) - set(le.classes_)
                if unseen:
                    le_classes = np.append(le.classes_, list(unseen))
                    le.classes_ = le_classes
                df[col] = le.transform(df[col])

        # Scale numeric columns safely
        num_cols = ['TransactionAmt', 'TransactionDT', 'addr1', 'addr2', 'card1', 'card2', 'card3', 'card5']
        for col in num_cols:
            if col in scalers:
                sc = scalers[col]
                df[col] = df[col].fillna(0)
                df[col] = sc.transform(df[[col]])

        # Convert to tensor (GNN input)
        from torch_geometric.data import Data
        edge_index = torch.tensor([[], []], dtype=torch.long)
        x = torch.tensor(df.values, dtype=torch.float)
        data = Data(x=x, edge_index=edge_index)

        # Predict
        with torch.no_grad():
            preds = model(data)
            probs = torch.exp(preds)[:, 1].numpy()

        # Prepare result
        results = [
            {"prediction": "Fraud" if p > 0.5 else "Not Fraud", "confidence": float(p)}
            for p in probs
        ]

        return {"results": results}

    except Exception as e:
        return {"error": str(e)}

# ✅ Run with Uvicorn ASGI
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)