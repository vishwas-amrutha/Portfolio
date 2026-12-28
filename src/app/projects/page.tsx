import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Production CI/CD at IIB and project-based AWS, EKS, Terraform, GitOps, observability and DevSecOps builds.",
};

export default function ProjectsPage() {
    return (
        <div className="py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="animate-fade-in">
                    <SectionHeading
                        title="Projects"
                        subtitle="Production CI/CD work at IIB, plus project-based AWS, Kubernetes and DevSecOps builds."
                    />
                </div>

                {/* Projects Grid */}
                <div className="space-y-8">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className={`animate-fade-in delay-${(index + 1) * 100}`}
                        >
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </div>

                {/* Additional Info */}
                <div className="mt-16 animate-fade-in delay-300">
                    <div className="bg-secondary border border-border rounded-2xl p-8 text-center">
                        <h3 className="text-xl font-semibold mb-4">
                            Want to see more?
                        </h3>
                        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                            More code and project work is on my GitHub. Feel free to reach out to
                            discuss DevOps, Cloud, SRE or Platform opportunities.
                        </p>
                        <a
                            href="/contact"
                            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                        >
                            Get in touch
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
