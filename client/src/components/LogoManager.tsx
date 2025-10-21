import React, { useState } from 'react';
import { logosApi } from '../api/api';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';

export const LogoManager: React.FC = () => {
  const [uploading, setUploading] = useState(false);
  const { logos, addLogo, setLogos } = useStore();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('logo', file);
    formData.append('name', file.name);

    try {
      const response = await logosApi.upload(formData);
      addLogo(response.data);
      toast.success('Logo uploaded successfully!');
      e.target.value = ''; // Reset input
    } catch (error) {
      console.error('Error uploading logo:', error);
      toast.error('Failed to upload logo');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this logo?')) return;

    try {
      await logosApi.delete(id);
      setLogos(logos.filter(logo => logo.id !== id));
      toast.success('Logo deleted');
    } catch (error) {
      console.error('Error deleting logo:', error);
      toast.error('Failed to delete logo');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Logo Manager</h2>

      {/* Upload */}
      <div className="mb-6">
        <label className="block">
          <span className="sr-only">Choose logo file</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            disabled={uploading}
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded file:border-0
              file:text-sm file:font-semibold
              file:bg-primary-50 file:text-primary-700
              hover:file:bg-primary-100
              disabled:opacity-50"
          />
        </label>
        {uploading && (
          <p className="mt-2 text-sm text-gray-600">Uploading...</p>
        )}
      </div>

      {/* Logo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {logos.map((logo) => (
          <div key={logo.id} className="border rounded-lg p-3 relative group">
            <img
              src={logo.file_url}
              alt={logo.name}
              className="w-full h-24 object-contain mb-2"
            />
            <p className="text-sm text-gray-700 truncate" title={logo.name}>
              {logo.name}
            </p>
            <button
              onClick={() => handleDelete(logo.id)}
              className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {logos.length === 0 && !uploading && (
        <div className="text-center py-8 text-gray-500">
          <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p>No logos uploaded yet</p>
        </div>
      )}
    </div>
  );
};
