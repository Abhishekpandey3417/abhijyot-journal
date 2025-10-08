import { useParams } from "react-router-dom";
import { articles } from "@/components/ui/CurrentIssuePage";
import { Button } from "@/components/ui/button";

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const article = articles.find((a) => a.id === id);

  if (!article) return <p>Article not found.</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-12">
      <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-800">
        {article.title}
      </h1>
      <p className="text-gray-600 mb-6">{article.authors}</p>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Abstract</h2>
        <p className="text-gray-700">{article.abstract}</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Full Article</h2>
        <p className="text-gray-700">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Citation</h2>
        <p className="text-gray-700">
          {article.authors}. "{article.title}." AD EDUXIAN JOURNAL, {article.id}.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">References</h2>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Reference 1</li>
          <li>Reference 2</li>
          <li>Reference 3</li>
        </ul>
      </section>

      <div className="mt-8">
        <a href={article.pdf} target="_blank" rel="noopener noreferrer">
          <Button className="px-6 py-2">Download PDF</Button>
        </a>
      </div>
    </div>
  );
}
