import { useState } from 'react';
import { Upload, FileCode, Loader2 } from 'lucide-react';

export default function ModelUploader({ onUploadComplete, disabled }) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const processFile = async (file) => {
    if (!file) return;
    if (!file.name.endsWith('.pth') && !file.name.endsWith('.keras') && !file.name.endsWith('.h5')) {
      onUploadComplete(null, { message: 'Invalid file type. Please upload a .pth or .keras file.' });
      return;
    }
    setFileName(file.name);
    setIsUploading(true);

    const formData = new FormData();
    formData.append('model_file', file);

    try {
      const response = await fetch('http://localhost:8000/api/v1/scan', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      onUploadComplete(data, null);
    } catch (error) {
      onUploadComplete(null, error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div 
        className={`card-inner relative border-2 border-dashed transition-all duration-300 rounded-2xl flex flex-col items-center justify-center p-12 text-center
          ${isDragging ? 'border-blue-500 bg-blue-500/5' : 'border-surface-3 hover:border-surface-3/80 hover:bg-surface-1/50'}
          ${disabled || isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
        onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag}
        onDrop={(e) => {
          handleDrag(e);
          if (!disabled && !isUploading) processFile(e.dataTransfer.files[0]);
        }}
        onClick={() => {
          if (!disabled && !isUploading) document.getElementById('file-upload').click();
        }}
      >
        <input 
          id="file-upload" type="file" className="hidden" 
          accept=".pth,.keras,.h5" 
          onChange={(e) => processFile(e.target.files[0])} 
        />
        
        {isUploading ? (
          <div className="flex flex-col items-center animate-pulse">
            <Loader2 className="animate-spin text-blue-500 mb-4" size={40} />
            <p className="text-white font-medium">Uploading Model...</p>
            <p className="text-sm text-gray-400 mt-2">{fileName}</p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="bg-surface-2 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
              <Upload className="text-gray-400" size={32} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Drag & Drop Model File</h3>
            <p className="text-sm text-gray-400 mb-6 max-w-sm">
              Upload your compiled PyTorch (.pth) or Keras (.keras) model for backdoor analysis.
            </p>
            <button className="bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 px-6 rounded-lg transition-colors border border-blue-500/50 flex items-center gap-2 shadow-lg shadow-blue-500/20">
              <FileCode size={18} />
              Select File
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
