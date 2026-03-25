export default function ArticleLoading() {
  return (
    <div className="bg-white pb-24">
      <section className="bg-[var(--color-trust)]">
        <div className="mx-auto w-full max-w-[1280px] px-6 py-20 lg:px-10">
          <div className="h-4 w-36 animate-pulse bg-white/20" />
          <div className="mt-8 h-5 w-28 animate-pulse bg-white/15" />
          <div className="mt-4 h-24 max-w-[720px] animate-pulse bg-white/12" />
          <div className="mt-6 h-20 max-w-[620px] animate-pulse bg-white/10" />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 py-16 lg:grid-cols-[minmax(0,760px)_320px] lg:px-10">
        <div>
          <div className="min-h-[420px] animate-pulse bg-[rgba(36,68,62,0.08)]" />
          <div className="mt-10 h-8 w-40 animate-pulse bg-[rgba(36,68,62,0.08)]" />
          <div className="mt-6 h-40 animate-pulse bg-[rgba(36,68,62,0.06)]" />
          <div className="mt-8 h-52 animate-pulse bg-[rgba(36,68,62,0.05)]" />
        </div>
        <div className="h-80 animate-pulse bg-[rgba(36,68,62,0.05)]" />
      </section>
    </div>
  );
}
