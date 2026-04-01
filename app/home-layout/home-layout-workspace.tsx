"use client";

import HomeLayoutControl from "./home-layout-control";
import HomeLayoutRenderer from "./home-layout-renderer";
import { HomeLayoutProvider } from "./context";

const isLayoutPreviewEnabled =
  process.env.NEXT_PUBLIC_ENABLE_PATTERN_PREVIEW === "true";

export default function HomeLayoutWorkspace() {
  return (
    <HomeLayoutProvider>
      <HomeLayoutRenderer />
      {isLayoutPreviewEnabled ? <HomeLayoutControl /> : null}
    </HomeLayoutProvider>
  );
}
