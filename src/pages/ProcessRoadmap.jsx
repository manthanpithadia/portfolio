import React from "react";

export default function ProcessRoadmap({ Icon }) {
  const steps = [
    {
      num: 1,
      title: "Understand",
      icon: "explore",
      description: "Learn how your business operates.",
    },
    {
      num: 2,
      title: "Identify",
      icon: "lightbulb",
      description: "Find the opportunities worth automating.",
    },
    {
      num: 3,
      title: "Design",
      icon: "account_tree",
      description: "Plan your workflow and estimate costs.",
    },
    {
      num: 4,
      title: "Build",
      icon: "code",
      description: "Develop and connect your systems.",
    },
    {
      num: 5,
      title: "Test & deploy",
      icon: "verified_user",
      description: "Check reliability before launch.",
    },
    {
      num: 6,
      title: "Improve",
      icon: "monitoring",
      description: "Monitor results and iterate.",
    },
  ];

  return (
    <section id="process" className="flex flex-col gap-10">
      {/* Section Heading */}
      <div className="text-center">
        <h2 className="text-[36px] md:text-[44px] font-medium tracking-[-0.025em] leading-[1.15] text-ink">
          From conversation to a working AI system.
        </h2>
        <p className="text-sub-text text-[16px] mt-3">
          A clear, collaborative process from discovery to deployment.
        </p>
      </div>

      {/* Connected Flow-Line Infographic */}
      <div className="relative">
        {/* Desktop Horizontal Flow Line */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-5 left-[8.33%] right-[8.33%] h-[2px] bg-[#dbe7fe] z-0 overflow-hidden"
        >
          <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent process-flow-pulse" />
        </div>

        {/* Mobile Vertical Flow Line */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute top-5 bottom-5 left-5 w-[2px] bg-[#dbe7fe] z-0"
        />

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 lg:gap-3 relative z-10">
          {steps.map((step, index) => {
            const isFinal = index === steps.length - 1;

            return (
              <div
                key={step.title}
                className="flex lg:flex-col items-start lg:items-center gap-4 lg:gap-4"
              >
                {/* Numbered Node on Flow Line */}
                <div
                  className={`relative shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-mono text-[14px] font-bold ring-4 ring-white ${
                    isFinal
                      ? "bg-primary text-white shadow-[0_6px_18px_rgba(23,99,229,0.3)]"
                      : "bg-white text-primary border-2 border-primary"
                  }`}
                >
                  {step.num}
                </div>

                {/* Step Card */}
                <div
                  className={`w-full flex-1 flex flex-col items-start text-left rounded-[18px] p-4 border ${
                    isFinal
                      ? "bg-[#eef4ff] border-[#c9daf7]"
                      : "bg-white border-border-subtle"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-[10px] flex items-center justify-center mb-3 ${
                      isFinal
                        ? "bg-primary text-white"
                        : "bg-[#e9f1ff] text-primary"
                    }`}
                  >
                    <Icon name={step.icon} size={18} />
                  </div>

                  <h3 className="m-0 text-[17px] font-semibold text-ink mb-1">
                    {step.title}
                  </h3>
                  <p className="m-0 text-[13px] text-sub-text leading-snug">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .process-flow-pulse {
          animation: processPulse 3.2s linear infinite;
        }
        @keyframes processPulse {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .process-flow-pulse {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
