"use client";

import { useState } from "react";
import SubjectSelector, { Subject } from "@/components/SubjectSelector";
import ImageUploader from "@/components/ImageUploader";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ResultDisplay, { AnalysisResult } from "@/components/ResultDisplay";

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleImageSelect(file: File) {
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  }

  async function handleGenerate() {
    if (!subject) { setError("과목을 먼저 골라주세요! 🐰"); return; }
    if (!imageFile) { setError("문제 사진을 올려주세요! 🐰"); return; }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("subject", subject);
      formData.append("count", String(count));

      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "알 수 없는 오류");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  const canGenerate = !!subject && !!imageFile && !loading;

  return (
    <main className="min-h-screen px-4 py-10 bunny-bg">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-10">
          <div className="bunny-face mx-auto mb-3" aria-hidden>
            <div className="bunny-ear left">
              <div className="bunny-ear-inner" />
            </div>
            <div className="bunny-ear right">
              <div className="bunny-ear-inner" />
            </div>
            <div className="bunny-cheek left" />
            <div className="bunny-cheek right" />
            <div className="bunny-eye left" />
            <div className="bunny-eye right" />
            <div className="bunny-nose" />
            <div className="bunny-mouth" />
            <div className="bunny-tooth left" />
            <div className="bunny-tooth right" />
          </div>
          <h1 className="bunny-title text-4xl mb-2">설리의 오답노트</h1>
          <p className="text-gray-600 text-sm font-semibold">
            🐰 문제 사진을 올리면 AI가 깡총깡총~ 비슷한 문제를 만들어줘요!
          </p>
        </div>

        {/* 과목 선택 */}
        <section className="bunny-card rounded-3xl p-6 mb-5">
          <h2 className="bunny-section-title">🥕 과목 선택</h2>
          <SubjectSelector selected={subject} onChange={setSubject} />
        </section>

        {/* 이미지 업로드 */}
        <section className="bunny-card rounded-3xl p-6 mb-5">
          <h2 className="bunny-section-title">📸 문제 사진 업로드</h2>
          <ImageUploader onImageSelect={handleImageSelect} previewUrl={previewUrl} />
        </section>

        {/* 문제 개수 */}
        <section className="bunny-card rounded-3xl p-6 mb-5">
          <h2 className="bunny-section-title">🔢 생성할 문제 개수</h2>
          <ProblemCountSelector count={count} onChange={setCount} />
        </section>

        {/* 오류 메시지 */}
        {error && (
          <div className="mb-4 p-4 rounded-2xl text-sm text-gray-800 border-2 border-pink-200 bg-pink-50 font-semibold">
            {error}
          </div>
        )}

        {/* 문제 생성하기 버튼 */}
        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className={`bunny-btn-main w-full py-5 rounded-full text-lg font-extrabold ${loading ? "loading-hop" : ""}`}
        >
          {loading ? "🐰 깡총깡총~ AI가 문제를 만들고 있어요..." : "🥕 문제 생성하기"}
        </button>

        {/* 결과 */}
        {result && <ResultDisplay result={result} />}

        <footer className="mt-10 text-center text-gray-400 text-xs">
          🐰 made for 설리 with love 🥕
        </footer>
      </div>
    </main>
  );
}
