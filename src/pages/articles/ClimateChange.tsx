// src/pages/articles/ClimateChange.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, FileText, BookOpen, Download, Copyright, Award } from "lucide-react";

export default function ClimateChange() {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showFullArticle, setShowFullArticle] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-12 space-y-12">

      {/* Article Header */}
      <header className="text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-800">
          Climate Change and Sustainable Development
        </h1>
        <p className="text-gray-600 mb-2">Dr. Rajiv Gupta</p>
        <p className="text-gray-500 italic">
          ABHIJYOT INTERNATIONAL JOURNAL, Vol. 10, Issue 2, 2025
        </p>
      </header>

      {/* Quick Action Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <Button
          variant="outline"
          className="flex items-center gap-2"
          onClick={() => setShowAbstract(!showAbstract)}
        >
          <FileText size={18} />
          {showAbstract ? "Hide Abstract" : "View Abstract"}
          {showAbstract ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>

        <Button
          variant="outline"
          className="flex items-center gap-2"
          onClick={() => setShowFullArticle(!showFullArticle)}
        >
          <BookOpen size={18} />
          {showFullArticle ? "Hide Full Article" : "View Full Article"}
          {showFullArticle ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>

        <a
          href="/R-5.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <Download size={18} />
            Download Report (PDF)
          </Button>
        </a>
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

      {/* Conditional Abstract */}
      {showAbstract && (
        <section className="animate-fadeIn">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Abstract</h2>
          <p className="text-gray-700">
            An analysis of global climate challenges and pathways towards sustainable solutions.
            This article investigates environmental impacts, policy implications, and sustainable
            development goals.
          </p>
        </section>
      )}

      {/* Figures Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Global Report</h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <figure className="text-center w-full md:w-1/2">
            <img
              src="/gg1.jpg"
              alt="Global Temperature Rise"
              className="mx-auto rounded-lg shadow-md w-full h-auto"
            />
            <figcaption className="text-sm text-gray-500 mt-2">
              Figure 1: Global temperature rise over the past century.
            </figcaption>
          </figure>

          <figure className="text-center w-full md:w-1/2">
            <img
              src="/gg2.png"
              alt="Sustainable Energy Adoption"
              className="mx-auto rounded-lg shadow-md w-full h-auto"
            />
            <figcaption className="text-sm text-gray-500 mt-2">
              Figure 2: Growth in renewable energy adoption worldwide.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Conditional Full Article */}
      {showFullArticle && (
        <section className="space-y-4 animate-fadeIn">
          <h2 className="text-2xl font-semibold text-gray-800">Full Article</h2>
          <p className="text-gray-700">
            Climate change poses significant challenges to environmental sustainability and
            socio-economic development. This article discusses the latest data on global warming,
            extreme weather events, and their economic consequences. It also highlights mitigation
            strategies including renewable energy, carbon capture technologies, and international
            cooperation frameworks.
          </p>
          <p className="text-gray-700">
            Policy measures, green infrastructure, and climate finance are essential to achieving
            sustainable development goals (SDGs). The paper further explores regional differences
            in climate impacts and the importance of adaptive strategies for vulnerable populations.
          </p>

          {/* Data Table */}
          <table className="w-full border border-gray-300 text-gray-700 mt-4">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Region</th>
                <th className="border p-2">CO₂ Emissions (Mt)</th>
                <th className="border p-2">Renewable Energy %</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Asia</td>
                <td className="border p-2">12,500</td>
                <td className="border p-2">18%</td>
              </tr>
              <tr>
                <td className="border p-2">Europe</td>
                <td className="border p-2">4,300</td>
                <td className="border p-2">40%</td>
              </tr>
              <tr>
                <td className="border p-2">North America</td>
                <td className="border p-2">5,800</td>
                <td className="border p-2">25%</td>
              </tr>
            </tbody>
          </table>
        </section>
      )}
      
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
          Gupta, R. (2025). "Climate Change and Sustainable Development."
          <i> ABHIJYOT INTERNATIONAL JOURNAL</i>, Vol. 10, Issue 2, pp. 12–34.
        </p>
      </section>

      {/* References */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">References</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>
            Intergovernmental Panel on Climate Change (2022). Climate Change 2022: Impacts, Adaptation, and Vulnerability.
          </li>
          <li>
            Smith, A. & Johnson, R. (2021). Renewable Energy Solutions for Sustainable Development. Environmental Journal.
          </li>
          <li>World Bank (2023). Global Climate Policy and Economic Impact.</li>
        </ul>
      </section>

      {/* Bibliography */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Bibliography</h2>
        <ul className="list-decimal pl-6 text-gray-700 space-y-2">
          <li>Brown, L. (2020). Sustainable Technologies and Global Policy. Springer Publications.</li>
          <li>Lee, K., & Patel, R. (2019). Climate Change Mitigation Strategies. Routledge.</li>
          <li>Anderson, H. (2021). Environmental Economics and Policy. Oxford University Press.</li>
        </ul>
      </section>
    </div>
  );
}
