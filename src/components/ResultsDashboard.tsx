import { Button } from "@/components/ui/button";
import { Career } from "@/data/careerData";
import {
  ArrowLeft,
  ExternalLink,
  TrendingUp,
  DollarSign,
  BookOpen,
  Video,
  FileText,
  RefreshCw,
  Download,
} from "lucide-react";

interface ResultsDashboardProps {
  name: string;
  recommendations: Career[];
  onStartOver: () => void;
}

export function ResultsDashboard({
  name,
  recommendations,
  onStartOver,
}: ResultsDashboardProps) {
  const getResourceIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="w-4 h-4" />;
      case "video":
        return <Video className="w-4 h-4" />;
      case "article":
        return <FileText className="w-4 h-4" />;
      default:
        return <ExternalLink className="w-4 h-4" />;
    }
  };

  return (
    <section className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4" />
            <span>Analysis Complete</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Hello, <span className="text-gradient">{name}</span>! 🎉
          </h1>
          <p className="text-xl text-muted-foreground">
            Based on your profile, here are your top career matches
          </p>
        </div>

        {/* Results grid */}
        <div className="max-w-5xl mx-auto space-y-6">
          {recommendations.length > 0 ? (
            recommendations.map((career, index) => (
              <div
                key={career.id}
                className="bg-card rounded-3xl shadow-card hover:shadow-hover transition-all duration-300 overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Career info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="text-5xl">{career.icon}</div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-1 text-xs font-medium rounded-full hero-gradient text-primary-foreground">
                              #{index + 1} Match
                            </span>
                          </div>
                          <h2 className="font-display text-2xl font-bold">
                            {career.title}
                          </h2>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-4">
                        {career.description}
                      </p>

                      {/* Stats */}
                      <div className="flex flex-wrap gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <DollarSign className="w-4 h-4 text-accent" />
                          <span className="font-medium">{career.salaryRange}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp className="w-4 h-4 text-primary" />
                          <span className="font-medium">
                            {career.growthRate} growth
                          </span>
                        </div>
                      </div>

                      {/* Required skills */}
                      <div>
                        <h4 className="text-sm font-semibold mb-2">
                          Required Skills:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {career.requiredSkills.map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Resources */}
                    <div className="lg:w-72 bg-muted/50 rounded-2xl p-5">
                      <h4 className="font-semibold mb-4 flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Free Learning Resources
                      </h4>
                      <div className="space-y-3">
                        {career.resources.map((resource, idx) => (
                          <a
                            key={idx}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-3 bg-card rounded-xl hover:shadow-md transition-all duration-200 group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                              {getResourceIcon(resource.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">
                                {resource.name}
                              </p>
                              <p className="text-xs text-muted-foreground capitalize">
                                {resource.type}
                              </p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-card rounded-3xl shadow-card">
              <p className="text-xl text-muted-foreground mb-4">
                No exact matches found. Try selecting different skills and interests.
              </p>
              <Button variant="hero" onClick={onStartOver}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Start Over
              </Button>
            </div>
          )}
        </div>

        {/* Action buttons */}
        {recommendations.length > 0 && (
          <div className="max-w-5xl mx-auto mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <Button variant="outline" size="lg" onClick={onStartOver} className="rounded-xl">
              <RefreshCw className="w-4 h-4 mr-2" />
              Start Over
            </Button>
            <Button variant="hero" size="lg" className="rounded-xl" onClick={() => window.print()}>
              <Download className="w-4 h-4 mr-2" />
              Save Results
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
