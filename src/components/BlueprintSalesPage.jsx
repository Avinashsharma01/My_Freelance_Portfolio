import React from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Code,
  Database,
  Download,
  FileCode,
  Layers,
  Layout,
  Lock,
  Server,
  ShieldCheck,
  Star,
  Cloud,
} from "lucide-react";

const BlueprintSalesPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 font-sans">
      {/* 1. Minimal Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="font-bold text-base sm:text-lg text-white tracking-tight flex items-center space-x-2 shrink-0 overflow-hidden">
            <span className="bg-gradient-to-r from-indigo-500 to-violet-500 text-transparent bg-clip-text truncate">
              Avinash
            </span>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span className="text-slate-300 hidden sm:inline">
              Digital Products
            </span>
          </div>
          <a
            href="/"
            className="text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-1 shrink-0 ml-4"
          >
            <span className="hidden sm:inline">Back to Portfolio</span>
            <span className="sm:hidden">Portfolio</span>
            <ArrowRight size={14} className="sm:w-4 sm:h-4" />
          </a>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-8 border border-indigo-500/20">
          <Star size={14} className="fill-indigo-400" /> ✨ Premium Self-Paced
          Course — Learn at your own speed
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          The Ultimate <br className="hidden sm:block md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400">
            Zero-to-Shipped
          </span>
          <br className="hidden sm:block md:block" /> Full-Stack Blueprint
        </h1>

        <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
          A highly structured,{" "}
          <strong className="text-slate-200">
            self-paced learning program
          </strong>{" "}
          designed to break you out of tutorial hell. Get my exact 40-phase
          curriculum bundled into high-value PDFs and practice code.{" "}
          <strong className="text-indigo-300">Skip the note-taking</strong>—this
          blueprint is designed to make you 100% prepared for your next
          technical interview.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="#pricing"
            className="w-full sm:w-auto px-8 py-4 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] hover:-translate-y-1 flex items-center justify-center gap-2 text-lg"
          >
            Get Instant Access (₹299+)
            <ArrowRight size={20} />
          </a>
          <a
            href="#curriculum"
            className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-all border border-slate-700 hover:border-slate-600 flex items-center justify-center gap-2 text-lg"
          >
            <BookOpen size={20} />
            View Curriculum
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
          <ShieldCheck size={16} className="text-emerald-500" />
          <span>
            Trusted by 100+ developers | Secure UPI Payments via Razorpay
          </span>
        </div>
      </section>

      {/* 3. Authority / Social Proof Section */}
      <section className="py-16 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-sm font-semibold text-indigo-400 tracking-widest uppercase mb-2">
              Developed by a Practicing Engineer
            </h2>
            <p className="text-slate-400">
              Battle-tested strategies used to land roles and ship real
              products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col items-center text-center group hover:border-indigo-500/50 transition-colors">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                <Code className="text-indigo-400" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">150+</h3>
              <p className="text-slate-400 font-medium">DSA Problems Solved</p>
            </div>

            <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col items-center text-center group hover:border-violet-500/50 transition-colors">
              <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors">
                <Layers className="text-violet-400" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">17+</h3>
              <p className="text-slate-400 font-medium">Live MERN Projects</p>
            </div>

            <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col items-center text-center group hover:border-fuchsia-500/50 transition-colors">
              <div className="w-12 h-12 bg-fuchsia-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-fuchsia-500/20 transition-colors">
                <Server className="text-fuchsia-400" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Proven</h3>
              <p className="text-slate-400 font-medium">
                Production-Level Internships
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-400 transition-colors"
            >
              Verify my work on the homepage <ChevronRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* 4. What's Inside (The Curriculum) */}
      <section
        id="curriculum"
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            What's Inside the Box?
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            40 logical phases condensed into actionable, no-fluff PDFs.
            Accompanied by plug-and-play practice repos to solidify your
            learning.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 bg-slate-900 px-6 py-4 rounded-xl border border-slate-800 w-fit mx-auto">
            <div className="flex items-center gap-2 font-medium text-sm sm:text-base">
              <FileCode className="text-indigo-400 shrink-0" size={20} />
              <span>PDF Guides</span>
            </div>
            <div className="w-full sm:w-px h-px sm:h-6 bg-slate-700"></div>
            <div className="flex items-center gap-2 font-medium text-sm sm:text-base">
              <Download className="text-violet-400 shrink-0" size={20} />
              <span>Starter Code (ZIP)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {/* Frontend Track */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-all">
            <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-6">
              <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
                <Layout size={32} />
              </div>
              <h3 className="text-3xl font-bold text-white">
                Frontend Mastery
              </h3>
            </div>
            <ul className="space-y-3 h-[400px] md:h-[600px] overflow-y-auto pr-2 sm:pr-4 custom-scrollbar">
              {[
                "Phase-01-How-The-Browser-Works",
                "Phase-02-HTML-Fundamentals",
                "Phase-03-CSS-Fundamentals",
                "Phase-04-JavaScript-And-The-DOM",
                "Phase-05-Responsive-Design-Layouts",
                "Phase-06-CSS-Architecture-Modern-CSS",
                "Phase-07-JavaScript-ES6-Deep-Dive",
                "Phase-08-Browser-APIs-Web-Storage",
                "Phase-09-Build-Tools-Module-Bundlers",
                "Phase-10-React-Fundamentals",
                "Phase-11-React-State-Hooks",
                "Phase-12-React-Router-Navigation",
                "Phase-13-Fetching-Data-API-Integration",
                "Phase-14-Forms-Validation-User-Input",
                "Phase-15-Testing-Frontend",
                "Phase-16-Performance-Optimization",
                "Phase-17-Accessibility",
                "Phase-18-TypeScript-Frontend",
                "Phase-19-Advanced-Patterns-Architecture",
                "Phase-20-Deployment-CICD",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-emerald-500 shrink-0 mt-0.5"
                      size={20}
                    />
                    <span className="text-slate-300 font-medium text-sm md:text-base leading-snug">
                      {item}
                    </span>
                  </div>
                  {i < 2 && (
                    <a
                      href={`/Full-Stack-Self-Placed-Course/Frontend/${item}.pdf`}
                      download={`${item}.pdf`}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-wider rounded border border-indigo-500/20 hover:bg-indigo-500 hover:text-white transition-all shrink-0 cursor-pointer"
                      title="Download Demo"
                    >
                      <Download size={14} />
                      <span className="hidden sm:inline">Demo</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Backend Track */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-violet-500/30 transition-all">
            <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-6">
              <div className="p-3 bg-violet-500/10 rounded-lg text-violet-400">
                <Server className="text-violet-400" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-white">
                Backend Engineering
              </h3>
            </div>
            <ul className="space-y-3 h-[400px] md:h-[600px] overflow-y-auto pr-2 sm:pr-4 custom-scrollbar">
              {[
                "Phase-01-How-The-Internet-Works",
                "Phase-02-NodeJS-Fundamentals",
                "Phase-03-ExpressJS-Fundamentals",
                "Phase-04-HTTP-Deep-Dive",
                "Phase-05-Middleware-In-Depth",
                "Phase-06-Routing-Advanced",
                "Phase-07-Request-Response-Cycle",
                "Phase-08-REST-API-Design",
                "Phase-09-Database-Fundamentals",
                "Phase-10-Authentication-Authorization",
                "Phase-11-Error-Handling-Logging",
                "Phase-12-File-Uploads-Streams",
                "Phase-13-Security-Best-Practices",
                "Phase-14-Testing-Backend",
                "Phase-15-Caching-Performance",
                "Phase-16-WebSockets-Realtime",
                "Phase-17-Task-Queues-Background-Jobs",
                "Phase-18-Microservices-Architecture",
                "Phase-19-Deployment-DevOps",
                "Phase-20-Scaling-Advanced-Patterns",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-emerald-500 shrink-0 mt-0.5"
                      size={20}
                    />
                    <span className="text-slate-300 font-medium text-sm md:text-base leading-snug">
                      {item}
                    </span>
                  </div>
                  {i < 2 && (
                    <a
                      href={`/Full-Stack-Self-Placed-Course/Backend/${item}.pdf`}
                      download={`${item}.pdf`}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-wider rounded border border-indigo-500/20 hover:bg-indigo-500 hover:text-white transition-all shrink-0 cursor-pointer"
                      title="Download Demo"
                    >
                      <Download size={14} />
                      <span className="hidden sm:inline">Demo</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Pricing Plan */}
      <section
        id="pricing"
        className="py-24 bg-slate-900 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Simple, Honest Pricing
            </h2>
            <p className="text-lg text-slate-400">
              Invest in your career. Pay once, own it forever.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start max-w-7xl mx-auto">
            {/* Frontend Tier */}
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 relative flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-2">Frontend</h3>
              <p className="text-slate-400 text-sm mb-6">
                Frontend Mastery Blueprint
              </p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">₹299</span>
              </div>
              <a
                href="https://rzp.io/l/your-frontend-link" /* UPDATE THIS LINK */
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-colors mb-8 mt-auto text-center inline-block"
              >
                Buy Frontend
              </a>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-300 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span>PDF Roadmaps for Frontend</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span>All Frontend Practice Code</span>
                </li>
              </ul>
            </div>

            {/* Backend Tier */}
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 relative flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-2">Backend</h3>
              <p className="text-slate-400 text-sm mb-6">
                Backend Engineering Blueprint
              </p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">₹299</span>
              </div>
              <a
                href="https://rzp.io/l/your-backend-link" /* UPDATE THIS LINK */
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-colors mb-8 mt-auto text-center inline-block"
              >
                Buy Backend
              </a>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-300 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span>PDF Roadmaps for Backend</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span>All Backend Practice Code</span>
                </li>
              </ul>
            </div>

            {/* Pro Tier (Highlighted) */}
            <div className="bg-gradient-to-b from-indigo-900/40 to-slate-950 border border-indigo-500 rounded-3xl p-8 relative transform xl:-translate-y-4 shadow-2xl shadow-indigo-500/10 z-10 flex flex-col h-full">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-500 to-violet-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                Most Popular
              </div>
              <h3 className="text-xl font-bold text-indigo-300 mb-2">Pro</h3>
              <p className="text-slate-300 text-sm mb-6">
                The Full-Stack Blueprint
              </p>
              <div className="mb-6">
                <span className="text-5xl font-extrabold text-white">₹499</span>
              </div>
              <a
                href="https://rzp.io/l/your-pro-link" /* UPDATE THIS LINK */
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-4 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 mb-8 mt-auto text-center inline-block"
              >
                Buy Pro Bundle
              </a>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-200 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span className="font-semibold">
                    Both Frontend & Backend PDFs
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-200 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span>All Practice Code repositories</span>
                </li>
                <li className="flex items-start gap-3 text-slate-200 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span>Lifetime access to updates</span>
                </li>
              </ul>
            </div>

            {/* Mentorship Tier */}
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 relative flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-2">Mentorship</h3>
              <p className="text-slate-400 text-sm mb-6">
                Pro Bundle + 1-on-1 Review
              </p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">₹999</span>
              </div>
              <a
                href="https://rzp.io/l/your-mentorship-link" /* UPDATE THIS LINK */
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-colors mb-8 border border-slate-700 mt-auto text-center inline-block"
              >
                Apply for Mentorship
              </a>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-300 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span>Everything in Pro</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span className="font-semibold">
                    Personalized Resume Review
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-300 text-sm">
                  <Check
                    className="text-indigo-400 shrink-0 mt-0.5"
                    size={18}
                  />
                  <span>Architectural guidance via email</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lead Magnet / Footer */}
      <footer className="py-20 border-t border-slate-800 relative overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 z-0"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl -translate-y-1/2 z-0"></div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-slate-900 border border-slate-800 rounded-full mb-6">
            <Lock className="text-slate-400" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Not sure if this is for you?
          </h2>
          <p className="text-slate-400 mb-8">
            Download Phase 01 to phase 02 of Frontend and backend completely{" "}
            <strong className="text-emerald-400 font-semibold">FREE</strong> to
            check the quality before you buy.
          </p>

          <div className="flex justify-center mb-16 px-4">
            <a
              href="#curriculum"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 bg-white text-slate-950 font-bold rounded-xl hover:bg-slate-200 transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto text-sm sm:text-base"
            >
              <Download size={20} className="shrink-0" />
              <span>
                Download{" "}
                <span className="hidden sm:inline">
                  Samples from Curriculum
                </span>
                <span className="sm:hidden">Samples</span>
              </span>
            </a>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-300">Avinash Sharma</span> ©{" "}
              {new Date().getFullYear()}
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-300 transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlueprintSalesPage;
