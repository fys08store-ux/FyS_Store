'use client';
import { useState, useCallback } from 'react';
import { Upload, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ImageUploader({ 
  onImagesUploaded, 
  maxImages = 5,
  productId 
}) {
  const [uploading, setUploading] = useState(false);
  const [previews, setPreviews] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);

  // Handle drag events
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  // Handle drop
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  }, []);

  // Handle file input change
  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
  };

  // Process files
  const handleFiles = (files) => {
    // Filtrar solo imágenes
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length === 0) {
      setUploadStatus({ type: 'error', message: 'Solo se permiten imágenes' });
      return;
    }

    if (previews.length + imageFiles.length > maxImages) {
      setUploadStatus({ 
        type: 'error', 
        message: `Máximo ${maxImages} imágenes permitidas` 
      });
      return;
    }

    // Crear previews
    const newPreviews = imageFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
    }));

    setPreviews(prev => [...prev, ...newPreviews]);
    setUploadStatus(null);
  };

  // Remove preview
  const removePreview = (index) => {
    setPreviews(prev => {
      const newPreviews = [...prev];
      URL.revokeObjectURL(newPreviews[index].preview);
      newPreviews.splice(index, 1);
      return newPreviews;
    });
  };

  // Upload images
  const uploadImages = async () => {
    if (previews.length === 0) return;

    setUploading(true);
    setUploadStatus({ type: 'loading', message: 'Subiendo imágenes...' });

    try {
      const formData = new FormData();
      previews.forEach((preview, index) => {
        formData.append(`image${index}`, preview.file);
      });
      
      if (productId) {
        formData.append('product_id', productId);
      }

      const response = await fetch('/api/admin/upload-images', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        setUploadStatus({ 
          type: 'success', 
          message: `${previews.length} imagen(es) subidas exitosamente` 
        });
        
        // Limpiar previews
        previews.forEach(preview => URL.revokeObjectURL(preview.preview));
        setPreviews([]);
        
        // Callback con las URLs
        if (onImagesUploaded) {
          onImagesUploaded(data.images);
        }
      } else {
        throw new Error(data.error || 'Error al subir imágenes');
      }
    } catch (error) {
      setUploadStatus({ 
        type: 'error', 
        message: error.message || 'Error al subir imágenes' 
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-8 transition-all ${
          dragActive 
            ? 'border-indigo-600 bg-indigo-50' 
            : 'border-gray-300 hover:border-indigo-400'
        }`}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={uploading}
        />

        <div className="text-center">
          <div 
            className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-4 transition-transform duration-300"
            style={{transform: dragActive ? 'translateY(-10px)' : 'translateY(0)'}}
          >
            <Upload className="w-8 h-8 text-indigo-600" />
          </div>
          
          <h3 className="text-lg font-semibold mb-2">
            {dragActive ? '¡Suelta las imágenes aquí!' : 'Sube tus imágenes'}
          </h3>
          
          <p className="text-sm text-gray-600 mb-2">
            Arrastra y suelta o haz click para seleccionar
          </p>
          
          <p className="text-xs text-gray-500">
            PNG, JPG, GIF hasta 10MB · Máximo {maxImages} imágenes
          </p>
        </div>
      </div>

      {/* Previews */}
      {previews.length > 0 && (
        <div className="space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-900">
              {previews.length} imagen(es) seleccionadas
            </h4>
            <button
              onClick={uploadImages}
              disabled={uploading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Subiendo...
                </>
              ) : (
                'Subir Imágenes'
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {previews.map((preview, index) => (
              <div
                key={index}
                className="relative group animate-fade-in-up"
                style={{animationDelay: `${index * 0.05}s`}}
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={preview.preview}
                    alt={preview.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <button
                  onClick={() => removePreview(index)}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="mt-2">
                  <p className="text-xs text-gray-600 truncate">{preview.name}</p>
                  <p className="text-xs text-gray-400">{preview.size}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Status Messages */}
      {uploadStatus && (
        <div className={`flex items-center gap-3 p-4 rounded-xl animate-fade-in-down ${
          uploadStatus.type === 'success' ? 'bg-green-50 text-green-800' :
          uploadStatus.type === 'error' ? 'bg-red-50 text-red-800' :
          'bg-blue-50 text-blue-800'
        }`}>
          {uploadStatus.type === 'success' && <CheckCircle2 className="w-5 h-5" />}
          {uploadStatus.type === 'error' && <AlertCircle className="w-5 h-5" />}
          {uploadStatus.type === 'loading' && <Loader2 className="w-5 h-5 animate-spin" />}
          <p className="font-medium">{uploadStatus.message}</p>
        </div>
      )}
    </div>
  );
}
