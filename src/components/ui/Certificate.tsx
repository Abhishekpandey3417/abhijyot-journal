import React, { useRef, useState, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { ChevronLeft, ChevronRight, Download, Award } from "lucide-react";
import { Button } from "./button";

interface CertificateData {
  authorName: string;
  articleTitle: string;
  issue: string;
  date: string;
  certificateId?: string;
  logoUrl?: string;
}

interface CertificateProps {
  certificates: CertificateData[];
}

const Certificate: React.FC<CertificateProps> = ({ certificates }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(interval);
  }, [currentIndex, certificates.length]);

  const handleNext = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % certificates.length);
      setIsTransitioning(false);
    }, 300);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) =>
        prev === 0 ? certificates.length - 1 : prev - 1
      );
      setIsTransitioning(false);
    }, 300);
  };

  const handleDownloadPDF = async () => {
    if (!certificateRef.current) return;

    const canvas = await html2canvas(certificateRef.current, {
      scale: 3,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    const { authorName } = certificates[currentIndex];
    pdf.save(`${authorName.replace(/\s+/g, "_")}_Certificate.pdf`);
  };

  const currentCertificate = certificates[currentIndex];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gradient-subtle p-4 md:p-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative flex items-center justify-center w-full max-w-6xl z-10">
        {/* Left Chevron */}
        <Button
          onClick={handlePrev}
          variant="secondary"
          size="icon"
          className="absolute -left-4 md:-left-12 z-20 h-12 w-12 rounded-full shadow-elegant hover:shadow-glow transition-smooth"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        {/* Certificate Container */}
        <div
          ref={certificateRef}
          className={`max-w-4xl w-full bg-card p-8 md:p-16 relative mb-6 transition-smooth shadow-elegant ${isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
          style={{
            borderRadius: "var(--radius)",
            border: "6px double hsl(var(--certificate-border))",
            boxShadow:
              "0 20px 60px -10px hsl(var(--certificate-shadow) / 0.3), 0 0 0 1px hsl(var(--certificate-border) / 0.2), inset 0 0 40px hsl(var(--certificate-accent) / 0.05)",
          }}
        >
          {/* Decorative corner elements */}
          <div className="absolute top-0 left-0 w-32 h-32 border-t-[3px] border-l-[3px] certificate-border opacity-70">
            <div className="absolute top-2 left-2 w-4 h-4 bg-gold rounded-full"></div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 border-t-[3px] border-r-[3px] certificate-border opacity-70">
            <div className="absolute top-2 right-2 w-4 h-4 bg-gold rounded-full"></div>
          </div>
          <div className="absolute bottom-0 left-0 w-32 h-32 border-b-[3px] border-l-[3px] certificate-border opacity-70">
            <div className="absolute bottom-2 left-2 w-4 h-4 bg-gold rounded-full"></div>
          </div>
          <div className="absolute bottom-0 right-0 w-32 h-32 border-b-[3px] border-r-[3px] certificate-border opacity-70">
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-gold rounded-full"></div>
          </div>

          {/* Inner decorative border */}
          <div className="absolute inset-6 md:inset-10 border border-dashed certificate-border rounded-lg pointer-events-none opacity-30"></div>

          {/* Decorative patterns */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-gold/40 rounded-full"></div>
            ))}
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-gold/40 rounded-full"></div>
            ))}
          </div>

          {/* Logo */}
          {currentCertificate.logoUrl ? (
            <div className="mx-auto mb-8 w-24 h-24 md:w-32 md:h-32 relative">
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl"></div>
              <img
                src={currentCertificate.logoUrl}
                alt="Certificate Logo"
                className="relative mx-auto w-full h-full object-contain rounded-full border-4 certificate-border shadow-lg"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/128x128/457b9d/ffffff?text=AIJ";
                }}
              />
            </div>
          ) : (
            <div className="mx-auto mb-8 w-24 h-24 md:w-32 md:h-32 relative">
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl"></div>
              <div className="relative w-full h-full gradient-primary rounded-full border-4 certificate-border shadow-lg flex items-center justify-center">
                <Award className="w-12 h-12 md:w-16 md:h-16 text-white" />
              </div>
            </div>
          )}

          {/* Header */}
          <div className="text-center mb-10 relative">
            <div className="absolute inset-0 gradient-primary opacity-5 blur-2xl rounded-lg"></div>
            <h1 className="relative text-3xl md:text-5xl font-extrabold text-primary mb-3 tracking-tight" style={{ textShadow: '0 2px 10px hsl(var(--primary) / 0.1)' }}>
              ABHIJYOT INTERNATIONAL JOURNAL
            </h1>
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold"></div>
              <div className="w-2 h-2 bg-gold rotate-45"></div>
              <div className="h-px w-20 bg-gold"></div>
              <div className="w-2 h-2 bg-gold rotate-45"></div>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold"></div>
            </div>
            <p className="relative text-sm md:text-base italic text-muted-foreground font-sans">
              Quarterly Multidisciplinary Blind Peer Reviewed & Refereed Online
              International Journal
            </p>
          </div>

          {/* Certificate Title */}
          <div className="relative mb-10 py-4">
            <div className="absolute inset-0 gradient-gold opacity-10 blur-xl rounded-lg"></div>
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-48 h-12 gradient-gold opacity-20 blur-2xl"></div>
            <h2 className="relative text-3xl md:text-4xl font-bold text-center text-accent mb-3" style={{ textShadow: '0 2px 15px hsl(var(--accent) / 0.2)' }}>
              Certificate of Publication
            </h2>
            <div className="flex items-center justify-center gap-2">
              <div className="w-16 h-px bg-accent/40"></div>
              <div className="w-2 h-2 bg-accent/60 rotate-45"></div>
              <div className="w-16 h-px bg-accent/40"></div>
            </div>
          </div>

          {/* Certificate Body */}
          <div className="space-y-6 text-center font-sans">
            <p className="text-base md:text-lg text-foreground/80">
              This is to certify that
            </p>

            <div className="relative py-6">
              <div className="absolute inset-0 bg-accent/5 rounded-lg"></div>
              <div className="absolute inset-0 gradient-primary opacity-10 blur-xl"></div>
              <p className="relative text-2xl md:text-4xl font-bold text-primary px-4 font-serif" style={{ textShadow: '0 2px 10px hsl(var(--primary) / 0.15)' }}>
                {currentCertificate.authorName}
              </p>
              <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-3/4 h-px gradient-primary opacity-30"></div>
            </div>

            <p className="text-base md:text-lg text-foreground/80">
              has successfully published the article titled
            </p>

            <div className="relative py-8 px-6">
              <div className="absolute inset-0 gradient-primary opacity-5 rounded-lg border border-accent/10"></div>
              <div className="absolute top-4 left-8 text-6xl text-accent/20 font-serif leading-none">"</div>
              <div className="absolute bottom-4 right-8 text-6xl text-accent/20 font-serif leading-none">"</div>
              <p
                className="relative text-xl md:text-2xl font-semibold text-primary italic px-4 leading-relaxed"
                style={{ textShadow: '0 1px 8px hsl(var(--primary) / 0.1)' }}
              >
                {currentCertificate.articleTitle}
              </p>

            </div>

            <p className="text-base md:text-lg text-foreground/80">
              in{" "}
              <span className="font-semibold text-primary">
                {currentCertificate.issue}
              </span>{" "}
              issue of ABHIJYOT INTERNATIONAL JOURNAL.
            </p>
          </div>

          {/* Footer Information */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-foreground/70 text-sm md:text-base mt-12 pt-8 border-t-2 border-border/50">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                Date of Issue
              </span>
              <span className="font-semibold text-primary">
                {currentCertificate.date}
              </span>
            </div>
            {currentCertificate.certificateId && (
              <div className="flex flex-col items-center md:items-end">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  Certificate ID
                </span>
                <span className="font-semibold text-primary font-mono">
                  {currentCertificate.certificateId}
                </span>
              </div>
            )}
          </div>

          {/* Signature Section */}
          <div className="mt-12 text-center">
            <div className="inline-block relative">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-24 h-12 bg-gold/5 blur-xl rounded-full"></div>
              <div className="relative w-56 h-20 mb-3 flex items-center justify-center">
                <div className="absolute inset-0 gradient-primary opacity-5 rounded-lg"></div>
                <p className="relative text-4xl font-serif text-primary/30 italic" style={{ fontFamily: 'Brush Script MT, cursive' }}>Signature</p>
              </div>
              <div className="w-48 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-2"></div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                Authorized Signatory
              </p>
              <p className="font-bold text-primary font-serif text-sm">
                ABHIJYOT INTERNATIONAL JOURNAL
              </p>
            </div>
          </div>

          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
            <Award className="w-64 h-64 md:w-96 md:h-96 text-primary" />
          </div>
        </div>

        {/* Right Chevron */}
        <Button
          onClick={handleNext}
          variant="secondary"
          size="icon"
          className="absolute -right-4 md:-right-12 z-20 h-12 w-12 rounded-full shadow-elegant hover:shadow-glow transition-smooth"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>

      {/* Download PDF Button */}
      <Button
        onClick={handleDownloadPDF}
        variant="default"
        size="lg"
        className="shadow-elegant hover:shadow-glow transition-smooth z-10 gap-2"
      >
        <Download className="w-5 h-5" />
        Download Certificate
      </Button>

      {/* Slide Indicator */}
      <div className="flex gap-2 mt-6 z-10">
        {certificates.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setCurrentIndex(index);
                setIsTransitioning(false);
              }, 300);
            }}
            className={`h-2 rounded-full transition-smooth ${index === currentIndex
                ? "w-8 bg-primary shadow-glow"
                : "w-2 bg-primary/30 hover:bg-primary/50"
              }`}
            aria-label={`Go to certificate ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Certificate;
