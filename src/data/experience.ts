export interface Experience {
    company: string;
    companyFull: string;
    role: string;
    duration: string;
    description: string;
    type: "current" | "past";
}

export const experience: Experience[] = [
    {
        company: "IIB",
        companyFull: "Insurance Information Bureau of India",
        role: "Software Engineer",
        duration: "Aug 2026 - Present",
        description:
            "Own CI/CD for 20+ production services: Bitbucket Pipelines with SonarCloud/SonarQube quality gates, Levo runtime API security checks, UAT deployments and manual production approval. Work across Docker, Kubernetes, Linux, Nginx and Apache/Tomcat, with Python automation, deployment support and production troubleshooting.",
        type: "current",
    },
    {
        company: "IIB",
        companyFull: "Insurance Information Bureau of India",
        role: "Graduate Engineer Trainee",
        duration: "Aug 2025 - Aug 2026",
        description:
            "Joined as a Graduate Engineer Trainee and grew into CI/CD ownership, deployments, code-quality and security checks, containers and troubleshooting for production services. Earlier feature work included iPRAN authentication and security improvements (Angular, FastAPI, MS SQL Server).",
        type: "past",
    },
];
