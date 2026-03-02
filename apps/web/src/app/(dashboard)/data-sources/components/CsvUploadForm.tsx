'use client';

import React, { useRef, useState } from 'react';
import { UploadCloud, Trash2 } from 'lucide-react';
import { useCreateDataSource, useUploadCsv } from '@/features/datasources';

interface UploadedFile {
  file: File;
  name: string;
}

export default function CsvUploadForm({ onSuccess }: { onSuccess?: () => void }) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const createDataSource = useCreateDataSource();
  const uploadCsv = useUploadCsv();

  const [connectionName, setConnectionName] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [error, setError] = useState<string | null>(null);

  const card = 'border border-gray-200 rounded-xl px-4 py-3';
  const input =
    'border border-green-400 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-100 transition-all';

  const handleBrowse = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    const next: UploadedFile[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.name.toLowerCase().endsWith('.csv')) {
        next.push({ file, name: file.name });
      }
    }
    setUploadedFiles((prev) => [...prev, ...next]);
    e.target.value = '';
  };

  const removeUploaded = (name: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.name !== name));
  };

  const isSubmitting = createDataSource.isPending || uploadCsv.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const name = connectionName.trim();
    if (!name || name.length < 3) {
      setError('Connection name must be at least 3 characters.');
      return;
    }
    try {
      const created = await createDataSource.mutateAsync({
        name,
        type: 'CSV',
        config: {},
      });
      const id = (created as { id?: string }).id;
      if (id && uploadedFiles.length > 0) {
        await uploadCsv.mutateAsync({ id, files: uploadedFiles.map((u) => u.file) });
      }
      onSuccess?.();
    } catch (err) {
      setError((err as Error)?.message ?? 'Failed to create data source');
    }
  };

  return (
    <div className="max-w-2xl px-2 pb-3">
      <form className="space-y-2" onSubmit={handleSubmit}>
        {/* Connection Name */}
        <div className={card}>
          <label className="font-medium text-gray-800">Connection Name</label>
          <input
            className={`${input} mt-1 w-full`}
            placeholder="Costumers List 2024"
            value={connectionName}
            onChange={(e) => setConnectionName(e.target.value)}
          />
        </div>

        {/* Upload Section */}
        <div className={card}>
          <h3 className="font-semibold text-lg text-gray-800 mb-3">Upload</h3>

          {/* Dropzone */}
          <div className="border-2 border-dashed border-green-400 bg-green-50 rounded-xl py-10 flex flex-col items-center gap-2 text-center">
            <UploadCloud className="w-10 h-10 text-green-600" />
            <p className="text-sm font-medium">
              Drag & drop files or{' '}
              <span onClick={handleBrowse} className="text-green-700 underline cursor-pointer">
                Browse
              </span>
            </p>
            <p className="text-xs text-gray-500">CSV file</p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              multiple
              hidden
              onChange={handleFileChange}
            />
          </div>

          {/* Uploaded */}
          {uploadedFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-medium text-gray-700">Uploaded</p>

              {uploadedFiles.map((u) => (
                <div
                  key={u.name}
                  className="border border-green-400 rounded-lg px-3 py-2 flex items-center justify-between"
                >
                  <span className="text-sm">{u.name}</span>
                  <Trash2
                    onClick={() => removeUploaded(u.name)}
                    className="w-4 h-4 text-red-400 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        {/* Footer */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => onSuccess?.()}
            className="px-10 py-2 border border-red-400 text-red-500 rounded-lg hover:bg-red-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-12 py-2 bg-green-500 text-white rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {isSubmitting ? 'Connecting...' : 'Connect'}
          </button>
        </div>
      </form>
    </div>
  );
}
