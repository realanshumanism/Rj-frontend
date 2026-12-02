"use client";

import React, { useRef, useState } from "react";
import { Upload, X, Link2, Loader2, Image as ImageIcon } from "lucide-react";
import { prepareImageUpload } from "@/lib/imageUpload";

interface AdminImagePickerProps {
  label: string;
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
  urlValue: string;
  onUrlChange: (value: string) => void;
  defaultFallbackUrl?: string;
  placeholderUrl?: string;
}

export default function AdminImagePicker({
  label,
  selectedFile,
  onFileSelect,
  urlValue,
  onUrlChange,
  defaultFallbackUrl = "/images/gallery/radio/rj-studio.jpg",
  placeholderUrl = "/images/gallery/radio/rj-studio.jpg or https://...",
}: AdminImagePickerProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string>(urlValue || defaultFallbackUrl);
  const [isPreparing, setIsPreparing] = useState(false);
  const [pickerError, setPickerError] = useState<string | null>(null);
  const [showUrlField, setShowUrlField] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPickerError(null);
    setIsPreparing(true);
    try {
      const prepared = await prepareImageUpload(file);
      onFileSelect(prepared.file);
      setPreviewSrc(prepared.previewUrl);
    } catch (err: unknown) {
      setPickerError(err instanceof Error ? err.message : "Could not load selected image.");
    } finally {
      setIsPreparing(false);
    }
  };

  const clearSelectedFile = () => {
    onFileSelect(null);
    setPreviewSrc(urlValue || defaultFallbackUrl);
    setPickerError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const activePreview = selectedFile ? previewSrc : urlValue || defaultFallbackUrl;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block font-bold uppercase text-[#888888]">{label}</label>
        <button
          type="button"
          onClick={() => setShowUrlField((prev) => !prev)}
          className="text-[11px] font-semibold text-[#FF9F1C] hover:text-[#FF5A1F] inline-flex items-center gap-1 cursor-pointer"
        >
          <Link2 className="w-3 h-3" />
          {showUrlField ? "Hide URL option" : "Or use image URL"}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="flex items-center gap-3 p-3 bg-[#171717] border border-[#333333] rounded-2xl">
        <div className="w-16 h-16 rounded-xl overflow-hidden bg-black border border-[#333333] shrink-0 flex items-center justify-center">
          {activePreview ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={activePreview}
              alt="Selected preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon className="w-6 h-6 text-[#666666]" />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isPreparing}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 sm:py-1.5 rounded-xl sm:rounded-lg bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold text-xs sm:text-[11px] uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
            >
              {isPreparing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Processing...
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  {selectedFile ? "Change Photo" : "Choose From Device"}
                </>
              )}
            </button>

            {selectedFile && (
              <button
                type="button"
                onClick={clearSelectedFile}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#222222] hover:bg-[#333333] text-[#B5B5B5] hover:text-white text-[11px] font-semibold cursor-pointer"
              >
                <X className="w-3 h-3" /> Remove
              </button>
            )}
          </div>

          <p className="text-[11px] text-[#A3A3A3] truncate">
            {selectedFile
              ? `${selectedFile.name} (${Math.max(1, Math.round(selectedFile.size / 1024))} KB)`
              : "Pick JPG, PNG, or WEBP directly from your phone or PC."}
          </p>

          {pickerError && <p className="text-[11px] text-red-400 font-medium">{pickerError}</p>}
        </div>
      </div>

      {showUrlField && (
        <input
          value={urlValue}
          onChange={(e) => {
            const val = e.target.value;
            onUrlChange(val);
            if (!selectedFile) {
              setPreviewSrc(val || defaultFallbackUrl);
            }
          }}
          placeholder={placeholderUrl}
          className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#333333] rounded-xl text-white text-base sm:text-xs focus:outline-none focus:border-[#FF5A1F]"
        />
      )}
    </div>
  );
}
