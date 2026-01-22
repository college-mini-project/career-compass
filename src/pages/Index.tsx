import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { AssessmentForm } from "@/components/AssessmentForm";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import { getCareerRecommendations, Career } from "@/data/careerData";

type ViewState = "hero" | "assessment" | "results";

interface UserData {
  name: string;
  education: string;
  skills: string[];
  interests: string[];
}

const Index = () => {
  const [view, setView] = useState<ViewState>("hero");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [recommendations, setRecommendations] = useState<Career[]>([]);

  const handleGetStarted = () => {
    setView("assessment");
  };

  const handleFormSubmit = (data: UserData) => {
    setUserData(data);
    const results = getCareerRecommendations(
      data.skills,
      data.interests,
      data.education
    );
    setRecommendations(results);
    setView("results");
  };

  const handleStartOver = () => {
    setView("hero");
    setUserData(null);
    setRecommendations([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {view === "hero" && <HeroSection onGetStarted={handleGetStarted} />}
        {view === "assessment" && (
          <AssessmentForm
            onSubmit={handleFormSubmit}
            onBack={() => setView("hero")}
          />
        )}
        {view === "results" && userData && (
          <ResultsDashboard
            name={userData.name}
            recommendations={recommendations}
            onStartOver={handleStartOver}
          />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
