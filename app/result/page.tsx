import Link from "next/link";
import { redirect } from "next/navigation";
import ShareButton from "@/components/ShareButton";
import { getPersona } from "@/data/personas";

export default async function ResultPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const persona = type ? getPersona(type.toUpperCase()) : undefined;

  if (!persona) {
    redirect("/");
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="animate-fade-in w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center shadow-xl shadow-indigo-900/20 backdrop-blur-xl">
        <p className="text-sm font-semibold tracking-widest text-indigo-300">
          당신의 IT 부캐는...
        </p>

        <div className="mt-3 text-5xl">{persona.emoji}</div>

        <h1 className="mt-3 text-2xl font-black text-white sm:text-3xl">
          {persona.title}
        </h1>

        <p className="mt-2 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm font-bold tracking-widest text-cyan-300">
          {persona.type}
        </p>

        <p className="mt-4 bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-sm font-semibold text-transparent sm:text-base">
          &ldquo;{persona.tagline}&rdquo;
        </p>

        <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5 text-left">
          <p className="mb-3 text-sm font-bold text-white">
            🧭 나의 일상 특징 3가지
          </p>
          <ul className="space-y-2 text-sm leading-relaxed text-gray-300">
            {persona.traits.map((trait, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-indigo-400">•</span>
                <span>{trait}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4">
            <p className="mb-1 text-xs font-bold text-emerald-300">
              💚 최고의 협업 파트너
            </p>
            <p className="text-sm font-bold text-white">
              {persona.bestMatch.type} · {persona.bestMatch.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-gray-400">
              {persona.bestMatch.reason}
            </p>
          </div>
          <div className="rounded-xl border border-rose-400/20 bg-rose-400/5 p-4">
            <p className="mb-1 text-xs font-bold text-rose-300">
              💔 최악의 협업 파트너
            </p>
            <p className="text-sm font-bold text-white">
              {persona.worstMatch.type} · {persona.worstMatch.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-gray-400">
              {persona.worstMatch.reason}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <ShareButton />
          <Link
            href="/test"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-bold text-gray-200 transition-all hover:scale-105 hover:bg-white/10 active:scale-95 sm:text-base"
          >
            테스트 다시 하기 🔄
          </Link>
        </div>
      </div>
    </div>
  );
}
