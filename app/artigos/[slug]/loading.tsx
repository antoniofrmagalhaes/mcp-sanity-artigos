export default function ArticleLoading() {
  return (
    <div className="bg-[var(--color-background)] pb-24">
      <section className="mx-auto w-full max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="flex min-h-[340px] items-center justify-center sm:min-h-[440px] lg:min-h-[600px]">
          <div
            role="status"
            aria-label="Carregando artigo"
            className="h-14 w-14 animate-spin rounded-full border-4 border-[rgba(36,68,62,0.2)] border-t-[var(--color-trust)]"
          />
        </div>
      </section>
    </div>
  );
}
