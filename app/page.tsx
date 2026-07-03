import Link from "next/link";
import CounterBanner from "@/components/CounterBanner";
import { getParticipantCount } from "@/lib/supabase/results";

export const dynamic = "force-dynamic";

export default async function Home() {
  const count = await getParticipantCount();

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center shadow-xl shadow-indigo-900/20 backdrop-blur-xl">
        <p className="animate-fade-in mb-4 text-sm font-semibold tracking-widest text-indigo-300">
          MY IT ALTER-EGO MBTI
        </p>

        <h1 className="animate-fade-in text-2xl font-black leading-snug text-white sm:text-3xl">
          출근길 내 모습으로 알아보는
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            &lsquo;IT 부캐&rsquo;
          </span>{" "}
          테스트
        </h1>

        <p className="animate-fade-in mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
          협업 스타일부터 위기 대처법까지,
          <br />
          내 MBTI 유형에 맞는 IT 직무 페르소나는?
        </p>

        <div className="mt-8 flex justify-center">
          <CounterBanner count={count} />
        </div>

        <Link
          href="/test"
          className="group mt-10 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-indigo-600/40 transition-all hover:scale-105 hover:bg-indigo-500 active:scale-95"
        >
          내 IT 부캐 확인하러 가기
          <span className="transition-transform group-hover:translate-x-1">
            ➔
          </span>
        </Link>

        <p className="mt-4 text-xs text-gray-500">
          8개의 질문 · 소요시간 약 1분
        </p>
      </div>
    </div>
  );
}
