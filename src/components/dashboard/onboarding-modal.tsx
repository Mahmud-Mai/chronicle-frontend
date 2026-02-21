'use client';

import { useState } from 'react';
import { X, ArrowRight, BookOpen, Flame, Target, Clock, Brain, Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface OnboardingModalProps {
  onClose: () => void;
}

const steps = [
  {
    icon: Clock,
    title: 'What is an Activity?',
    description:
      'An Activity is a category of what you want to track. Examples: Quran Memorization, Reading, Exercise, Work. Each activity can have multiple goals and resources.',
  },
  {
    icon: Target,
    title: 'What are Entries?',
    description:
      'Entries are your actual tracked sessions. When you complete a study session, reading chapter, or workout - you log an Entry. This builds your history and streaks.',
  },
  {
    icon: Flame,
    title: 'What are Intentions?',
    description:
      'Intentions are your planned sessions. Schedule "I want to read from 8pm-9pm" and mark it complete when done. Helps you stay accountable.',
  },
  {
    icon: BookOpen,
    title: 'Resources & Goals',
    description:
      'Track progress on specific books, courses, or Quran hizb ranges. Set daily/weekly/ultimate goals to measure your progress over time.',
  },
];

const sampleActivities = [
  {
    name: 'Quran Memorization',
    type: 'MEMORIZATION' as const,
    icon: '🕋',
    color: '#0ea5e9',
    description: 'Track new memorization and revision',
  },
  {
    name: 'Reading',
    type: 'PROGRESS' as const,
    icon: '📚',
    color: '#8b5cf6',
    description: 'Track books, courses, and chapters',
  },
  {
    name: 'Exercise',
    type: 'QUANTITY' as const,
    icon: '🏃',
    color: '#22c55e',
    description: 'Track workouts and reps',
  },
  {
    name: 'Upskilling',
    type: 'TIME' as const,
    icon: '🧠',
    color: '#f97316',
    description: 'Track learning and courses',
  },
];

export function OnboardingModal({ onClose }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleClose = () => {
    localStorage.setItem('onboarding-seen', 'true');
    onClose();
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleClose();
    }
  };

  const step = steps[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop - use neutral dark overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={handleClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg animate-scale-in">
        <div className="overflow-hidden rounded-2xl border border-border/50 bg-card shadow-2xl">
          {/* Progress dots */}
          <div className="flex justify-center gap-2 border-b border-border/50 px-6 pt-6">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all ${
                  index <= currentStep ? 'w-8 bg-primary' : 'w-2 bg-muted'
                }`}
              />
            ))}
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <step.icon className="h-8 w-8 text-primary" />
            </div>

            <h2 className="mb-3 text-2xl font-bold">{step.title}</h2>
            <p className="mb-6 text-muted-foreground leading-relaxed">
              {step.description}
            </p>

            {/* Sample Activities - show on last step */}
            {currentStep === steps.length - 1 && (
              <div className="mb-6">
                <p className="mb-3 text-sm font-medium">Sample activities you can create:</p>
                <div className="grid grid-cols-2 gap-3">
                  {sampleActivities.map((activity) => (
                    <div
                      key={activity.name}
                      className="flex items-center gap-3 rounded-lg border border-border/50 bg-secondary/30 p-3"
                    >
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-xl"
                        style={{ backgroundColor: `${activity.color}20` }}
                      >
                        {activity.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium">{activity.name}</div>
                        <div className="text-xs text-muted-foreground">{activity.type}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={handleClose} className="text-muted-foreground">
                Skip
              </Button>
              <Button onClick={handleNext} className="gap-2">
                {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Step counter */}
          <div className="border-t border-border/50 px-6 py-3 text-center">
            <span className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length} - Understanding Chronicle
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
