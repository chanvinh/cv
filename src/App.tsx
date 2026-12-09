import styles from "./app.module.css";
import Container from "./components/container/container";
import Flex from "./components/flex/flex";
import Grid from "./components/grid/grid";
import ListBox from "./components/listbox/lisbox";
import Section from "./components/section/section";
import Sperator from "./components/sperator/sperator";
import Typography from "./components/typography/typography";

const linkStyle = { textDecoration: "none", color: "#3B82F6" };

const SKILLS: [string, string][] = [
  ["Languages:", "TypeScript, JavaScript, C#, Java, PHP, SQL, HTML5, CSS3/SCSS"],
  ["Frontend:", "React.js, Next.js (SSR, code splitting), Vue.js, Quasar, Redux Toolkit, Redux Saga, Pinia, React Hook Form, Formik, Yup, Zod, Bootstrap, Tailwind CSS, i18n"],
  ["Backend:", "ASP.NET Core, Java Spring Boot, PHP Laravel, Node.js (Express), RESTful API, JWT, RBAC"],
  ["Database:", "SQL Server, PostgreSQL, MySQL (schema design, query optimization)"],
  ["Testing & Quality:", "Jest, Vitest, React Testing Library, unit testing, code review, Detailed Design & UT documentation"],
  ["Tools:", "Git, GitLab, Docker, Postman, Figma, GitHub Copilot, Cursor AI"],
  ["Familiar with:", "Angular, React Native, MongoDB, Zustand, React Query, Material UI, Storybook, Web Accessibility"],
];

type Project = {
  name: string;
  period: string;
  role: string;
  stack: string;
  link?: string;
  award?: string;
  items: string[];
};

const PROJECTS: Project[] = [
  {
    name: "Financial Information System",
    period: "06/2026 - Present",
    role: "Full-Stack Developer · Team of 7",
    stack: "Vue.js, Quasar, Pinia, SCSS, Vitest, C#, ASP.NET Core, SQL Server",
    items: [
      "Owned the PDF generation, rendering and digital signature modules end-to-end (Vue.js/Quasar frontend, ASP.NET Core services).",
      "Built ASP.NET Core APIs and SQL Server queries for document metadata, versioning, approval status and signature audit history.",
      "Structured frontend state with Pinia and built reusable Quasar components for document lists, previews and approval screens.",
      "Turned stakeholders' compliance and document-workflow rules into technical design; diagnosed and hot-fixed defects during client UAT.",
      "Wrote Vitest unit tests for document-state and signing logic; adopted GitHub Copilot for service code and test-case generation, cutting feature delivery time by 20%.",
    ],
  },
  {
    name: "Pubcare — Clinic Queue Management SaaS",
    period: "04/2026 - Present",
    role: "Full-Stack Developer · Team of 5",
    stack: "Next.js, React, TypeScript, Redux Toolkit, React Hook Form, Jest, PHP Laravel, MySQL, Docker",
    items: [
      "Built patient queuing, online appointment booking and automated notifications with Next.js and Laravel.",
      "Implemented RBAC and strict validation for medical-staff APIs; refactored frontend state management.",
      "Designed MySQL tables for patients, appointments, queue tickets and staff roles; implemented Laravel migrations, Eloquent models and request validation.",
      "Built real-time queue status screens for reception and doctors, and multi-step booking forms with React Hook Form.",
      "Set up a Docker-based local environment so every developer runs the same stack; wrote Jest tests for booking and queue components.",
      "Led client requirement discussions and resolved critical UAT blockers before release.",
    ],
  },
  {
    name: "University Admission & Registration System",
    period: "05/2025 - 04/2026",
    role: "Frontend Developer · Team of 10",
    stack: "Next.js, React, TypeScript, Redux Toolkit, React Hook Form, Yup, i18n, Jest",
    award: "Project of the Year",
    items: [
      "Built responsive, SEO-friendly multi-step admission and registration flows with persistent state.",
      "Created a reusable validated form component library (React Hook Form + Yup), raising team development efficiency by 15% and reducing form submission errors.",
      "Integrated REST APIs for application submission, document upload, application status tracking and result lookup.",
      "Implemented multi-language support (i18n) and applied Next.js SSR/SSG, code splitting and lazy-loaded routes.",
      "Maintained unit test coverage with Jest and consistent frontend coding standards.",
    ],
  },
  {
    name: "Hospitality Management System",
    period: "05/2024 - 05/2025",
    role: "Full-Stack Developer · Team of 20",
    stack: "Next.js, React, TypeScript, Redux Toolkit, Java Spring Boot, PostgreSQL, Jest",
    items: [
      "Authored Detailed Design (DD) and Unit Test (UT) documents for end-to-end features.",
      "Developed Spring Boot REST APIs for reservation queuing, table booking and billing.",
      "Implemented JWT authentication and role-based authorization for staff, managers and admins in Spring Boot.",
      "Designed and optimized PostgreSQL schemas and queries for data consistency and performance.",
      "Built responsive UIs and reusable form components with Next.js and React Hook Form.",
      "Agreed API contracts with the frontend team using Postman collections.",
    ],
  },
  {
    name: "Banking Transaction System",
    period: "05/2022 - 05/2024",
    role: "Frontend Developer · Team of 15",
    stack: "Next.js, React, TypeScript, Redux Toolkit, Redux Saga, Jest",
    award: "Project of the Year 2023 & 2024",
    items: [
      "Developed core banking modules (deposit and loan processing) with Next.js and TypeScript.",
      "Handled secure asynchronous transaction flows and API side effects with Redux Saga.",
      "Built data-heavy screens (transaction lists, filters, pagination, approval flows) and permission-based UI rendering.",
      "Contributed reusable components to the internal design system used across teams.",
      "Wrote Jest and React Testing Library tests for transaction forms and validation rules.",
      "Reviewed code and mentored junior developers on frontend best practices.",
    ],
  },
];

