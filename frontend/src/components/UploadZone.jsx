import React, { useCallback, useState } from 'react';

export default function UploadZone({ onFileSelect }) {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            onFileSelect(files[0]);
        }
    };

    const handleChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
        w-full max-w-2xl mx-auto h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300
        ${isDragOver
                    ? 'border-medical-blue-500 bg-medical-blue-500/10 scale-[1.02]'
                    : 'border-slate-700 hover:border-medical-blue-400 bg-slate-900/50 hover:bg-slate-900'}
      `}
        >
            <input
                type="file"
                id="file-upload"
                className="hidden"
                accept="image/*"
                onChange={handleChange}
            />
            <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
                <div className={`p-4 rounded-full mb-4 bg-slate-800 transition-colors ${isDragOver ? 'bg-medical-blue-500/20' : ''}`}>
                    {/* Upload Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-10 h-10 ${isDragOver ? 'text-medical-blue-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                </div>
                <p className="text-xl font-medium text-slate-200">
                    {isDragOver ? 'Drop X-Ray Here' : 'Upload Chest X-Ray'}
                </p>
                <p className="text-sm text-slate-500 mt-2">
                    Drag & drop or click to browse
                </p>
                <p className="text-xs text-slate-600 mt-1">
                    Supports JPEG, PNG
                </p>
            </label>
        </div>
    );
}
