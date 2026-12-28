export interface SkillCategory {
    name: string;
    skills: string[];
}

export const skillCategories: SkillCategory[] = [
    {
        name: "CI/CD",
        skills: [
            "Bitbucket Pipelines",
            "GitHub Actions",
            "SonarCloud / SonarQube Quality Gates",
            "Release Management",
            "Rollback Strategies",
            "Blue-Green / Canary Deployments",
        ],
    },
    {
        name: "Containers & Kubernetes",
        skills: [
            "Docker",
            "Docker Compose",
            "Kubernetes",
            "Helm",
            "Ingress",
            "RBAC",
            "Probes & Resource Limits",
            "HPA / Autoscaling",
            "NetworkPolicies",
        ],
    },
    {
        name: "AWS (Project-Based)",
        skills: [
            "EKS",
            "EC2",
            "VPC / Subnets / Security Groups",
            "IAM",
            "S3",
            "RDS",
            "Lambda",
            "Route 53",
            "ALB / ELB",
            "CloudWatch",
            "ECR",
        ],
    },
    {
        name: "IaC & GitOps",
        skills: [
            "Terraform",
            "Argo CD",
            "GitOps",
            "Kustomize",
            "Ansible",
            "Git",
        ],
    },
    {
        name: "Observability",
        skills: [
            "Prometheus",
            "Grafana",
            "OpenTelemetry",
            "Jaeger",
            "Distributed Tracing",
            "Logging & Alerting",
            "SLI / SLO",
            "Incident Management & RCA",
        ],
    },
    {
        name: "Security / DevSecOps",
        skills: [
            "Levo Runtime API Security",
            "SAST / DAST",
            "Trivy",
            "Checkov",
            "Vulnerability Scanning",
            "Secrets Management",
            "OWASP",
            "SSL / TLS",
        ],
    },
    {
        name: "Scripting & Automation",
        skills: [
            "Python",
            "Bash",
            "REST APIs",
            "YAML / JSON",
            "Cron",
            "systemd",
        ],
    },
    {
        name: "Linux & Networking",
        skills: [
            "Linux Administration",
            "Nginx Reverse Proxy",
            "Apache / Tomcat",
            "DNS",
            "TCP/IP",
            "Load Balancing",
            "SSH",
            "NAT Gateway / Route Tables",
        ],
    },
];
