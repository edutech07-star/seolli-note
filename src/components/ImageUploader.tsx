"use client";

import { useRef, useState, DragEvent, ChangeEvent } from "react";
import Image from "next/image";

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  previewUrl: string | null;
}

export default function ImageUploader({ onImageSelect, previewUrl }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      onImageSelect(file);
    }
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onImageSelect(file);
  }

  return (
    <div
      className={`upload-zone p-8 text-center cursor-pointer ${isDragging ? "drag-over" : ""}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
      {previewUrl ? (
        <div className="relative">
          <Image
            src={previewUrl}
            alt="업로드된 문제"
            width={600}
            height={400}
            className="max-h-64 mx-auto object-contain rounded-2xl border-2 border-pink-200"
            style={{ width: "auto", height: "auto", maxHeight: "16rem" }}
          />
          <p className="mt-3 text-xs text-gray-500 font-semibold">
            🐰 클릭하면 다른 사진으로 바꿀 수 있어요
          </p>
        </div>
      ) : (
        <div className="py-4">
          <div className="text-6xl mb-3">🐰📸</div>
          <p className="text-gray-700 text-sm font-bold">
            문제 사진을 끌어놓거나 <span className="underline text-pink-500">클릭해서 올려요</span>
          </p>
          <p className="text-gray-400 text-xs mt-2">JPG · PNG · WEBP 가능</p>
        </div>
      )}
    </div>
  );
}
