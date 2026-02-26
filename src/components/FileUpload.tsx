import React, { useState, useRef } from 'react';
import { Upload, X, FileImage, CheckCircle, Loader2 } from 'lucide-react';

interface FileUploadProps {
    onUploadSuccess: (url: string) => void;
    label: string;
    currentValue?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onUploadSuccess, label, currentValue }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState<string | null>(currentValue || null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragging(true);
        } else if (e.type === 'dragleave') {
            setIsDragging(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            uploadFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            uploadFile(e.target.files[0]);
        }
    };

    const uploadFile = async (file: File) => {
        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('http://localhost:3001/api/upload', {
                method: 'POST',
                body: formData,
            });
            const data = await response.json();
            if (data.url) {
                setPreview(data.url);
                onUploadSuccess(data.url);
            }
        } catch (error) {
            console.error('Upload failed:', error);
        } finally {
            setUploading(false);
        }
    };

    const removeFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setPreview(null);
        onUploadSuccess('');
    };

    return (
        <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</label>

            <div
                onClick={() => fileInputRef.current?.click()}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`
          relative border-2 border-dashed rounded-2xl p-6 transition-all cursor-pointer flex flex-col items-center justify-center gap-3
          ${isDragging ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'}
          ${preview ? 'border-indigo-500/30' : ''}
        `}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    className="hidden"
                    accept="image/*"
                />

                {uploading ? (
                    <div className="flex flex-col items-center gap-2 py-4">
                        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Yükleniyor...</span>
                    </div>
                ) : preview ? (
                    <div className="relative group w-full flex flex-col items-center gap-3">
                        <div className="w-24 h-24 rounded-xl overflow-hidden bg-black/40 border border-white/10">
                            <img src={`http://localhost:3001${preview}`} alt="Preview" className="w-full h-full object-contain" />
                        </div>
                        <div className="flex items-center gap-2 text-emerald-400">
                            <CheckCircle size={14} />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Hazır</span>
                        </div>
                        <button
                            onClick={removeFile}
                            className="absolute -top-4 -right-4 p-2 bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-white rounded-full transition-all border border-red-500/20"
                        >
                            <X size={14} />
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="p-3 bg-white/5 rounded-xl text-slate-400 group-hover:text-white transition-colors">
                            <Upload size={24} />
                        </div>
                        <div className="text-center">
                            <p className="text-xs text-white font-medium mb-1">Görsel Seç veya Sürükle</p>
                            <p className="text-[10px] text-slate-500 font-light italic">PNG, JPG, SVG (Max 5MB)</p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
