import type {
  BreadcrumbList,
  CreativeWork,
  Graph,
  Person,
  Thing,
  WebSite,
  WithContext,
} from "schema-dts";
import type { Project } from "@/data/projects";

export type JsonLd = WithContext<Thing> | Graph;

export const SITE = "https://qnon.kr";
export const WEBSITE_ID = `${SITE}/#website`;
export const PERSON_ID = `${SITE}/#person`;

export const website: WebSite = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE,
  name: "qnon",
  inLanguage: "ko",
  publisher: { "@id": PERSON_ID },
};

export const person: Person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "이예찬",
  url: SITE,
  jobTitle: "프론트엔드 개발자",
  email: "mailto:anon@qnon.kr",
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "한국성서대학교" },
    { "@type": "HighSchool", name: "경민IT고등학교" },
  ],
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Astro",
    "TailwindCSS",
    "웹 접근성",
  ],
  sameAs: ["https://github.com/anon-js"],
};

export function projectJsonLd(project: Project): Graph {
  const url = `${SITE}/projects/${project.slug}`;

  const work: CreativeWork = {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: project.name,
    description: project.description,
    url,
    inLanguage: "ko",
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    ...(project.img && { image: new URL(project.img, SITE).href }),
    ...(project.languages && { keywords: project.languages.join(", ") }),
    ...((project.href || project.repo) && {
      sameAs: [project.href, project.repo].filter((v): v is string => !!v),
    }),
  };

  const breadcrumb: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: `${SITE}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "프로젝트",
        item: `${SITE}/#project`,
      },
      { "@type": "ListItem", position: 3, name: project.name },
    ],
  };

  return { "@context": "https://schema.org", "@graph": [work, breadcrumb] };
}
