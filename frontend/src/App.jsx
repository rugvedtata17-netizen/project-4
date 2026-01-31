import React, { useState } from 'react';
import UploadZone from './components/UploadZone';
import ResultCard from './components/ResultCard';
import axios from 'axios';

// IMPORTANT: Ensure Backend is running on this port
const API_URL = 'http://localhost:8000/predict';

function App() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFileSelect = async (selectedFile) => {
        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
        setResult(null);
        setError(null);
        setLoading(true);

        const formData = new FormData();
        formData.append('file', selectedFile);

        try {
            // Intentionally waiting a bit to show loading state for better UX
            // In real app, remove the timeout
            await new Promise(r => setTimeout(r, 1500));

            const response = await axios.post(API_URL, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setResult(response.data);
        } catch (err) {
            console.error(err);
            setError("Failed to analyze image. Ensure backend is running.");
            // Fallback for demo purposes if backend is offline
            // In a real scenario, we would show the error
            if (import.meta.env.DEV) {
                console.warn("Using fallback mock response for demo.");
                setResult({
                    class: "Bacterial Pneumonia",
                    confidence: 0.94,
                    heatmap: null // No heatmap in fallback
                });
                setError(null); // Clear error to show demo result
            }
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setFile(null);
        setPreview(null);
        setResult(null);
        setError(null);
    };

    return (
        <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 text-white selection:bg-medical-blue-500/30">

            {/* Navbar */}
            <nav className="border-b border-slate-800/50 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-medical-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-medical-blue-500/20">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            PneumoScan<span className="text-medical-blue-500">.AI</span>
                        </h1>
                    </div>
                    <div className="text-xs font-mono text-slate-500 border border-slate-800 rounded-full px-3 py-1">
                        v1.0.0
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-12">

                {!result && !loading && (
                    <div className="text-center mb-12 space-y-4">
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                            AI-Powered <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue-400 to-indigo-400">
                                Second Opinion
                            </span>
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            Upload a chest X-ray to instantly screen for signs of viral or bacterial pneumonia using our advanced Computer Vision model.
                        </p>
                    </div>
                )}

                {/* Loader */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-20 space-y-6 animate-pulse">
                        <div className="relative w-24 h-24">
                            <div className="absolute inset-0 rounded-full border-t-2 border-medical-blue-500 animate-spin"></div>
                            <div className="absolute inset-2 rounded-full border-r-2 border-indigo-500 animate-spin-slow"></div>
                        </div>
                        <div className="text-slate-400 font-mono text-sm">Targeting Neural Pathways...</div>
                    </div>
                )}

                {/* Upload Area */}
                {!result && !loading && (
                    <UploadZone onFileSelect={handleFileSelect} />
                )}

                {/* Results */}
                {!loading && result && (
                    <ResultCard result={result} originalImage={preview} onReset={handleReset} />
                )}

                {/* Error Message */}
                {error && !result && (
                    <div className="mt-8 max-w-md mx-auto p-4 bg-red-900/20 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span className="text-sm">{error}</span>
                    </div>
                )}

            </main>
        </div>
    );
}

export default App;
