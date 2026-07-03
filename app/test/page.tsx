"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import { QUESTIONS } from "@/data/questions";
import { calculateMbtiType } from "@/lib/mbti";
import { submitMbtiResult } from "@/lib/supabase/results";
import type { MbtiLetter, SubmittedAnswer } from "@/types/mbti";

export default function TestPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<SubmittedAnswer[]>([]);
  const [isFading, setIsFading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const question = QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;

  const handleSelect = (value: MbtiLetter) => {
    if (isFading || isSubmitting) return;

    setIsFading(true);

    window.setTimeout(async () => {
      const nextAnswers: SubmittedAnswer[] = [
        ...answers,
        { questionId: question.id, dimension: question.dimension, value },
      ];
      setAnswers(nextAnswers);

      if (isLastQuestion) {
        setIsSubmitting(true);
        const mbtiType = calculateMbtiType(nextAnswers);
        await submitMbtiResult(mbtiType, nextAnswers);
        router.push(`/result?type=${mbtiType}`);
        return;
      }

      setCurrentIndex((prev) => prev + 1);
      setIsFading(false);
    }, 220);
  };

  if (isSubmitting) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-400/30 border-t-indigo-400" />
        <p className="text-sm font-medium text-gray-300">
          당신의 IT 부캐를 분석하고 있어요...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-indigo-900/20 backdrop-blur-xl">
        <ProgressBar current={currentIndex} total={QUESTIONS.length} />

        <div
          className={`mt-8 transition-opacity duration-200 ${
            isFading ? "opacity-0" : "animate-fade-in opacity-100"
          }`}
        >
          <p className="min-h-[6rem] text-center text-lg font-bold leading-relaxed text-white sm:text-xl">
            {question.text}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(option.value)}
                disabled={isFading}
                className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-left text-sm leading-relaxed text-gray-100 transition-all hover:scale-105 hover:border-indigo-400/50 hover:bg-indigo-500/10 active:scale-95 disabled:pointer-events-none sm:text-base"
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
