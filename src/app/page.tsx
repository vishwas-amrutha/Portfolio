import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillBadge } from "@/components/SkillBadge";
import { ProjectCard } from "@/components/ProjectCard";
import { FloatingProjectsButton } from "@/components/FloatingProjectsButton";
import { ScrollTopButton } from "@/components/ScrollTopButton";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative">
      {/* Floating button for About section */}
      <FloatingProjectsButton />
      {/* Scroll to top button for Projects section */}
      <ScrollTopButton />
      {/* Hero Section — Nova-inspired */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-14 lg:pt-28 lg:pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <p className="eyebrow mb-6">CI/CD / Kubernetes / AWS</p>
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.02]">
              Reliable delivery for<br />
              <span className="text-primary">production systems</span>
            </h1>
            <p className="mt-7 text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
              I am Vishwas Amrutha, a Software Engineer at IIB in Hyderabad owning CI/CD for 20+ production services — pipelines, quality and security gates, Kubernetes and AWS projects.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#projects" variant="primary" size="lg">See selected work</Button>
              <Button href="/Vishwas_Amrutha_Resume.pdf" variant="outline" size="lg">Download resume</Button>
            </div>
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold tracking-widest text-muted-foreground/70">
              <span className="font-normal tracking-normal">Working with</span>
              <span>KUBERNETES</span><span>DOCKER</span><span>AWS</span><span>TERRAFORM</span><span>ARGO CD</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[560px] animate-fade-in delay-200">
            <div className="blob overflow-hidden aspect-[4/5] sm:aspect-[5/5] bg-secondary">
              <Image src="/profile.jpeg" alt="Vishwas Amrutha" fill className="object-cover" priority />
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="bg-[#171412] text-white rounded-[2rem] px-6 py-12 shadow-[0_24px_60px_rgba(23,20,18,.18)] grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[["20+","production services"],["5","projects listed"],["8.6","B.Tech CGPA"],["2025","joined IIB"]].map(([n,l])=>(
              <div key={l} className="lg:border-r lg:border-white/15 last:border-0">
                <div className="text-4xl sm:text-5xl font-bold text-[#c99a7c]">{n}</div>
                <div className="mt-2 text-sm text-white/70">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise — numbered, Nova services style */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <p className="eyebrow mb-4">What I do</p>
          <h2 className="text-4xl md:text-5xl font-bold">Turning pipelines into<br /><span className="text-primary">real outcomes</span></h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl">End-to-end delivery support, from pipeline design to production troubleshooting and continued reliability.</p>
          <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-px bg-border border border-border rounded-3xl overflow-hidden">
            {[
              ["01.","CI/CD ownership","Bitbucket Pipelines and GitHub Actions with quality gates, UAT deployments and controlled production releases."],
              ["02.","Kubernetes & containers","Docker and Kubernetes deployments, troubleshooting, Nginx and Linux production support."],
              ["03.","Cloud & GitOps","Project-based AWS with Terraform, EKS, Helm and Argo CD delivery."],
              ["04.","Security & observability","SonarCloud, Levo, Prometheus, Grafana, OpenTelemetry and Jaeger in the delivery path."],
            ].map(([n,t,d])=>(
              <div key={n} className="bg-card p-7 hover:bg-secondary/60 transition-colors">
                <div className="text-primary font-semibold">{n}</div>
                <h3 className="mt-8 text-xl font-bold">{t}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            title="About Me"
            subtitle="Software Engineer at IIB — CI/CD, containers and production reliability"
          />

          {/* Professional Summary */}
          <div className="mb-16">
            <div className="bg-card border border-border rounded-3xl p-6 md:p-8">
              <h3 className="text-xl font-semibold mb-4 text-card-foreground">
                Professional Summary
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I am a Software Engineer at the{" "}
                  <span className="text-foreground font-medium">
                    Insurance Information Bureau of India (IIB)
                  </span>{" "}
                  in Hyderabad, where I own CI/CD for{" "}
                  <span className="text-foreground font-medium">
                    20+ production services
                  </span>
                  . I joined in August 2025 as a Graduate Engineer Trainee and was
                  promoted to Software Engineer in August 2026.
                </p>
                <p>
                  My day-to-day work is delivery and reliability:{" "}
                  <span className="text-foreground font-medium">Bitbucket Pipelines</span>{" "}
                  with{" "}
                  <span className="text-foreground font-medium">
                    SonarCloud/SonarQube quality gates
                  </span>{" "}
                  and{" "}
                  <span className="text-foreground font-medium">
                    Levo runtime API security checks
                  </span>
                  , UAT deployments, manual production approval, and troubleshooting
                  across{" "}
                  <span className="text-foreground font-medium">Docker</span>,{" "}
                  <span className="text-foreground font-medium">Kubernetes</span>,{" "}
                  <span className="text-foreground font-medium">Linux</span>, Nginx
                  and Apache/Tomcat, with Python automation.
                </p>
                <p>
                  Outside work I build project-based cloud platforms on{" "}
                  <span className="text-foreground font-medium">AWS</span> with{" "}
                  <span className="text-foreground font-medium">Terraform</span>,{" "}
                  <span className="text-foreground font-medium">EKS</span>, GitOps
                  (Argo CD, Helm) and observability (Prometheus, Grafana,
                  OpenTelemetry, Jaeger) — labelled as projects below, not
                  professional tenure. A development background (Next.js, FastAPI)
                  helps me debug the services I ship.
                </p>
              </div>
            </div>
          </div>

          {/* Experience Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8">
              <span className="gradient-text">Experience</span>
            </h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div
                  key={exp.company + exp.role}
                  className="bg-card border border-border rounded-3xl p-6 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="text-lg font-semibold text-card-foreground">
                        {exp.role}
                      </h4>
                      <p className="text-primary font-medium">
                        {exp.companyFull} ({exp.company})
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8">
              <span className="gradient-text">Education</span>
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="bg-card border border-border rounded-3xl p-6 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-semibold text-card-foreground">
                        {edu.institution}
                      </h4>
                      <p className="text-primary font-medium">{edu.degree}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                        {edu.year}
                      </span>
                      <p className="text-sm text-muted-foreground mt-2">
                        CGPA: <span className="text-foreground font-medium">{edu.cgpa}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8">
              <span className="gradient-text">Skills & Technologies</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillCategories.map((category, index) => (
                <div
                  key={category.name}
                  className={`bg-card border border-border rounded-3xl p-6 hover:border-primary/30 transition-all duration-300 ${index === skillCategories.length - 1 && skillCategories.length % 2 !== 0
                    ? "md:col-span-2"
                    : ""
                    }`}
                >
                  <h4 className="text-lg font-semibold mb-4 text-primary">
                    {category.name}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <SkillBadge key={skill} skill={skill} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            title="Projects"
            subtitle="Production CI/CD work at IIB, plus project-based AWS, Kubernetes and DevSecOps builds."
          />

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16">
            <div className="bg-secondary border border-border rounded-3xl p-8 text-center">
              <h3 className="text-xl font-semibold mb-4">
                Interested in working together?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I am open to DevOps, Cloud, SRE and Platform opportunities — happy to
                walk through my pipeline, Kubernetes and AWS project work.
              </p>
              <Button href="/contact" variant="primary" size="lg">
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
