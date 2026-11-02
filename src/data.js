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
    title: "Java Backend Development",
    text: "Build and improve reliable backend systems, APIs, and services that support your business.",
    points: ["Core Java & Advanced Java", "Spring Boot & Spring Framework", "REST API development & integration", "Microservices architecture", "Enhancement & optimization"]
  },
  {
    icon: UsersRound,
    title: "Offshore Java Engineering Teams",
    text: "Extend your engineering capacity with skilled professionals based in India.",
    points: ["Dedicated Java developers in India", "Remote support for US projects", "Flexible team scaling", "Works with your architects & PMs"]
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
  "Java 17/21", "Spring Boot", "Spring Cloud", "Hibernate / JPA", "REST APIs", "Microservices",
  "PostgreSQL", "MySQL", "Oracle", "Kafka", "Docker", "Kubernetes", "AWS", "Git", "Jenkins", "JUnit"
];

export const steps = [
  { icon: Search, title: "Understand", text: "We align on your requirements, project goals, technology, and delivery expectations." },
  { icon: UserPlus, title: "Build the team", text: "We identify suitable India-based Java professionals for your project needs." },
  { icon: MessagesSquare, title: "Collaborate", text: "Our engineers work remotely with your team using agreed tools and workflows." },
  { icon: Rocket, title: "Deliver & improve", text: "We focus on maintainable code, clear communication, and continuous improvement." }
];

export const engagementModels = [
  {
    icon: Users,
    name: "Dedicated Team",
    tagline: "Long-term capacity",
    text: "Full-time Java engineers who work as an extension of your in-house team, following your processes and priorities.",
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
  { title: "Skilled Java talent", text: "Engineers with hands-on Core Java, Spring Boot, and microservices experience." },
  { title: "Cost-effective delivery", text: "Offshore engineering support that stretches your budget further." },
  { title: "Flexible engagement", text: "Dedicated teams, time & materials, or fixed-scope work." },
  { title: "Code quality focus", text: "Readable, tested, maintainable code reviewed before it ships." },
  { title: "US time-zone overlap", text: "Agreed overlap hours for stand-ups, reviews, and quick decisions." },
  { title: "Confidentiality first", text: "NDAs, access controls, and respect for your IP and data." }
];

export const faqs = [
  {
    q: "Where is your team located?",
    a: "Our entire team is based in Hyderabad, India. Fractnova operates from India only and does not have branches in other countries. We work remotely with clients in the United States and globally."
  },
  {
    q: "How do you handle the time-zone difference with US teams?",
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
