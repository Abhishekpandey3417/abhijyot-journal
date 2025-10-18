import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ChevronUp,
  FileText,
  BookOpen,
  Download,
  Copyright,
  Award,
} from "lucide-react";

export default function AIinEducation() {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showFullArticle, setShowFullArticle] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-12 space-y-12">
      {/* Header */}
      <header className="text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-800">
          The Role of AI in Modern Education
        </h1>
        <p className="text-gray-600 mb-2">
          Dr. Abhishek Kumar Pandey, Prof. Meera Sharma
        </p>
        <p className="text-gray-500 italic">
          ABHIJYOT INTERNATIONAL JOURNAL, Vol. 10, Issue 2, 2025
        </p>
      </header>

      {/* Buttons Section */}
      <div className="flex flex-wrap justify-center gap-4">
        {/* Abstract Toggle */}
        <Button
          variant="outline"
          className="flex items-center gap-2"
          onClick={() => setShowAbstract(!showAbstract)}
        >
          <FileText size={18} />
          {showAbstract ? "Hide Abstract" : "View Abstract"}
          {showAbstract ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>

        {/* Full Article Toggle */}
        <Button
          variant="outline"
          className="flex items-center gap-2"
          onClick={() => setShowFullArticle(!showFullArticle)}
        >
          <BookOpen size={18} />
          {showFullArticle ? "Hide Full Article" : "View Full Article"}
          {showFullArticle ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>

        {/* Report PDF */}
        <a href="/R-6.pdf" target="_blank" rel="noopener noreferrer">
          <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <Download size={18} />
            Download Report
          </Button>
        </a>

        {/* Certificate Toggle */}
        <Button
          variant="outline"
          className="flex items-center gap-2"
          onClick={() => setShowCertificate(!showCertificate)}
        >
          <Award size={18} />
          {showCertificate ? "Hide Certificate" : "Download Certificate"}
          {showCertificate ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>

        {/* NEW: Copyright Download Button */}
        <a href="/Copyright.pdf" target="_blank" rel="noopener noreferrer">
          <Button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white">
            <Copyright size={18} />
            Download Copyright
          </Button>
        </a>
      </div>

      {/* Abstract Section */}
      {showAbstract && (
        <section className="animate-fadeIn">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Abstract</h2>
          <p className="text-gray-700">
            This paper explores the impact of artificial intelligence in transforming
            the teaching-learning process and its future implications. The study
            discusses adaptive learning, intelligent tutoring systems, and
            data-driven insights in education.
          </p>
        </section>
      )}

      {/* AI Trend Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">AI Trend</h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <figure className="text-center w-full md:w-1/2">
            <img
              src="/ai1.png"
              alt="AI Learning Platforms"
              className="mx-auto rounded-lg shadow-md w-full h-auto"
            />
            <figcaption className="text-sm text-gray-500 mt-2">
              Figure 1: AI-powered adaptive learning platforms.
            </figcaption>
          </figure>
          <figure className="text-center w-full md:w-1/2">
            <img
              src="/ai2.jpg"
              alt="Intelligent Tutoring"
              className="mx-auto rounded-lg shadow-md w-full h-auto"
            />
            <figcaption className="text-sm text-gray-500 mt-2">
              Figure 2: Intelligent tutoring systems improving learning outcomes.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Full Article */}
      {showFullArticle && (
        <section className="space-y-4 animate-fadeIn">
          <h2 className="text-2xl font-semibold text-gray-800">Full Article</h2>
          <p className="text-gray-700">
            Artificial intelligence is revolutionizing education by personalizing learning
            experiences, automating administrative tasks, and providing predictive analytics.
            AI tools enhance student engagement and facilitate remote learning.
          </p>
          <p className="text-gray-700">
            The article explores applications of AI, including virtual tutors, intelligent
            grading systems, and adaptive content recommendation. Challenges such as ethical
            concerns, data privacy, and teacher training are also discussed.
          </p>

          <table className="w-full border border-gray-300 text-gray-700 mt-4">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">AI Tool</th>
                <th className="border p-2">Usage</th>
                <th className="border p-2">Impact</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Adaptive Learning</td>
                <td className="border p-2">Personalized student pathways</td>
                <td className="border p-2">Improved engagement</td>
              </tr>
              <tr>
                <td className="border p-2">Intelligent Tutoring</td>
                <td className="border p-2">Automated feedback</td>
                <td className="border p-2">Enhanced understanding</td>
              </tr>
              <tr>
                <td className="border p-2">Predictive Analytics</td>
                <td className="border p-2">Student performance forecasting</td>
                <td className="border p-2">Early intervention</td>
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {/* Certificate Section */}
      {showCertificate && (
        <section className="text-center animate-fadeIn space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">Download Certificate</h2>
          <p className="text-gray-600">
            Thank you for reading this research article. You can download your participation certificate below.
          </p>
          <a href="/Certificate.pdf" target="_blank" rel="noopener noreferrer">
            <Button className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2">
              <Download size={18} />
              Download Certificate (PDF)
            </Button>
          </a>
        </section>
      )}

      {/* Citation */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Citation</h2>
        <p className="text-gray-700">
          Pandey, A. K., & Sharma, M. (2025). "The Role of AI in Modern Education."
          <i> ABHIJYOT INTERNATIONAL JOURNAL</i>, Vol. 10, Issue 2, pp. 35–60.
        </p>
      </section>

      {/* References */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">References</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Luckin, R. (2018). Machine Learning and Human Intelligence in Education. Routledge.</li>
          <li>Holmes, W., Bialik, M., & Fadel, C. (2019). Artificial Intelligence in Education. Center for Curriculum Redesign.</li>
          <li>Chen, L., & Chen, P. (2020). Applications of AI in Higher Education. Educational Technology Journal.</li>
        </ul>
      </section>

      {/* Bibliography */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Bibliography</h2>
        <ul className="list-decimal pl-6 text-gray-700 space-y-2">
          <li>Brown, J. (2021). AI in Education: Benefits and Challenges. Springer.</li>
          <li>Lee, S., & Kumar, R. (2022). Intelligent Tutoring Systems. Elsevier.</li>
          <li>Anderson, P. (2020). Data-Driven Education. Oxford University Press.</li>
        </ul>
      </section>
    </div>
  );
}



