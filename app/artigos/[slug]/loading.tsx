export default function ArticleLoading() {
  return (
    <div className="bg-[var(--color-background)] pb-24">
      <section className="mx-auto w-full max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="flex min-h-[300px] items-center justify-center">
          <div
            role="status"
            aria-label="Carregando artigo"
            className="h-10 w-10 animate-[spin_0.335s_linear_infinite] rounded-full border-2 border-[rgba(36,68,62,0.2)] border-t-[var(--color-trust)]"
          />
        </div>
      </section>
    </div>
  );
}