const PERSONAL_PROJECTS: Project[] = [
  {
    name: "Tutor Marketplace Platform",
    period: "05/2026 - 06/2026",
    role: "Solo, full-stack",
    stack: "Next.js 16, React 19, TypeScript, NextAuth, Prisma, PostgreSQL, Zod, Tailwind CSS, LLM API",
    link: "https://github.com/chanvinh/tutor-app",
    items: [
      "Built a tutor-hiring platform with student, tutor and admin roles: booking requests, lessons, materials, assignments, submissions and notifications on a 17-model Prisma schema.",
      "Implemented NextAuth login, email verification, role-protected routes and Zod-validated API inputs.",
      "Integrated an LLM API for AI grading suggestions and lesson-plan drafts from uploaded PDFs, with rate limiting.",
    ],
  },
  {
    name: "Document Template Library",
    period: "11/2026",
    role: "Solo, full-stack",
    stack: "Next.js 15, React 19, TypeScript, Tiptap, shadcn/ui, Tailwind CSS, Node.js, Express 5, MongoDB (Mongoose)",
    link: "https://github.com/chanvinh/document-template-library",
    items: [
      "Built a web app to pick Word templates (contracts, reports), edit them in a rich-text editor and export back to .docx.",
      "Wrote an Express API that converts DOCX→HTML (mammoth) and HTML→DOCX, with per-user file storage protected against path traversal; unit-tested with the Node.js test runner.",
    ],
  },
];

const CERTIFICATIONS_AWARDS = [
  "English B1 — Axcela (02/2025)",
  "Project of the Year, ISB Vietnam — University Admission & Registration System (01/2026)",
  "Project of the Year, ISB Vietnam — Banking Transaction System (01/2023, 01/2024)",
];

const ADDITIONAL: [string, string][] = [
  ["Languages:", "English — reads, clarifies and confirms specs and business requirements with clients; experience working with Japanese clients."],
  ["Currently learning:", "Microservices architecture, CI/CD with GitHub Actions, AWS."],
];

const CONTACTS: [string, string, string?][] = [
  ["Phone:", "+84 703 337 127"],
  ["Email:", "chanvinh41@gmail.com", "mailto:chanvinh41@gmail.com"],
  ["Portfolio:", "chanvinh.github.io/portfolio", "https://chanvinh.github.io/portfolio/"],
  ["GitHub:", "github.com/chanvinh", "https://github.com/chanvinh"],
  ["LinkedIn:", "linkedin.com/in/ung-chan-vinh-26b930215", "https://www.linkedin.com/in/ung-chan-vinh-26b930215/"],
  ["Location:", "Ho Chi Minh City, Vietnam"],
];

const BulletList = ({ items }: { items: string[] }) => (
  <Typography type="level4" padding="3px 20px 0px 0px">
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </Typography>
);

const SimpleList = ({ items }: { items: string[] }) => (
  <>
    {items.map((item, i) => (
      <div key={item}>
        {i > 0 && <Sperator />}
        <Grid>
          <Typography type="level4">{item}</Typography>
        </Grid>
      </div>
    ))}
  </>
);

