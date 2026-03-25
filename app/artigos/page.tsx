import ArticlesIndexClient from "../components/articles-index-client";
import { articleList } from "../content/articles-content";

export default function ArticlesPage() {
  return <ArticlesIndexClient articles={articleList} />;
}
