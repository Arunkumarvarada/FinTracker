import io
import pandas as pd
from fastapi import FastAPI, HTTPException, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from uuid import uuid4

app = FastAPI(title="Personal Finance API")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development; restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Models ---
class TransactionCreate(BaseModel):
    type: str # 'income' or 'expense'
    category: str
    amount: float
    date: str
    description: Optional[str] = None

class Transaction(TransactionCreate):
    id: str

class AssetCreate(BaseModel):
    name: str # e.g., 'AAPL', 'Bitcoin', 'Savings'
    symbol: Optional[str] = None
    type: str # e.g., 'stock', 'crypto', 'cash'
    value: float
    quantity: Optional[float] = None

class Asset(AssetCreate):
    id: str

# --- In-Memory DB ---
db_transactions: List[Transaction] = []
db_assets: List[Asset] = []

# --- Endpoints ---

@app.get("/")
def read_root():
    return {"message": "Welcome to the Personal Finance API"}

# Transactions
@app.get("/api/transactions", response_model=List[Transaction])
def get_transactions():
    return db_transactions

@app.post("/api/transactions", response_model=Transaction)
def create_transaction(tx: TransactionCreate):
    new_tx = Transaction(id=str(uuid4()), **tx.model_dump())
    db_transactions.append(new_tx)
    return new_tx

@app.delete("/api/transactions/{tx_id}")
def delete_transaction(tx_id: str):
    global db_transactions
    initial_len = len(db_transactions)
    db_transactions = [tx for tx in db_transactions if tx.id != tx_id]
    if len(db_transactions) == initial_len:
         raise HTTPException(status_code=404, detail="Transaction not found")
    return {"message": "Transaction deleted"}

# Portfolio Assets
@app.get("/api/assets", response_model=List[Asset])
def get_assets():
    return db_assets

@app.post("/api/assets", response_model=Asset)
def create_asset(asset: AssetCreate):
    new_asset = Asset(id=str(uuid4()), **asset.model_dump())
    db_assets.append(new_asset)
    return new_asset

@app.delete("/api/assets/{asset_id}")
def delete_asset(asset_id: str):
    global db_assets
    initial_len = len(db_assets)
    db_assets = [a for a in db_assets if a.id != asset_id]
    if len(db_assets) == initial_len:
         raise HTTPException(status_code=404, detail="Asset not found")
    return {"message": "Asset deleted"}

@app.post("/api/assets/upload")
async def upload_assets(file: UploadFile = File(...)):
    contents = await file.read()
    df = None
    
    try:
        if file.filename.endswith('.csv'):
            df = pd.read_csv(io.BytesIO(contents))
        elif file.filename.endswith(('.xls', '.xlsx')):
            df = pd.read_excel(io.BytesIO(contents))
        else:
            raise HTTPException(status_code=400, detail="Invalid file type. Only CSV or Excel allowed.")
        
        # Normalize column names (case-insensitive)
        df.columns = [c.strip().capitalize() for c in df.columns]
        
        required_cols = {'Name', 'Value'}
        if not required_cols.issubset(set(df.columns)):
            raise HTTPException(status_code=400, detail=f"Missing required columns. Found: {list(df.columns)}")
        
        new_assets = []
        for _, row in df.iterrows():
            asset_data = {
                "name": str(row['Name']),
                "symbol": str(row.get('Symbol', '')),
                "type": str(row.get('Type', 'stock')).lower(),
                "value": float(row['Value']),
                "quantity": float(row.get('Quantity', 1))
            }
            new_asset = Asset(id=str(uuid4()), **asset_data)
            new_assets.append(new_asset)
        
        db_assets.extend(new_assets)
        return {"message": f"Successfully imported {len(new_assets)} assets", "count": len(new_assets)}
        
    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=400, detail=f"Error parsing file: {str(e)}")
