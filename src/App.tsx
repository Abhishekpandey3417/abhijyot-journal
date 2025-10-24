
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/ui/Navbar";
import FloatingQuote from "@/components/ui/FloatingQuote";
import CurrentIssuesPages from "@/components/ui/CurrentIssuesPages";
import HeroSection from "@/sections/Herosection";
import CallForPapers from "@/components/ui/CallForPapers";
import UpcomingEvents from "@/components/ui/UpcomingSeminar";
import Certificate from "@/components/ui/Certificate";
import FAQ from "@/components/ui/FAQ";
import Footer from "@/components/ui/Footer";
import AboutJournal from "@/pages/AboutJournal";
import MissionVission from "@/pages/MissionVission";
import WhyJournal from "@/pages/WhyJournal";
import EditorialBoardCommittee from "@/pages/EditorialBoardCommitte";
import AdvisoryBoardCommittee from "@/pages/AdvisoryBoardCommitte";
import ReviewerBoardCommittee from "@/pages/ReviewerBoardCommitte";
import CurrentIssue from "@/pages/CurrentIssue";
import PastIssue from "@/pages/PastIssue";
import SpecialIssue from "@/pages/SpecialIssue";
import PublicationEthics from "@/pages/PublicationEthics";
import PeerReviewPlagiarism from "@/pages/PeerReviewedAndPlagiarism";
import PublicationCharges from "@/pages/PublicationCharges";
import ContentPolicy from "@/pages/ContentPolicy";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import SubmitManuscript from "@/pages/SubmitManuscript";
import Login from "@/components/ui/auth/Login";
import Signup from "@/components/ui/auth/Signup";
import Contact from "@/pages/Contact";
import DashboardLayout from "@/pages/admin/DashboardLayout";
import AdminHome from "@/pages/admin/Home";
import ManagePages from "@/pages/admin/ManagePages";
import Settings from "@/pages/admin/Settings";
import Submissions from "@/pages/admin/Submissions";
import ManageIssues from "@/pages/admin/ManageIssues";
import AiEducation from "@/pages/articles/AiEducation";
import ClimateChange from "./pages/articles/ClimateChange";
import DigitalHealthcare from "./pages/articles/DigitalHealthcare";

export default function App() {
  const certificateData = [
    {
      authorName: "Dr. Abhishek Kumar Pandey",
      articleTitle: "Innovative Approaches in AI Research",
      issue: "Vol. 10, Issue 2",
      date: "October 2025",
      certificateId: "AJT-2025-001",
      logoUrl: "/logos/tt4.jpeg",
    },
    {
      authorName: "Prof. Jane Doe",
      articleTitle: "Multidisciplinary Methods in Education",
      issue: "Vol. 10, Issue 3",
      date: "October 2025",
      certificateId: "AJT-2025-002",
      logoUrl: "/logos/tt2.jpeg",
    },
    {
      authorName: "Dr. John Smith",
      articleTitle: "Sustainable Technologies in Industry",
      issue: "Vol. 10, Issue 4",
      date: "October 2025",
      certificateId: "AJT-2025-003",
      logoUrl: "/logos/tt1.jpeg",
    },
  ];

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-orange-100">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Home page */}
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <FloatingQuote />
                  <CurrentIssuesPages />
                  <CallForPapers />
                  <UpcomingEvents />
                  <Certificate certificates={certificateData} />
                  <FAQ />
                </>
              }
            />

            {/* General pages */}
            <Route path="/about-journal" element={<AboutJournal />} />
            <Route path="/mission-vision" element={<MissionVission />} />
            <Route path="/why-journal" element={<WhyJournal />} />
            <Route path="/editorial-board" element={<EditorialBoardCommittee />} />
            <Route path="/advisory-board" element={<AdvisoryBoardCommittee />} />
            <Route path="/reviewer-board" element={<ReviewerBoardCommittee />} />
            <Route path="/current-issue" element={<CurrentIssue />} />
            <Route path="/past-issue" element={<PastIssue />} />
            <Route path="/special-issue" element={<SpecialIssue />} />
            <Route path="/publication-ethics" element={<PublicationEthics />} />
            <Route path="/peer-review-and-plagiarism" element={<PeerReviewPlagiarism />} />
            <Route path="/publication-charges" element={<PublicationCharges />} />
            <Route path="/content-policy" element={<ContentPolicy />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/submit-manuscript" element={<SubmitManuscript />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/contact" element={<Contact />} />

            {/* Article detail page */}
            <Route path="/articles/ai-in-education.pdf" element={<AiEducation />} />
            <Route path="/articles/climate-change.pdf" element={<ClimateChange />} />
            <Route path="/articles/healthcare-digital.pdf" element={<DigitalHealthcare />} />


            {/* Admin routes */}
            <Route path="/admin" element={<DashboardLayout />}>
              <Route index element={<AdminHome />} />
              <Route path="pages" element={<ManagePages />} />
              <Route path="settings" element={<Settings />} />
              <Route path="issues" element={<ManageIssues />} />
              <Route path="submissions" element={<Submissions />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}










