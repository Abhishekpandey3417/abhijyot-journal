// src/pages/articles/DigitalHealthcare.tsx
import { Button } from "@/components/ui/button";

export default function DigitalHealthcare() {
  return (
    <div className="max-w-5xl mx-auto p-6 md:p-12 space-y-12">

      {/* Article Header */}
      <header className="text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-800">
          Digital Transformation in Healthcare
        </h1>
        <p className="text-gray-600 mb-2">Dr. Aarti Verma, Dr. Mohit Singh</p>
        <p className="text-gray-500 italic">AD EDUXIAN JOURNAL, Vol. 10, Issue 4, 2025</p>
      </header>

      {/* Abstract */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Abstract</h2>
        <p className="text-gray-700">
          The study highlights the role of digital tools in healthcare accessibility and efficiency. It examines telemedicine, electronic health records, and AI-assisted diagnostics.
        </p>
      </section>

      {/* Figures */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Digital Health Support</h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <figure className="text-center w-full md:w-1/2">
            <img src="/dg1.webp" alt="Telemedicine Adoption" className="mx-auto rounded-lg shadow-md w-full h-auto" />
            <figcaption className="text-sm text-gray-500 mt-2">Figure 1: Increasing telemedicine adoption worldwide.</figcaption>
          </figure>
          <figure className="text-center w-full md:w-1/2">
            <img src="/dg2.jpg" alt="AI Diagnostics" className="mx-auto rounded-lg shadow-md w-full h-auto" />
            <figcaption className="text-sm text-gray-500 mt-2">Figure 2: AI-assisted diagnostics improving healthcare outcomes.</figcaption>
          </figure>
        </div>
      </section>

      {/* Full Article */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Full Article</h2>
        <p className="text-gray-700">
          Digital transformation is revolutionizing healthcare delivery by improving patient care, reducing costs, and enabling remote monitoring. Key technologies include telemedicine, AI diagnostics, wearable devices, and electronic health records.
        </p>
        <p className="text-gray-700">
          Challenges such as data security, integration with legacy systems, and training healthcare staff are addressed. Future prospects include AI-driven predictive analytics and personalized medicine.
        </p>

        <table className="w-full border border-gray-300 text-gray-700 mt-4">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Technology</th>
              <th className="border p-2">Use Case</th>
              <th className="border p-2">Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Telemedicine</td>
              <td className="border p-2">Remote consultations</td>
              <td className="border p-2">Expanded access to care</td>
            </tr>
            <tr>
              <td className="border p-2">AI Diagnostics</td>
              <td className="border p-2">Early detection of diseases</td>
              <td className="border p-2">Improved outcomes</td>
            </tr>
            <tr>
              <td className="border p-2">EHR Systems</td>
              <td className="border p-2">Patient data management</td>
              <td className="border p-2">Efficiency & accuracy</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Citation */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Citation</h2>
        <p className="text-gray-700">
          Verma, A., & Singh, M. (2025). "Digital Transformation in Healthcare." AD EDUXIAN JOURNAL, Vol. 10, Issue 4, pp. 45–68.
        </p>
      </section>

      {/* References */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">References</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Topol, E. (2019). Deep Medicine: How AI Can Make Healthcare Human Again. Basic Books.</li>
          <li>Kellermann, A., & Jones, S. (2013). What It Will Take To Achieve The Health IT Revolution. Health Affairs.</li>
          <li>Reddy, S., Fox, J., & Purohit, M. (2019). Artificial Intelligence-enabled Healthcare Delivery. NPJ Digital Medicine.</li>
        </ul>
      </section>

      {/* Bibliography */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Bibliography</h2>
        <ul className="list-decimal pl-6 text-gray-700 space-y-2">
          <li>Brown, J. (2020). AI in Healthcare: Transformations and Challenges. Springer.</li>
          <li>Lee, S., & Kumar, R. (2021). Digital Health Solutions. Elsevier.</li>
          <li>Anderson, P. (2020). Telemedicine and Patient Care. Oxford University Press.</li>
        </ul>
      </section>

      {/* PDF Download */}
      {/* PDF Download */}
      <div className="mt-8 text-center">
        <a
          href="/S1.pdf"  // points to file in public/
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className="px-6 py-2">
            Download Full PDF
          </Button>
        </a>
      </div>

    </div>
  );
}
