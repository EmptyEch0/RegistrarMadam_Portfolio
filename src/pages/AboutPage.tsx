import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/section-heading";
import { 
  Briefcase, 
  Users, 
  Target, 
  Lightbulb, 
  Quote, 
  GraduationCap, 
  Award, 
  Sparkles,
  CheckCircle2,
  FolderGit2,
  BookOpen,
  ArrowRight,
  Compass
} from "lucide-react";
import RegistrarImage from "../assets/Registrar.jpeg";

const AboutPage = () => {
  const expertise = [
    {
      icon: Briefcase,
      title: "Academic Administration",
      description:
        "Expert in managing complex academic operations, policy formulation, and institutional governance at the highest levels.",
    },
    {
      icon: Users,
      title: "Leadership & Governance",
      description:
        "Proven track record of leading diverse teams, committees, and boards to achieve institutional excellence.",
    },
    {
      icon: Target,
      title: "Strategic Planning",
      description:
        "Skilled in developing and implementing strategic initiatives for institutional growth and academic excellence.",
    },
    {
      icon: Lightbulb,
      title: "Policy Development",
      description:
        "Extensive experience in drafting and implementing academic policies aligned with national education frameworks.",
    },
  ];

  const highlights = [
    { label: "Experience", value: "24+ Years", sub: "Teaching & Research" },
    { label: "Former Registrar", value: "JNTU-GV", sub: "2023 – 2026" },
    { label: "Current Leadership", value: "Director", sub: "Academic Planning" },
    { label: "Specialization", value: "CSE", sub: "B.Tech, M.Tech, Ph.D." },
  ];

  // Academic & Research Highlights, from the 2026 biodata
  const researchStats = [
    ["6", "Ph.D. Awarded"], ["2", "Ph.D. Submitted"], ["8", "Ph.D. Ongoing Scholars"],
    ["53", "International Journal Papers"], ["22", "International Conference Papers"], ["6", "National Conference Papers"],
    ["2", "Books Authored"], ["5", "Book Chapters"], ["5", "Patents / Designs Published"],
    ["24", "Invited Talks"], ["10", "Sessions Chaired"], ["2", "Countries Visited (USA, Malaysia)"],
  ];

  const interests = [
    "Artificial Intelligence", "Machine Learning", "Deep Learning", "IoT",
    "AIoT", "Data Mining", "Soft Computing", "Quantum Computing",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 bg-gradient-to-b from-cream-dark via-cream/40 to-background overflow-hidden">
        {/* Subtle Grid Pattern Background */}
        <div 
          className="absolute inset-0 opacity-[0.04]" 
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.15) 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }}
        />
        
        {/* Decorative Blur Elements for Depth */}
        <div className="absolute top-20 right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container-wide px-4 sm:px-6 lg:px-12 xl:px-16 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/15 text-accent rounded-full text-xs font-semibold tracking-wider uppercase mb-5 border border-accent/25 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Sparkles size={13} className="text-accent" />
            <span>Institutional Leader & Educator</span>
          </div>

          {/* Main Title with Fade-In Animation */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-4 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
            About Dr. G. Jaya Suma
          </h1>

          {/* Gold Accent Underline */}
          <div className="mx-auto h-1.5 w-24 bg-accent rounded-full mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150" />

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            A distinguished career dedicated to academic excellence, innovative pedagogy, and transformative institutional leadership.
          </p>
        </div>
      </section>

      {/* Biography Section (Full Width Grid) */}
      <section className="pt-8 sm:pt-12 pb-20">
        <div className="container-wide px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 xl:gap-14 items-start">
            
            {/* Profile Image & Executive Card (Left Column) */}
            <div className="lg:col-span-5 xl:col-span-4 animate-fade-in-up">
              <div className="lg:sticky lg:top-28 space-y-5">
                <div className="relative group">
                  {/* Decorative subtle backdrop glow */}
                  <div className="absolute -inset-1.5 bg-gradient-to-tr from-accent/30 via-primary/20 to-secondary/30 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition duration-500" />
                  
                  <div className="relative rounded-2xl overflow-hidden border border-border/80 bg-card shadow-2xl">
                    <div className="aspect-[3/4] w-full max-h-[480px] overflow-hidden bg-muted/40">
                      <img
                        src={RegistrarImage}
                        alt="Dr. G. Jaya Suma - Professor & Director, Academic Planning"
                        className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500 ease-out"
                        loading="lazy"
                      />
                    </div>

                    {/* Image Footer Info Card */}
                    <div className="p-5 bg-card/95 backdrop-blur-sm border-t border-border/60">
                      <h3 className="font-serif text-xl font-bold text-primary">
                        Dr. G. Jaya Suma
                      </h3>
                      <p className="text-sm font-medium text-accent mt-0.5">
                        Director, Academic Planning
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Professor of IT · BoS Chairperson, JNTU-GV
                      </p>

                      <div className="mt-4 pt-3 border-t border-border/60 flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 bg-primary/5 text-primary rounded text-[11px] font-medium border border-primary/10">
                          Former University Registrar (2023–2026)
                        </span>
                        <span className="px-2.5 py-1 bg-accent/10 text-accent rounded text-[11px] font-medium border border-accent/20">
                          Specialization: CSE
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Highlight Stats under photo */}
                <div className="grid grid-cols-2 gap-3">
                  {highlights.map((h, i) => (
                    <div 
                      key={i} 
                      className="p-3.5 rounded-xl bg-card border border-border/60 shadow-sm hover:border-accent/40 transition-colors"
                    >
                      <span className="text-[11px] uppercase tracking-wider text-muted-foreground block font-medium">
                        {h.label}
                      </span>
                      <div className="text-base sm:text-lg font-bold text-primary font-serif mt-0.5">
                        {h.value}
                      </div>
                      <span className="text-xs text-muted-foreground block">
                        {h.sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Biography Content (Right Column) */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
              <div className="border-l-4 border-accent pl-5">
                <span className="text-xs uppercase tracking-wider font-semibold text-accent block mb-1">
                  Profile & Experience
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
                  Professional Biography
                </h2>
              </div>

              <div className="space-y-5 text-foreground/85 leading-relaxed text-base sm:text-[17px]">
                <p className="hover:text-foreground transition-colors">
                  Dr. G. Jayasuma holds a B.Tech, M.Tech, and Ph.D. in Computer
                  Science & Engineering with specialization in Data Mining, and has over 24
                  years of experience in teaching, research, and academic
                  administration of engineering education. She has served as Head of the
                  Department of Information Technology at JNTU-GV, University
                  College of Engineering, Vizianagaram (2014–2022), and as the
                  University Registrar of JNTU-GV (2023–2026). She is currently
                  serving as Professor of Information Technology and Director,
                  Academic Planning at JNTU-GV, Vizianagaram, Andhra Pradesh,
                  alongside her roles as BoS Chairperson for IT, AI & Emerging
                  Technologies and Coordinator of the Quantum Amaravati
                  Innovation Centre (QAIC).
                </p>

                <p className="hover:text-foreground transition-colors">
                  She has held key leadership roles including Director, Alumni
                  Relations; Director, Industry Institute Interaction, Placements
                  & Training (IIIP&T); Director (i/c), Faculty Development Cell;
                  Director of Academic Audit & Planning (i/c) & OSD; Special
                  Officer, Tribal Engineering College, Kurupam; IQAC Coordinator;
                  and Executive Council Member of JNTU-GV (2022–2025), contributing
                  significantly to faculty empowerment, industry collaboration,
                  and student career development.
                </p>

                <p className="hover:text-foreground transition-colors">
                  Author of Artificial Intelligence of Things (AIoT): Foundations,
                  Architecture and Applications (PHI, 2026) and Artificial
                  Intelligence & Machine Learning (2022), she has guided 6 Ph.D.
                  scholars and received the Lifetime Achievement Award for
                  Academic Leadership (2024). Dr. Jayasuma continues to play a vital
                  role in advancing the academic and institutional growth of
                  JNTU-GV.
                </p>
              </div>

              {/* Vision Statement Quote Card */}
              <blockquote className="relative border-l-4 border-accent p-6 sm:p-8 bg-gradient-to-r from-accent/10 via-accent/5 to-card rounded-r-2xl shadow-sm my-8 border border-border/50">
                <Quote className="absolute top-5 right-6 w-12 h-12 text-accent/15 -scale-x-100 pointer-events-none" />
                <p className="font-serif text-lg sm:text-xl italic text-foreground/95 leading-relaxed mb-4 relative z-10">
                  "I extend my sincere gratitude to all for your continued
                  support and commitment to the college. Together, we strive
                  to promote educational excellence through a strong
                  value-based and research-oriented academic environment. Our
                  goal is to empower students with knowledge, character, and
                  leadership skills, preparing them to contribute meaningfully
                  to society."
                </p>
                <div className="pt-3 border-t border-accent/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 relative z-10">
                  <div className="font-serif font-bold text-primary text-base sm:text-lg">
                    — Dr. G. Jayasuma
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-accent tracking-wide">
                    Professor & Director, Academic Planning, JNTU-GV
                  </div>
                </div>
              </blockquote>

              {/* Core Administrative Milestones summary card */}
              <div className="card-institutional p-6 rounded-xl border border-border/60 bg-gradient-to-br from-card to-muted/20">
                <h4 className="font-serif text-lg font-semibold text-primary mb-3 flex items-center gap-2">
                  <Award className="text-accent" size={18} />
                  <span>Key Administrative Milestones</span>
                </h4>
                <div className="grid sm:grid-cols-2 gap-3 text-sm text-foreground/80">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>Spearheaded university-wide digital governance and student academic records</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>Established collaborative industry-academia MoUs and placement training</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>Supervised academic audit & curriculum revisions aligned with NEP guidelines</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>BoS Chairperson for IT, AI & Emerging Technologies, shaping university curricula and standards</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Academic & Research Highlights */}
      <section className="pb-20">
        <div className="container-wide px-4 sm:px-6 lg:px-12 xl:px-16">
          <SectionHeading
            title="Academic & Research Highlights"
            subtitle="Research guidance, publications and scholarly output at a glance"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {researchStats.map(([n, label]) => (
              <div key={label} className="p-4 rounded-xl bg-card border border-border/60 border-t-4 border-t-accent text-center shadow-sm">
                <div className="font-serif text-3xl font-bold text-primary">{n}</div>
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground block mt-1 leading-snug">{label}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {interests.map((t) => (
              <span key={t} className="px-3.5 py-1 rounded-full border border-accent/40 bg-accent/5 text-sm text-primary">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="section-padding bg-gradient-to-br from-muted/40 via-muted/20 to-background border-t border-b border-border/40">
        <div className="container-wide px-4 sm:px-6 lg:px-12 xl:px-16">
          <SectionHeading
            title="Areas of Expertise"
            subtitle="Core competencies developed through decades of academic leadership and research"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
            {expertise.map((item, index) => (
              <div
                key={index}
                className="card-institutional p-6 sm:p-7 text-center group hover:border-accent hover:shadow-xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up rounded-xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <item.icon
                    size={28}
                    className="text-accent group-hover:text-accent-foreground transition-colors"
                  />
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground/80 transition-colors">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Academic Portals & Contributions (Replaced 3 Cards with Navigation Arrows) */}
      <section className="section-padding">
        <div className="container-wide px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="text-center max-w-3xl mx-auto mb-14 animate-fade-in-up">
            <div className="inline-flex items-center justify-center gap-2 mb-3">
              <Compass className="h-6 w-6 text-accent" />
              <span className="text-xs uppercase tracking-wider font-semibold text-accent">Key Portals & Contributions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary font-serif mb-4">
              Projects, Contributions & Portals
            </h2>
            <div className="mx-auto h-1 w-20 bg-accent rounded-full mb-4" />
            <p className="text-muted-foreground text-base sm:text-lg">
              Explore mentored innovations, scholarly research publications, and interactive computer science learning environments.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1: Projects */}
            <Link
              to="/projects"
              className="group card-institutional p-7 sm:p-8 rounded-xl border-t-4 border-t-accent hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between animate-fade-in-up"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent transition-colors">
                  <FolderGit2 className="h-6 w-6 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-primary mb-3 group-hover:text-accent transition-colors flex items-center justify-between">
                  <span>Projects</span>
                  <ArrowRight className="h-5 w-5 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-foreground/80 text-sm sm:text-base leading-relaxed group-hover:text-foreground transition-colors">
                  A showcase of state-of-the-art platforms, research prototypes, and student innovations mentored under Dr. G. Jaya Suma at JNTU-GV, featuring developer credits, live web applications, and source repositories.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-accent">
                <span className="group-hover:underline">Explore Projects</span>
                <span className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground group-hover:translate-x-1 transition-all">
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            {/* Card 2: Contributions */}
            <Link
              to="/publications"
              className="group card-institutional p-7 sm:p-8 rounded-xl border-t-4 border-t-secondary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-5 group-hover:bg-secondary transition-colors">
                  <BookOpen className="h-6 w-6 text-secondary group-hover:text-secondary-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-primary mb-3 group-hover:text-secondary transition-colors flex items-center justify-between">
                  <span>Contributions</span>
                  <ArrowRight className="h-5 w-5 text-secondary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-foreground/80 text-sm sm:text-base leading-relaxed group-hover:text-foreground transition-colors">
                  Explore academic research papers, peer-reviewed international journals, conference proceedings, patents, research citations, and Ph.D. scholars guided across Computer Science and Data Mining.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary">
                <span className="group-hover:underline">View Contributions</span>
                <span className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:translate-x-1 transition-all">
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            {/* Card 3: QLearn */}
            <Link
              to="/qlearn"
              className="group card-institutional p-7 sm:p-8 rounded-xl border-t-4 border-t-primary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between animate-fade-in-up"
              style={{ animationDelay: '200ms' }}
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors">
                  <GraduationCap className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-primary mb-3 group-hover:text-primary/80 transition-colors flex items-center justify-between">
                  <span>QLearn</span>
                  <ArrowRight className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-foreground/80 text-sm sm:text-base leading-relaxed group-hover:text-foreground transition-colors">
                  Interactive learning portal featuring 10-module comprehensive lecture roadmaps, syllabus tracking, interactive computer science word puzzles, and student self-assessment modules.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-primary">
                <span className="group-hover:underline">Launch QLearn Portal</span>
                <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-1 transition-all">
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
