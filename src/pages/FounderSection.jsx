import React from "react";

export default function FounderSection({ photoUrl }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border border-[#e3e5e8] rounded-[28px] bg-white"
      aria-labelledby="founder-heading"
    >
      {/* Abstract Background */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1100 520"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Main Blue Wave */}
        <path
          d="M0 140C220 0 420 15 620 95S930 200 1100 115V290C900 430 720 350 510 330S180 290 0 380Z"
          fill="#E8F0FF"
        />

        {/* Top Right Decorative Shapes */}
        <circle
          cx="1160"
          cy="-100"
          r="230"
          fill="none"
          stroke="#1763e5"
          strokeWidth="1.2"
        />
        <circle
          cx="1160"
          cy="-100"
          r="180"
          fill="#8FBBFF"
        />

        {/* Bottom Left Decorative Shapes */}
        <circle
          cx="-30"
          cy="640"
          r="230"
          fill="none"
          stroke="#1763e5"
          strokeWidth="1.2"
        />
        <circle
          cx="-30"
          cy="640"
          r="180"
          fill="#C6DAFF"
        />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-12 md:px-16 md:py-16">
        {/* Founder Statement */}
        <blockquote className="w-full max-w-[850px] m-0">
          {/* Large Quotation Mark */}
          <span
            aria-hidden="true"
            className="block text-primary text-[90px] md:text-[120px] font-bold leading-[0.8] text-left md:pl-8"
          >
            “
          </span>

          {/* Main Quote */}
          <h2
            id="founder-heading"
            className="text-[36px] sm:text-[44px] md:text-[60px] font-semibold tracking-[-0.04em] leading-[1.1] text-ink"
          >
            AI should do more than
            <br className="hidden md:block" />
            answer questions.
          </h2>

          {/* Supporting Quote */}
          <p className="mt-5 text-[19px] md:text-[25px] font-medium text-sub-text leading-relaxed">
            It should help businesses solve real problems.
          </p>
        </blockquote>

        {/* Founder Signature & Identity */}
        <div className="flex flex-wrap items-center justify-center gap-5 md:gap-7 mt-12 md:mt-16">
          {/* Profile Picture */}
          {photoUrl ? (
            <img
              src={photoUrl}
              alt="Manthan Pithadia"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-[#e3e5e8] shadow-sm shrink-0"
            />
          ) : (
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#e8f0ff] text-primary flex items-center justify-center text-[22px] font-semibold shrink-0">
              MP
            </div>
          )}

          {/* Vertical Separator */}
          <div className="hidden sm:block w-px h-12 bg-[#b8c1d0]" />

          {/* Founder Details */}
          <div className="text-center sm:text-left">
            <h3 className="text-[21px] md:text-[24px] font-semibold tracking-[-0.02em] text-ink">
              Manthan Pithadia
            </h3>
            <p className="text-[13px] md:text-[15px] text-sub-text mt-1">
              Founder · AI Automation &amp; Software Developer
            </p>
          </div>
        </div>

        {/* Personal Statement */}
        <p className="max-w-[650px] mt-6 text-[15px] md:text-[17px] text-sub-text leading-relaxed">
          I bring together software engineering, AI and automation
          to build practical solutions that help businesses work
          smarter and grow.
        </p>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 md:gap-7 mt-7">
          <a
            href="https://linkedin.com/in/manthanpithadia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-medium text-primary hover:underline underline-offset-4 transition-all"
          >
            LinkedIn
          </a>

          <span className="w-px h-5 bg-[#d1d5db]" />

          <a
            href="https://github.com/manthanpithadia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-medium text-primary hover:underline underline-offset-4 transition-all"
          >
            GitHub
          </a>

          <span className="w-px h-5 bg-[#d1d5db]" />

          <a
            href="#contact"
            className="text-[15px] font-medium text-primary hover:underline underline-offset-4 transition-all"
          >
            Connect with me
          </a>
        </div>
      </div>
    </section>
  );
}
