# Pneumonia Detection AI Solution

A complete AI-assisted diagnostic tool for detecting pneumonia from Chest X-Rays.

## Features
- **AI Model**: ResNet18-based classification (Normal, Bacterial Pneumonia, Viral Pneumonia).
- **Explainability**: Grad-CAM heatmaps showing the infected regions used for diagnosis.
- **Premium UI**: Modern React frontend with glassmorphism design.
- **Mock Mode**: Can run without a GPU or trained model for demonstration purposes.

## Prerequisites
- **Python 3.8+**
- **Node.js 16+**

## Setup & Running

### 1. Backend (FastAPI)
Run these commands in a terminal:

```bash
cd backend
# Install dependencies
pip install -r requirements.txt
# Run the server
python main.py
```
The server will start at `http://localhost:8000`.

### 2. Frontend (React)
Open a **new** terminal window and run:

```bash
cd frontend
# Install dependencies
npm install
# Run the development server
npm run dev
```
The UI will be available at `http://localhost:5173`.

## Usage
1. Open the UI.
2. Drag and drop a Chest X-Ray image.
3. View the diagnosis and the AI heatmap.

*Note: By default, the system runs in "Mock Mode" for testing. To use the real model, place your trained `pneumonia_resnet18.pth` in `backend/model/`.*
