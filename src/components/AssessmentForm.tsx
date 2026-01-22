import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { skillOptions, interestOptions, educationLevels } from "@/data/careerData";
import { ArrowLeft, ArrowRight, User, GraduationCap, Lightbulb, Heart } from "lucide-react";

interface FormData {
  name: string;
  education: string;
  skills: string[];
  interests: string[];
}

interface AssessmentFormProps {
  onSubmit: (data: FormData) => void;
  onBack: () => void;
}

export function AssessmentForm({ onSubmit, onBack }: AssessmentFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    education: "",
    skills: [],
    interests: [],
  });

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onSubmit(formData);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const toggleSkill = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name.trim().length > 0;
      case 2:
        return formData.education.length > 0;
      case 3:
        return formData.skills.length >= 2;
      case 4:
        return formData.interests.length >= 2;
      default:
        return false;
    }
  };

  const stepIcons = [
    <User key="user" className="w-5 h-5" />,
    <GraduationCap key="grad" className="w-5 h-5" />,
    <Lightbulb key="bulb" className="w-5 h-5" />,
    <Heart key="heart" className="w-5 h-5" />,
  ];

  return (
    <section className="min-h-screen flex items-center justify-center py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress indicator */}
          <div className="flex items-center justify-center gap-2 mb-12">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    s === step
                      ? "hero-gradient text-primary-foreground shadow-lg"
                      : s < step
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {stepIcons[s - 1]}
                </div>
                {s < 4 && (
                  <div
                    className={`w-12 h-1 rounded-full transition-all duration-300 ${
                      s < step ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Form card */}
          <div className="bg-card rounded-3xl shadow-card p-8 md:p-12 animate-fade-in">
            {step === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold mb-2">
                    Let's get to know you
                  </h2>
                  <p className="text-muted-foreground">
                    What should we call you?
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base">Your Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="h-14 text-lg rounded-xl"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold mb-2">
                    Your Education Level
                  </h2>
                  <p className="text-muted-foreground">
                    Tell us about your current education
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="education" className="text-base">
                    Highest Education
                  </Label>
                  <Select
                    value={formData.education}
                    onValueChange={(value) =>
                      setFormData({ ...formData, education: value })
                    }
                  >
                    <SelectTrigger className="h-14 text-lg rounded-xl">
                      <SelectValue placeholder="Select your education level" />
                    </SelectTrigger>
                    <SelectContent>
                      {educationLevels.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold mb-2">
                    Your Skills
                  </h2>
                  <p className="text-muted-foreground">
                    Select at least 2 skills you have or want to develop
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {skillOptions.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`p-4 rounded-xl text-sm font-medium transition-all duration-200 border-2 ${
                        formData.skills.includes(skill)
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:border-primary/50 hover:bg-muted"
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                <p className="text-center text-sm text-muted-foreground">
                  Selected: {formData.skills.length} / {skillOptions.length}
                </p>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold mb-2">
                    Your Interests
                  </h2>
                  <p className="text-muted-foreground">
                    Select at least 2 fields that excite you
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {interestOptions.map((interest) => (
                    <button
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`p-4 rounded-xl text-sm font-medium transition-all duration-200 border-2 ${
                        formData.interests.includes(interest)
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-border hover:border-accent/50 hover:bg-muted"
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
                <p className="text-center text-sm text-muted-foreground">
                  Selected: {formData.interests.length} / {interestOptions.length}
                </p>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between mt-10">
              <Button
                variant="outline"
                size="lg"
                onClick={handleBack}
                className="rounded-xl"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                variant="hero"
                size="lg"
                onClick={handleNext}
                disabled={!isStepValid()}
                className="rounded-xl"
              >
                {step === totalSteps ? "See Results" : "Continue"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
