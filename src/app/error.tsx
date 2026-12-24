'use client';

export default function ErrorPage() {
  return (
    <div className="wrap py-16 text-center">
      <h1 className="text-2xl font-bold">
        <span className="inline-block">この画面を</span>
        <span className="inline-block">表示できませんでした</span>
      </h1>
      <p className="mx-auto mt-3 max-w-[32em] text-[15px] leading-7 text-dim">
        読み込みが途中で止まりました。通信を確かめて、もう一度読み込んでください。
      </p>
      <button
        type="button"
        onClick={() => location.reload()}
        className="press mt-6 h-[46px] cursor-pointer rounded-lg bg-purple px-5 font-semibold text-on-purple"
      >
        もう一度読み込む
      </button>
    </div>
  );
}
