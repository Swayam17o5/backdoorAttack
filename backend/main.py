"""
Backdoor Verification Scanner — FastAPI Backend
Simulates post-training backdoor detection using Softmax Margin + Z-Score.
"""

import asyncio
import os
import tempfile

from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from scanner import analyze_model

app = FastAPI(
    title="Backdoor Verification Scanner API",
    version="1.0.0",
    description="Post-training ML model backdoor detection API",
)

# ------------------------------------------------------------------
# CORS — allow React dev server on localhost:5173
# ------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ------------------------------------------------------------------
# POST /api/v1/scan — Accept model file, simulate processing
# ------------------------------------------------------------------
@app.post("/api/v1/scan")
async def scan_model(model_file: UploadFile = File(...)):
    """
    Accept a PyTorch .pth or Keras .keras model file via multipart upload.
    Run the dynamic anomaly detection pipeline and return the math-based security verdict.
    """
    filename = model_file.filename.lower() if model_file.filename else "model.pth"
    framework = "pytorch"
    if filename.endswith(".keras") or filename.endswith(".h5"):
        framework = "keras"
    
    ext = os.path.splitext(filename)[1]
    fd, temp_path = tempfile.mkstemp(suffix=ext)
    
    try:
        with os.fdopen(fd, 'wb') as f:
            content = await model_file.read()
            f.write(content)
        
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, analyze_model, temp_path, framework, filename)
        if isinstance(result, dict):
            result["filename"] = filename
        return result
    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)





# ------------------------------------------------------------------
# Health check
# ------------------------------------------------------------------
@app.get("/")
async def root():
    return {"status": "ok", "message": "Backdoor Verification Scanner API is running."}

@app.get("/api/v1/health")
async def health():
    return {"status": "ok"}
