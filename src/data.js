import {
  Code2, Layers3, UsersRound, Wrench, Search, UserPlus, MessagesSquare, Rocket,
  Clock4, Users, FileCheck2
} from "lucide-react";

export const navLinks = [
  { id: "services", label: "Services" },
  { id: "approach", label: "Approach" },
  { id: "engagement", label: "Engagement" },
  { id: "why-us", label: "Why us" },
  { id: "faq", label: "FAQ" }
];

export const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    text: "Build and improve reliable applications, APIs, and services on the platform your business runs on.",
    points: ["Java, .NET, Python & Node.js", "Web front-ends (React, Angular)", "REST API development & integration", "Microservices & cloud-native apps", "Enhancement & optimization"]
  },
  {
    icon: UsersRound,
    title: "Dedicated Engineering Teams",
    text: "Extend your engineering capacity with skilled professionals based in India.",
    points: ["Dedicated developers in India", "Remote support for global projects", "Flexible team scaling", "Works with your architects & PMs"]
  },
  {
    icon: Layers3,
    title: "IT Consulting & Engineering",
    text: "Turn technical requirements into practical, maintainable software solutions.",
    points: ["Technical consulting & implementation", "Application development & enhancement", "Database integration & backend services", "Code reviews & performance"]
  },
  {
    icon: Wrench,
    title: "Application Support",
    text: "Keep existing applications dependable with ongoing maintenance and improvements.",
    points: ["Production issue analysis & resolution", "Bug fixing & troubleshooting", "Existing application maintenance", "Ongoing technical support"]
  }
];

export const techStack = [
  "Java", "Spring Boot", ".NET / C#", "Python", "Node.js", "React", "Angular", "REST APIs", "Microservices",
  "PostgreSQL", "MySQL", "Oracle", "Kafka", "Docker", "Kubernetes", "AWS", "Azure", "Git", "Jenkins", "JUnit"
];

export const steps = [
  { icon: Search, title: "Understand", text: "We align on your requirements, project goals, technology, and delivery expectations." },
  { icon: UserPlus, title: "Build the team", text: "We identify suitable India-based professionals for your project needs." },
  { icon: MessagesSquare, title: "Collaborate", text: "Our engineers work remotely with your team using agreed tools and workflows." },
  { icon: Rocket, title: "Deliver & improve", text: "We focus on maintainable code, clear communication, and continuous improvement." }
];

export const engagementModels = [
  {
    icon: Users,
    name: "Dedicated Team",
    tagline: "Long-term capacity",
    text: "Full-time engineers who work as an extension of your in-house team, following your processes and priorities.",
    fits: ["Ongoing product development", "Stable, predictable capacity", "Direct day-to-day collaboration"],
    featured: true
  },
  {
    icon: Clock4,
    name: "Time & Materials",
    tagline: "Flexible scope",
    text: "Pay for the effort used. Best when requirements are evolving and you want to adjust direction as you go.",
    fits: ["Evolving requirements", "Enhancements & support", "Scale up or down as needed"]
  },
  {
    icon: FileCheck2,
    name: "Fixed Scope",
    tagline: "Defined deliverable",
    text: "A clearly defined piece of work delivered against an agreed scope, timeline, and acceptance criteria.",
    fits: ["Well-specified modules or APIs", "Proof of concept builds", "Migration tasks"]
  }
];

export const reasons = [
  { title: "Multi-platform talent", text: "Engineers with hands-on experience across Java, .NET, Python, JavaScript, and cloud platforms." },
  { title: "Cost-effective delivery", text: "Offshore engineering support that stretches your budget further." },
  { title: "Flexible engagement", text: "Dedicated teams, time & materials, or fixed-scope work." },
  { title: "Code quality focus", text: "Readable, tested, maintainable code reviewed before it ships." },
  { title: "Time-zone overlap", text: "Agreed overlap hours for stand-ups, reviews, and quick decisions." },
  { title: "Confidentiality first", text: "NDAs, access controls, and respect for your IP and data." }
];

export const faqs = [
  {
    q: "Where is your team located?",
    a: "Our entire team is based in Hyderabad, India. Fractnova operates from India only and does not have branches in other countries. We work remotely with clients across the globe."
  },
  {
    q: "How do you handle the time-zone difference with our clients?",
    a: "We agree on overlap hours at the start of each engagement so our engineers can join stand-ups, sprint ceremonies, and reviews with your team. Asynchronous updates cover the rest of the day."
  },
  {
    q: "Can your engineers work inside our existing tools and processes?",
    a: "Yes. Our engineers adapt to your repositories, ticketing, CI/CD, and communication tools (for example Jira, GitHub/GitLab, Slack, or Teams) and follow your coding standards and review process."
  },
  {
    q: "How do you protect our code and confidential information?",
    a: "We sign NDAs before any project discussion that involves confidential details, use access only granted by you, and follow your security policies for accounts, devices, and data handling."
  },
  {
    q: "How quickly can we get started?",
    a: "It depends on the skills and team size you need. After an initial requirements discussion, we share suitable profiles and agree a start date that works for both sides."
  }
];
