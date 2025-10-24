import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";

export interface Article {
  title: string;
  authors: string;
  abstract: string;
  pdf: string;
}

export const articles: Article[] = [
  {
    title: "The Role of AI in Modern Education",
    authors: "Dr. Abhishek Kumar Pandey, Prof. Meera Sharma",
    abstract:
      "This paper explores the impact of artificial intelligence in transforming the teaching-learning process and its future implications.",
    pdf: "/S1.pdf",
  },
  {
    title: "Climate Change and Sustainable Development",
    authors: "Dr. Rajiv Gupta",
    abstract:
      "An analysis of global climate challenges and pathways towards sustainable solutions.",
    pdf: "/R-5.pdf",
  },
  {
    title: "Digital Transformation in Healthcare",
    authors: "Dr. Aarti Verma, Dr. Mohit Singh",
    abstract:
      "The study highlights the role of digital tools in healthcare accessibility and efficiency.",
    pdf: "/R-6.pdf",
  },
];

export default function CurrentIssuePage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      {/* Page Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-3">
        Current Issue
      </h1>

      {/* Journal Info */}
      <h2 className="text-xl md:text-2xl text-center font-semibold text-gray-700 mb-6">
        ABHIJYOT INTERNATIONAL JOURNAL <br />
        <span className="text-sm font-medium text-gray-500">
          Volume I, Issue I (October 2025)
        </span>
      </h2>

      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
        Explore the latest research articles published in{" "}
        <span className="font-semibold">ABHIJYOT INTERNATIONAL Journal</span>.
        This issue reflects contemporary advancements and peer-reviewed studies
        across multiple disciplines.
      </p>

      {/* Cover Page / Index Section */}
      <div className="flex justify-center gap-6 mb-12 flex-wrap">
        {/* Cover Page */}
        <a
          href="/cover-page.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-56 h-28 flex items-center justify-center rounded-2xl overflow-hidden shadow-lg group"
          style={{
            backgroundImage: "url('/logos/tut1.avif')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition"></div>
          <div className="relative flex flex-col items-center text-white font-semibold text-lg">
            <Download className="w-5 h-5 mb-1" />
            Cover Page
          </div>
        </a>

        {/* Index */}
        <a
          href="/index.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-56 h-28 flex items-center justify-center rounded-2xl overflow-hidden shadow-lg group"
          style={{
            backgroundImage: "url('/logos/tut2.avif')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition"></div>
          <div className="relative flex flex-col items-center text-white font-semibold text-lg">
            <Download className="w-5 h-5 mb-1" />
            Index
          </div>
        </a>
      </div>

      {/* Articles List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((article, idx) => (
          <Card
            key={idx}
            className="shadow-lg hover:shadow-xl transition rounded-2xl"
          >
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-900">
                {article.title}
              </CardTitle>
              <p className="text-sm text-gray-500">{article.authors}</p>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">{article.abstract}</p>
              <a
                href={article.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 font-medium hover:underline"
              >
                📄 Read Full Article
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