const ProjectList = ({ projects }: { projects: Project[] }) => (
  <>
    {projects.map((p, i) => (
      <div key={p.name}>
        {i > 0 && <Sperator />}
        <Grid row>
          <Typography type="level4">{p.period}</Typography>
          <Flex>
            <Typography type="level3" padding="3px 20px 0px 0px">
              {p.name}
              {p.link && (
                <>
                  {" · "}
                  <a href={p.link} style={linkStyle}>{p.link.replace("https://", "")}</a>
                </>
              )}
            </Typography>
            <Typography type="level4" padding="3px 20px 0px 0px">
              <b>{p.role}</b>
              {p.award && <b style={{ color: "#B7791F" }}> · ★ {p.award}</b>}
            </Typography>
            <Typography type="level4" padding="3px 20px 0px 0px">
              <b>Tech Stack:</b> {p.stack}
            </Typography>
            <BulletList items={p.items} />
          </Flex>
        </Grid>
      </div>
    ))}
  </>
);

function App() {
  return (
    <Container>
      <Grid variant="header" row>
        <div className={styles.background}></div>
        <Flex>
          <Typography>Ung Chan Vinh</Typography>
          <Typography type="level2">Full-Stack Software Engineer (Frontend-focused) · React / Next.js · TypeScript</Typography>
          {CONTACTS.map(([label, text, href]) => (
            <ListBox key={label} label={label} margin="8px 0px">
              <Typography type="level4" padding="3px 20px 0px 0px">
                {href ? <a href={href} style={linkStyle}>{text}</a> : text}
              </Typography>
            </ListBox>
          ))}
        </Flex>
      </Grid>

      <Section title="SUMMARY">
        <Typography type="level4" padding="5px 20px 0px">
          Full-Stack Software Engineer with <b>4+ years</b> delivering enterprise web applications for banking, healthcare, education and
          finance clients, including Japanese clients. Strong in <b>React/Next.js + TypeScript</b> on the frontend and <b>ASP.NET Core,
          Java Spring Boot and PHP Laravel</b> REST APIs. Work directly with clients from requirements to UAT, act as sub-leader,
          and mentor junior developers. Three-time <b>Project of the Year</b> winner at ISB Vietnam.
        </Typography>
      </Section>

      <Section title="SKILLS">
        {SKILLS.map(([label, value], i) => (
          <div key={label}>
            {i > 0 && <Sperator />}
            <Grid row>
              <Typography type="level3">{label}</Typography>
              <Flex>
                <Typography type="level4" padding="3px 20px 0px 0px">
                  {value}
                </Typography>
              </Flex>
            </Grid>
          </div>
        ))}
      </Section>

      <Section title="WORK EXPERIENCE">
        <Grid row>
          <Typography type="level4">05/2022 - Present</Typography>
          <Flex>
            <Typography type="level3" padding="3px 20px 0px 0px" decoration="underline">
              ISB Vietnam (IVC) — Full-Stack Software Engineer
            </Typography>
            <Typography type="level4" padding="3px 20px 0px 0px">
              Software outsourcing company. Delivered 5 enterprise projects across banking, hospitality, education, healthcare and
              finance; worked as sub-leader and client-facing developer.
            </Typography>
          </Flex>
        </Grid>
        <Sperator />
        <ProjectList projects={PROJECTS} />
      </Section>

      <Section title="PERSONAL PROJECTS">
        <ProjectList projects={PERSONAL_PROJECTS} />
      </Section>

      <Section title="EDUCATION">
        <Grid row>
          <Typography type="level4">2018 - 04/2022</Typography>
          <Flex>
            <Typography type="level3" padding="3px 20px 0px 0px">
              HUTECH University of Technology
            </Typography>
            <Typography type="level4" padding="3px 20px 0px 0px">
              Bachelor of Information Technology
            </Typography>
          </Flex>
        </Grid>
      </Section>

      <Section title="CERTIFICATIONS & AWARDS">
        <SimpleList items={CERTIFICATIONS_AWARDS} />
      </Section>

      <Section title="ADDITIONAL INFORMATION">
        <Typography type="level4" padding="5px 20px 0px">
          {ADDITIONAL.map(([label, text]) => (
            <p key={label}>
              <b>{label}</b> {text}
            </p>
          ))}
        </Typography>
      </Section>
    </Container>
  );
}

export default App;
