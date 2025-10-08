import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";


export interface Article {
  id: string;
  title: string;
  authors: string;
  abstract: string;
  pdf: string;
}

// Export the array
export const articles: Article[] = [
  {
    id: "1",
    title: "The Role of AI in Modern Education",
    authors: "Dr. Abhishek Kumar Pandey, Prof. Meera Sharma",
    abstract:
      "This paper explores the impact of artificial intelligence in transforming the teaching-learning process and its future implications.",
    pdf: "/articles/ai-in-education.pdf",
  },
  {
    id: "2",
    title: "Climate Change and Sustainable Development",
    authors: "Dr. Rajiv Gupta",
    abstract:
      "An analysis of global climate challenges and pathways towards sustainable solutions.",
    pdf: "/articles/climate-change.pdf",
  },
  {
    id: "3",
    title: "Digital Transformation in Healthcare",
    authors: "Dr. Aarti Verma, Dr. Mohit Singh",
    abstract:
      "The study highlights the role of digital tools in healthcare accessibility and efficiency.",
    pdf: "/articles/healthcare-digital.pdf",
  },
];

export default function CurrentIssuePage() {


  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      {/* Page Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
        Current Issue
      </h1>
      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
        Explore the latest research articles published in{" "}
        <span className="font-semibold">ABHIJYOT INTERNATIONAL Journal</span>.
        This issue reflects contemporary advancements and peer-reviewed studies
        across multiple disciplines.
      </p>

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
              <Link
                to={`/article/${article.id}`}
                className="text-indigo-600 font-medium hover:underline"
              >
                📄 Read Full Article
              </Link>

            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
