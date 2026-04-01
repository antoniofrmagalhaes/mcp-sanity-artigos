'use client';

import { NextStudio } from "next-sanity/studio/client-component";
import { sanityEnv } from "@/sanity/env";
import config from "@/sanity.config";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  if (!sanityEnv.hasRequiredConfig) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-[900px] items-center justify-center px-6 py-20">
        <div className="border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-10 text-center shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
          <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
            Studio indisponível
          </p>
          <h1 className="mt-4 font-serif text-[42px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
            Configure o Sanity para liberar o Studio.
          </h1>
          <p className="mt-5 max-w-[620px] text-[16px] leading-[1.75] text-[rgba(36,68,62,0.72)]">
            Defina as variáveis <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code>,{" "}
            <code>NEXT_PUBLIC_SANITY_DATASET</code> e{" "}
            <code>NEXT_PUBLIC_SANITY_API_VERSION</code> no arquivo{" "}
            <code>.env.local</code>.
          </p>
        </div>
      </div>
    );
  }
  return <NextStudio config={config} />;
}
