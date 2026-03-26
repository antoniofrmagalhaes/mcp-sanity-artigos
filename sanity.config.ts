import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityEnv } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "default",
  title: "Site Nathalia Adv",
  projectId: sanityEnv.projectId ?? "missing-project-id",
  dataset: sanityEnv.dataset,
  basePath: sanityEnv.studioBasePath,
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
