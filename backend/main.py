from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from model.inference import PneumoniaSystem
import uvicorn

app = FastAPI(title="Pneumonia Detection API")

# Allow CORS for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI System (Auto-detects model or falls back to mock)
ai_system = PneumoniaSystem(mock_mode=False)

@app.get("/")
def read_root():
    return {"status": "online", "message": "Pneumonia Detection API is running"}

@app.post("/predict")
async def predict_pneumonia(file: UploadFile = File(...)):
    print(f"Received file: {file.filename}")
    image_bytes = await file.read()
    result = ai_system.predict(image_bytes)
    return result

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
