// All personal content is in this file. The source is the resume of November 2026.
// To mark text that is not final, put it in [square brackets].
// While such text remains, the site shows a draft notice and blocks search engines.

export const profile = {
  name: 'Naveen Avuthu',
  role: 'DevOps and site reliability engineer',
  intro:
    'I automate cloud infrastructure, delivery pipelines, and monitoring. I have more than 6 years of DevOps and SRE experience, most of it in financial services.',
  location: 'Hyderabad, India',
  availability: '',

  // Set a value to '' to hide its link.
  email: 'avuthunaveen@outlook.com',
  github: 'https://github.com/naveenavuthuu',
  linkedin: 'https://www.linkedin.com/in/Naveen-avuthuu/',
  // Put the PDF in public/, then set this to its file name, such as 'resume.pdf'.
  // The resume of November 2026 shows a phone number. Remove the number before you publish the PDF.
  resume: '',

  experience: [
    {
      role: 'DevOps/SRE Engineer',
      company: 'Cognizant Technology Services',
      period: 'May 2025 to present',
      points: [
        'Defined and monitored SLIs, SLOs, and SLAs for critical services in Datadog, and tracked error budgets.',
        'Automated AWS provisioning with Terraform and Ansible, which improved infrastructure scalability by 30%.',
        'Ran container workloads on Amazon EKS with Docker and Kubernetes.',
        'Delivered an MLOps proof of concept with automated CI/CD pipelines for model training and deployment.',
        'Built UiPath automations that save approximately 15 minutes of manual work each day.',
      ],
    },
    {
      role: 'DevOps/SRE Engineer (Technology Lead)',
      company: 'Broadridge Financial Solutions',
      period: 'September 2022 to May 2025',
      points: [
        'Designed Jenkins CI/CD pipelines for deployment and provisioning, which improved deployment speed by 40%.',
        'Automated 70% of the setup work for virtual machines and databases in AWS with Terraform and Ansible.',
        'Led the integration of Datadog monitoring and alerts across cloud applications and infrastructure.',
        'Managed incident response for production systems, with 99% uptime.',
        'Set up secrets management with AWS Secrets Manager, vulnerability scans, and access control policies.',
      ],
    },
    {
      role: 'DevOps Engineer (Senior Member Technical)',
      company: 'Broadridge Financial Solutions',
      period: 'February 2020 to August 2022',
      points: [
        'Automated infrastructure configuration with Ansible, which decreased manual configuration tasks by 50%.',
        'Led the use of Terraform for consistent infrastructure deployment.',
        'Supported incident management and worked with teams to prevent repeat incidents, which improved system reliability by 20%.',
      ],
    },
    {
      role: 'Mainframe Production Support (Member Technical)',
      company: 'Broadridge Financial Solutions',
      period: 'August 2017 to January 2020',
      points: [
        'Scheduled batch jobs in TWS OPC for multiple clients, and corrected job failures and JCL.',
        'Coordinated problem management and root cause analysis.',
      ],
    },
  ],

  projects: [
    {
      name: 'Monitoring as Code framework',
      problem: 'Manual monitoring setup across more than 50 applications on an enterprise platform.',
      work: 'I contributed to a framework that defines monitoring in code. It enforces the same standards for names, tags, severity, and alerts.',
      tools: ['Python', 'Pulumi', 'Datadog'],
      link: '',
    },
    {
      name: 'AI copilot for monitoring',
      problem: 'Engineers wrote monitoring configuration by hand.',
      work: 'I designed and built an agent that changes plain-English requirements into validated YAML, ready to deploy. It decreased manual configuration work by 80%.',
      tools: ['AI agents', 'YAML'],
      link: '',
    },
    {
      name: 'Service mesh migration',
      problem: 'More than 30 microservices moved from Istio to Gloo Mesh.',
      work: 'The migration gave central mesh management and simpler policy enforcement. I also connected 3 to 4 EKS clusters with mTLS, traffic routing, and automated failover.',
      tools: ['Gloo Mesh', 'Istio', 'Amazon EKS'],
      link: '',
    },
  ],

  skills: [
    { area: 'Cloud', tools: ['AWS', 'Amazon EKS', 'AWS Secrets Manager'] },
    { area: 'Containers and service mesh', tools: ['Kubernetes', 'Docker', 'Istio', 'Gloo Mesh'] },
    { area: 'Infrastructure as code', tools: ['Terraform', 'Ansible', 'Pulumi'] },
    { area: 'Delivery', tools: ['Jenkins', 'Maven'] },
    { area: 'Observability', tools: ['Datadog'] },
    { area: 'Languages and systems', tools: ['Python', 'Shell scripting', 'Linux'] },
    { area: 'AI and machine learning', tools: ['MLOps', 'Claude', 'GitHub Copilot', 'AI agents'] },
    { area: 'Process automation', tools: ['UiPath'] },
  ],

  education: {
    degree: "Bachelor's degree in Computer Science Engineering",
    school: 'KL University',
    period: '2013 to 2017',
    grade: '8.9 CGPA',
  },
};

export const isDraft = JSON.stringify(profile).match(/"\[|\]"/) !== null;
