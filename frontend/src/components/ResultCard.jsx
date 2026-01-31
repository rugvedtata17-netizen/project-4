import React from 'react';

export default function ResultCard({ result, originalImage, onReset }) {
    if (!result) return null;

    const isNormal = result.class === 'Normal';
    const confidencePercent = (result.confidence * 100).toFixed(1);

    // Dynamic color based on diagnosis
    const statusColor = isNormal ? 'text-safe-green' : 'text-alert-red';
    const borderColor = isNormal ? 'border-safe-green/20' : 'border-alert-red/20';
    const title = isNormal ? 'Healthy Lung Detected' : `Warning: ${result.class} Detected`;

    return (
        <div className="w-full max-w-4xl mx-auto animate-fade-in-up">
            <div className={`bg-slate-900/80 backdrop-blur-xl border ${borderColor} rounded-3xl overflow-hidden shadow-2xl`}>

                {/* Header */}
                <div className={`p-6 border-b border-slate-800 flex justify-between items-center bg-gradient-to-r ${isNormal ? 'from-green-900/10 to-transparent' : 'from-red-900/10 to-transparent'}`}>
                    <div>
                        <h2 className={`text-2xl font-bold ${statusColor}`}>{title}</h2>
                        <p className="text-slate-400 text-sm mt-1">AI Confidence: <span className="text-white font-mono">{confidencePercent}%</span></p>
                    </div>
                    <button
                        onClick={onReset}
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm transition-colors"
                    >
                        Analyze New Image
                    </button>
                </div>

                {/* Content Grid */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Original */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-slate-300 font-medium">Original X-Ray</h3>
                        </div>
                        <div className="aspect-[4/5] bg-black rounded-xl overflow-hidden relative shadow-inner border border-slate-800">
                            <img src={originalImage} alt="Original" className="w-full h-full object-contain" />
                        </div>
                    </div>

                    {/* Heatmap / Grad-CAM */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-white font-medium flex items-center gap-2">
                                AI Analysis
                                {!isNormal && <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/20">Infected Area Highlighted</span>}
                            </h3>
                        </div>
                        <div className="aspect-[4/5] bg-black rounded-xl overflow-hidden relative shadow-inner border border-slate-800">
                            {result.heatmap ? (
                                <img src={`data:image/jpeg;base64,${result.heatmap}`} alt="Heatmap" className="w-full h-full object-contain" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-600">
                                    Topological map unavailable
                                </div>
                            )}
                        </div>
                    </div>

                </div>

                {/* Footer info */}
                <div className="px-6 py-4 bg-slate-950/50 border-t border-slate-800 text-xs text-slate-500 text-center">
                    Disclaimer: This AI tool is a second opinion aid and should not replace professional medical diagnosis.
                </div>
            </div>
        </div>
    );
}
