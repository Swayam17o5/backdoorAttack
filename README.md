# Backdoor Verification Scanner

A research/demo prototype for examining image-classification models with CIFAR-10 softmax-margin and z-score analysis. It is not a production security product, and its verdicts and reported attack-success metrics are not a security guarantee. Some scanner responses are demonstration placeholders.

## Defensive-only snapshot

This repository contains the scanner API and its web interface. Backdoor-generation and attack-evaluation scripts, model checkpoints, datasets, local Python environments, and installed frontend dependencies are intentionally excluded.

The PyTorch loader accepts state-dictionary checkpoints only and uses PyTorch's restricted weights-only loading. Do not upload models you do not trust; run the prototype locally.

## Run locally

### Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```powershell
cd frontend
npm ci
npm run dev
```

The frontend expects the API at `http://localhost:8000`. The first scan may download the CIFAR-10 test dataset.
