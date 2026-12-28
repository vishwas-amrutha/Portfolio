import { Project } from "@/components/ProjectCard";

export const projects: Project[] = [
    // Work at IIB
    {
        id: "iib-cicd",
        title: "Production CI/CD Ownership at IIB",
        category: "CI/CD / DevSecOps",
        projectType: "work",
        companyName: "IIB",
        description:
            "Own the delivery pipeline for 20+ production services at the Insurance Information Bureau of India: Bitbucket Pipelines, SonarCloud/SonarQube quality gates, Levo runtime API security checks, UAT deployments and a manual approval gate before production.",
        techStack: [
            "Bitbucket Pipelines",
            "SonarCloud / SonarQube",
            "Levo",
            "Docker",
            "Kubernetes",
            "Linux",
            "Nginx",
            "Apache / Tomcat",
            "Python",
        ],
        highlights: [
            "CI/CD ownership and automation for 20+ production services across UAT and production",
            "Code-quality and security gates in every pipeline, with runtime API security checks before release",
            "Containerised deployments and troubleshooting across Docker, Kubernetes and Linux servers",
            "Python automation for repetitive operational and deployment tasks",
            "Production incident support, root-cause analysis and release/rollback handling",
        ],
    },

    // Personal / project-based work
    {
        id: "aws-observability-platform",
        title: "AWS DevOps & Observability Platform",
        category: "Cloud / Observability — Project",
        projectType: "personal",
        description:
            "A project-based AWS platform built to practise production-style DevOps end to end: infrastructure as code, GitOps delivery to EKS, and full observability with metrics, dashboards and distributed tracing.",
        techStack: [
            "AWS EKS",
            "Terraform",
            "GitHub Actions",
            "Argo CD",
            "Helm",
            "OpenTelemetry",
            "Prometheus",
            "Grafana",
            "Jaeger",
        ],
        highlights: [
            "Provisioned AWS infrastructure with Terraform and deployed workloads to EKS",
            "GitHub Actions CI with Argo CD GitOps delivery and Helm-packaged releases",
            "OpenTelemetry instrumentation with Prometheus metrics, Grafana dashboards and Jaeger tracing",
            "Built as a hands-on project to deepen AWS, Kubernetes and observability skills",
        ],
        githubUrl: "https://github.com/vishwas-amrutha",
    },
    {
        id: "three-tier-devsecops",
        title: "Three-Tier DevSecOps Project",
        category: "DevSecOps / Kubernetes — Project",
        projectType: "personal",
        description:
            "A three-tier application (React, Node.js, PostgreSQL) delivered to EKS with security scanning at every stage of the pipeline and hardened Kubernetes networking.",
        techStack: [
            "React",
            "Node.js",
            "PostgreSQL",
            "EKS Auto Mode",
            "Terraform",
            "GHCR",
            "Argo CD",
            "Trivy",
            "Hadolint",
            "Checkov",
        ],
        highlights: [
            "Image, Dockerfile and IaC scanning with Trivy, Hadolint and Checkov in CI",
            "GitOps delivery with Argo CD and container images published to GHCR",
            "Kubernetes NetworkPolicies and container hardening for the three tiers",
            "Infrastructure provisioned with Terraform on EKS Auto Mode",
        ],
        githubUrl: "https://github.com/vishwas-amrutha",
    },
    {
        id: "sky-neuro",
        title: "SKY Neuro Hospital Website",
        category: "Freelance Work",
        projectType: "work",
        companyName: "SKY Neuro Hospital (Freelance)",
        description:
            "Freelance work: designed, built and shipped the public website for SKY Neuro Hospital end to end, with Next.js and a Prisma/PostgreSQL backend.",
        techStack: ["Next.js", "Prisma", "PostgreSQL", "REST APIs"],
        highlights: [
            "Built and shipped a production hospital website end to end",
            "Migrated the backend to Prisma with PostgreSQL and custom authentication",
        ],
        demoUrl: "https://skyneuro.in/",
    },
    {
        id: "ipran",
        title: "iPRAN — Enterprise Insurance Application",
        category: "Earlier Work / Security",
        projectType: "work",
        companyName: "IIB",
        description:
            "Earlier feature work at IIB on iPRAN, an industry application used by general insurers in India: authentication migration, session binding, OTP/login rate limiting, reCAPTCHA and SMTP alerts.",
        techStack: [
            "Angular 16",
            "FastAPI",
            "MS SQL Server",
            "reCAPTCHA",
            "SMTP Alerts",
        ],
        highlights: [
            "Migrated authentication to an in-application login with session binding",
            "Built login/OTP rate limiting, account lockout and admin unlock flows",
            "Integrated reCAPTCHA and SMTP alerting against automated attacks",
        ],
    },
];
