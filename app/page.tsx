"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [storeName, setStoreName] = useState("");
  const [industry, setIndustry] = useState("");
  const [visitCount, setVisitCount] = useState("初めて");
  const [goodPoints, setGoodPoints] = useState("");
  const [badPoints, setBadPoints] = useState("");
  const [satisfaction, setSatisfaction] = useState("5");
  const [generatedReview, setGeneratedReview] = useState("");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            初めての Next.js アプリ
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            このサイトでは、MEO対策に役立つSaaSサービスを紹介します。
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            無料で始める
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            使い方を見る
          </a>
        </div>

        {/* ここからアンケートフォーム */}
        <section className="mt-16 w-full max-w-xl">
          <h2 className="mb-4 text-2xl font-semibold">MEO AI口コミ作成アンケート</h2>
          <p className="mb-6 text-sm text-zinc-600">
            以下のアンケートに答えると、AIがGoogleマップ用の口コミ文案を自動生成します。
          </p>

          <form className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">店舗名</label>
              <input
                type="text"
                className="w-full rounded-md border px-3 py-2 text-sm"
                placeholder="例）〇〇整体院 新宿店"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">業種</label>
              <input
                type="text"
                className="w-full rounded-md border px-3 py-2 text-sm"
                placeholder="例）整体・リラクゼーション"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">来店回数</label>
              <select
                className="w-full rounded-md border px-3 py-2 text-sm"
                value={visitCount}
                onChange={(e) => setVisitCount(e.target.value)}
              >
                <option>初めて</option>
                <option>2〜3回目</option>
                <option>4回以上（常連）</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">良かった点</label>
              <textarea
                className="w-full rounded-md border px-3 py-2 text-sm"
                rows={3}
                placeholder="接客、雰囲気、価格、技術力など、良かったところを書いてください。"
                value={goodPoints}
                onChange={(e) => setGoodPoints(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">改善してほしい点（あれば）</label>
              <textarea
                className="w-full rounded-md border px-3 py-2 text-sm"
                rows={3}
                placeholder="気になった点があれば教えてください。"
                value={badPoints}
                onChange={(e) => setBadPoints(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">総合満足度</label>
              <div className="flex gap-2 text-sm">
                {[1, 2, 3, 4, 5].map((score) => (
                  <label key={score} className="flex items-center gap-1">
                    <input
                      type="radio"
                      name="satisfaction"
                      value={score}
                      checked={satisfaction === String(score)}
                      onChange={(e) => setSatisfaction(e.target.value)}
                    />
                    {score}
                  </label>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="mt-4 w-full rounded-full bg-black px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              onClick={() => {
                const score = Number(satisfaction);
              
                const nameText = storeName || "こちらの店舗";
                const industryText = industry || "こちらのお店";
                const visitText = visitCount;
              
                let mood: string;
                if (score >= 5) {
                  mood = "大満足";
                } else if (score >= 4) {
                  mood = "とても満足";
                } else if (score >= 3) {
                  mood = "概ね満足";
                } else if (score >= 2) {
                  mood = "やや不満";
                } else {
                  mood = "正直あまり満足できませんでした";
                }
              
                const goodText =
                  goodPoints ||
                  "店内の雰囲気やスタッフの対応が良く、安心して利用できました";
              
                const base = `${nameText}を${visitText}で利用しました。${industryText}は、${goodText}。`;
              
                const improve = badPoints
                  ? `一方で、${badPoints}といった点は今後改善されるとさらに嬉しいです。`
                  : "";
              
                const tail = `総合的には${score}点と感じており、${mood}です。`;
              
                const recommend =
                  score >= 4
                    ? "友人にも自信を持っておすすめできるお店だと思います。"
                    : score >= 3
                    ? "人によって好みは分かれるかもしれませんが、一度試してみる価値はあると思います。"
                    : "人によって合う・合わないが分かれる可能性があるため、他のお店と比較しながら検討するのがおすすめです。";
              
                setGeneratedReview(base + improve + tail + recommend);
              }}
            >
              AIで口コミ文を作成する（仮）
            </button>
          </form>

          {generatedReview && (
            <div className="mt-8 rounded-md border bg-zinc-50 p-4 text-sm leading-7">
              <h3 className="mb-2 text-base font-semibold">生成された口コミ文案</h3>
              <p>{generatedReview}</p>
              <button
      type="button"
      className="mt-4 rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(generatedReview);
          alert("口コミ文をコピーしました。Googleマップの口コミ欄に貼り付けてご利用ください。");
        } catch (e) {
          alert("コピーに失敗しました。手動で選択してコピーしてください。");
        }
      }}
    >
      口コミ文をコピーする
    </button>
            </div>
          )}
        </section>
        {/* ここまでアンケートフォーム */}
      </main>
    </div>
  );
}