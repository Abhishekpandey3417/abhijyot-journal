// src/components/ui/Certificate.tsx
import React, { useRef, useState, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CertificateData {
  authorName: string;
  articleTitle: string;
  issue: string;
  date: string;
  certificateId?: string;
  logoUrl?: string; // Add optional logo per certificate
}

interface CertificateProps {
  certificates: CertificateData[];
}

const Certificate: React.FC<CertificateProps> = ({ certificates }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const certificateRef = useRef<HTMLDivElement>(null);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % certificates.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [certificates.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? certificates.length - 1 : prev - 1
    );
  };

  const handleDownloadPDF = async () => {
    if (!certificateRef.current) return;

    const canvas = await html2canvas(certificateRef.current, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    const { authorName } = certificates[currentIndex];
    pdf.save(`${authorName}_Certificate.pdf`);
  };

  const currentCertificate = certificates[currentIndex];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 relative">
      <div className="relative flex items-center justify-center w-full max-w-4xl">
        {/* Left Chevron */}
        <button
          onClick={handlePrev}
          className="absolute left-0 z-10 bg-white/70 hover:bg-white text-[#1d3557] rounded-full shadow-md p-2 transition-transform transform hover:scale-110"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Certificate Container */}
        <div
          ref={certificateRef}
          className="max-w-3xl w-full bg-white p-8 md:p-12 border-4 border-[#457b9d] rounded-xl shadow-2xl relative mb-6 transition-all duration-500"
        >
          {/* Logo */}
          {currentCertificate.logoUrl && (
            <img
              src={currentCertificate.logoUrl}
              alt="Certificate Logo"
              className="mx-auto mb-6 w-24 h-24 object-contain rounded-full border-4 border-[#457b9d] shadow-lg"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://placehold.co/96x96/457b9d/ffffff?text=Logo";
              }}
            />
          )}

          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#1d3557]">
              ABHIJYOT INTERNATIONAL JOURNAL
            </h1>
            <p className="text-sm md:text-base italic text-gray-700 mt-1">
              Quarterly Multidisciplinary Blind Peer Reviewed & Refereed Online International Journal
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-center text-[#457b9d] mb-6">
            Certificate of Publication
          </h2>

          <p className="text-center text-gray-800 text-base md:text-lg mb-6">
            This is to certify that
          </p>

          <p className="text-center text-xl md:text-2xl font-semibold text-[#1d3557] mb-4">
            {currentCertificate.authorName}
          </p>

          <p className="text-center text-gray-800 text-base md:text-lg mb-6">
            has successfully published the article titled
          </p>

          <p className="text-center text-lg md:text-xl font-medium text-[#457b9d] mb-6 px-4">
            "{currentCertificate.articleTitle}"
          </p>

          <p className="text-center text-gray-700 text-base md:text-lg mb-8">
            in <span className="font-semibold">{currentCertificate.issue}</span> issue of ABHIJYOT INTERNATIONAL JOURNAL.
          </p>

          <div className="flex justify-between items-center text-gray-700 text-sm md:text-base mt-8">
            <span>
              Date of Issue:{" "}
              <span className="font-semibold">{currentCertificate.date}</span>
            </span>
            {currentCertificate.certificateId && (
              <span>
                Certificate ID:{" "}
                <span className="font-semibold">
                  {currentCertificate.certificateId}
                </span>
              </span>
            )}
          </div>

          <div className="mt-12 text-center text-gray-600 text-sm md:text-base">
            <p>Authorized Signatory</p>
            <p className="mt-1 font-semibold text-[#1d3557]">
              ABHIJYOT INTERNATIONAL JOURNAL
            </p>
          </div>

          <div className="absolute inset-0 border-2 border-dashed border-[#457b9d] rounded-xl pointer-events-none"></div>
        </div>

        {/* Right Chevron */}
        <button
          onClick={handleNext}
          className="absolute right-0 z-10 bg-white/70 hover:bg-white text-[#1d3557] rounded-full shadow-md p-2 transition-transform transform hover:scale-110"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Download PDF Button */}
      <button
        onClick={handleDownloadPDF}
        className="px-6 py-2 bg-[#457b9d] text-white rounded-lg font-semibold shadow-md hover:bg-[#1d3557] transition-colors mt-4"
      >
        Download PDF
      </button>

      {/* Slide Indicator */}
      <div className="flex gap-2 mt-4">
        {certificates.map((_, index) => (
          <span
            key={index}
            className={`h-2 w-2 rounded-full transition-all ${
              index === currentIndex ? "bg-[#1d3557] w-4" : "bg-gray-400"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Certificate;
