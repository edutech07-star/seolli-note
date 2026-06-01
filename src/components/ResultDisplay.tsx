"use client";

import { useState } from "react";

export interface AnalysisResult {
  topic: string;
  concept_summary: string;
  concepts: string[];
  similar_problems: { question: string; answer: string; explanation: string }[];
  fill_in_the_blank: { question: string; answer: string }[];
}

interface ResultDisplayProps {
  result: AnalysisResult;
}

export default function ResultDisplay({ result }: ResultDisplayProps) {
  const [revealedSimilar, setRevealedSimilar] = useState<Set<number>>(new Set());
  const [revealedFill, setRevealedFill] = useState<Set<number>>(new Set());

  function toggleSimilar(i: number) {
    setRevealedSimilar((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }

  function toggleFill(i: number) {
    setRevealedFill((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }

  return (
    <div className="space-y-6 mt-8">
      {/* 주제 및 개념 요약 */}
      <div className="result-card rounded-3xl p-6">
        <h3 className="text-lg font-extrabold mb-3 text-pink-500 border-b-2 border-pink-200 pb-2">
          🐰 주제 분석
        </h3>
        <p className="text-gray-800 font-bold text-base mb-3">
          {result.topic}
        </p>
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          {result.concept_summary}
        </p>
        <div className="flex flex-wrap gap-2">
          {result.concepts.map((c, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full text-xs font-bold bg-pink-50 text-pink-600 border-2 border-pink-200"
            >
              #{c}
            </span>
          ))}
        </div>
      </div>

      {/* 유사 문제 */}
      <div className="result-card rounded-3xl p-6">
        <h3 className="text-lg font-extrabold mb-4 text-pink-500 border-b-2 border-pink-200 pb-2">
          📝 유사 문제 ({result.similar_problems.length}개)
        </h3>
        <div className="space-y-4">
          {result.similar_problems.map((p, i) => (
            <div key={i} className="result-inner rounded-2xl p-4">
              <p className="text-xs text-pink-500 font-bold mb-1">문제 {i + 1}</p>
              <p className="text-gray-800 text-sm leading-relaxed mb-3 whitespace-pre-wrap">{p.question}</p>
              <button
                onClick={() => toggleSimilar(i)}
                className="bunny-btn px-4 py-1.5 rounded-full text-xs"
              >
                {revealedSimilar.has(i) ? "🙈 정답 숨기기" : "🥕 정답 보기"}
              </button>
              {revealedSimilar.has(i) && (
                <div className="mt-3 space-y-1">
                  <p className="text-xs">
                    <span className="text-pink-500 font-bold">정답: </span>
                    <span className="text-gray-800 font-extrabold">{p.answer}</span>
                  </p>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    <span className="text-pink-500 font-bold">해설: </span>
                    {p.explanation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 빈칸 뚫기 문제 */}
      <div className="result-card rounded-3xl p-6">
        <h3 className="text-lg font-extrabold mb-4 text-pink-500 border-b-2 border-pink-200 pb-2">
          🔲 핵심 개념 빈칸 채우기 (10개)
        </h3>
        <div className="space-y-3">
          {result.fill_in_the_blank.map((p, i) => (
            <div key={i} className="result-inner rounded-2xl p-4">
              <p className="text-xs text-pink-500 font-bold mb-1">{i + 1}번</p>
              <p className="text-gray-800 text-sm leading-relaxed mb-2 whitespace-pre-wrap">{p.question}</p>
              <button
                onClick={() => toggleFill(i)}
                className="bunny-btn px-3 py-1 rounded-full text-xs"
              >
                {revealedFill.has(i) ? "🙈 숨기기" : "🥕 정답 확인"}
              </button>
              {revealedFill.has(i) && (
                <p className="mt-2 text-xs">
                  <span className="text-pink-500 font-bold">정답: </span>
                  <span className="text-gray-800 font-extrabold">{p.answer}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
