"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import GlowCard from "@/components/shared/GlowCard";

const steps = [
  { id: 1, title: "Connect your app", description: "Link your app from Lovable, Bolt, Replit, Cursor, or URL" },
  { id: 2, title: "Add app details", description: "Name, description, logo, and category" },
  { id: 3, title: "Set up ownership split", description: "Configure how app funds are distributed" },
  { id: 4, title: "Review and launch", description: "Final check before launching your app" },
];

export default function TokenizationPage() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-[var(--text-white)] mb-2">
        Launch your app
      </h1>
      <p className="text-[var(--text-gray)] mb-8">
        Turn your app into a self-sustaining company in just a few steps
      </p>

      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-12">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  currentStep >= step.id
                    ? "bg-[var(--primary)] border-[var(--primary)] text-[var(--text-white)]"
                    : "bg-transparent border-[var(--border)] text-[var(--text-muted)]"
                }`}
              >
                {currentStep > step.id ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <span>{step.id}</span>
                )}
              </div>
              <div className="mt-2 text-center">
                <p
                  className={`text-sm font-medium ${
                    currentStep >= step.id
                      ? "text-[var(--text-white)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {step.title}
                </p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`h-[2px] flex-1 mx-4 transition-all duration-300 ${
                  currentStep > step.id
                    ? "bg-[var(--primary)]"
                    : "bg-[var(--border)]"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <GlowCard className="p-8 mb-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[var(--text-white)] mb-2">
            {steps[currentStep - 1].title}
          </h2>
          <p className="text-[var(--text-gray)]">
            {steps[currentStep - 1].description}
          </p>
        </div>

        {/* Step-specific content */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {["Lovable", "Bolt", "Replit", "Cursor", "URL"].map((platform) => (
                <button
                  key={platform}
                  className="p-4 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--border-hover)] transition-colors text-left"
                >
                  <div className="font-medium text-[var(--text-white)]">{platform}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-white)] mb-2">
                App Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)] text-[var(--text-white)] focus:outline-none focus:border-[var(--border-hover)]"
                placeholder="Enter your app name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-white)] mb-2">
                Description
              </label>
              <textarea
                className="w-full px-4 py-2 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)] text-[var(--text-white)] focus:outline-none focus:border-[var(--border-hover)]"
                rows={4}
                placeholder="Describe your app"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text-white)] mb-2">
                  Category
                </label>
                <select className="w-full px-4 py-2 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)] text-[var(--text-white)] focus:outline-none focus:border-[var(--border-hover)]">
                  <option>Game</option>
                  <option>Social</option>
                  <option>AI</option>
                  <option>DeFi</option>
                  <option>Utility</option>
                  <option>NFT</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-white)] mb-2">
                  Logo
                </label>
                <button className="w-full px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card-hover)] text-[var(--text-white)] hover:border-[var(--border-hover)]">
                  Upload
                </button>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <p className="text-[var(--text-gray)] mb-4">
                Configure how app funds are distributed among supporters
              </p>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[var(--text-white)]">Your share</span>
                    <span className="text-[var(--text-white)] font-medium">70%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value="70"
                    className="w-full"
                  />
                </div>
                <div className="p-4 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[var(--text-white)]">Supporters</span>
                    <span className="text-[var(--text-white)] font-medium">30%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value="30"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-4">
            <div className="p-6 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)]">
              <h3 className="text-lg font-bold text-[var(--text-white)] mb-4">
                Review your app
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--text-gray)]">App Name:</span>
                  <span className="text-[var(--text-white)]">My Awesome App</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-gray)]">Category:</span>
                  <span className="text-[var(--text-white)]">Game</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-gray)]">Ownership:</span>
                  <span className="text-[var(--text-white)]">70% / 30%</span>
                </div>
              </div>
            </div>
            <button className="w-full py-3 rounded-lg bg-[var(--primary)] text-[var(--text-white)] font-medium hover:bg-[var(--primary-light)] transition-colors">
              Launch App
            </button>
          </div>
        )}
      </GlowCard>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
            currentStep === 1
              ? "border-[var(--border)] text-[var(--text-muted)] cursor-not-allowed"
              : "border-[var(--border-hover)] text-[var(--text-white)] hover:bg-[var(--bg-card)]"
          } transition-colors`}
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>
        {currentStep < steps.length && (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary)] text-[var(--text-white)] hover:bg-[var(--primary-light)] transition-colors"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
