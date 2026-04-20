import { callTool } from "../tools.mjs";

const dryRun = process.argv.includes("--dry-run");

const result = await callTool("sanity.articles.delete", { dryRun });
const text = result?.content?.find((item) => item?.type === "text")?.text;

if (!text) {
  throw new Error("Unexpected tool result");
}

console.log(text);
