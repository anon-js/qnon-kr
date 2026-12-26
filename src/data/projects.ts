export interface Project {
  slug: string;
  name: string;
  description: string;
  details: string;
  languages?: string[];
  href?: string;
  repo?: string;
  img?: string;
}

export const projects: Project[] = [
  {
    slug: "mechu",
    name: "메추리알",
    description: "빠른 메뉴 선택 경험을 주는 서비스입니다.",
    details:
      "메뉴 선택에 어려움을 겪는 사람들을 위해 빠른 메뉴 선택 경험을 제공하는 서비스입니다.\n기능에 집중한 디자인으로 사용자가 직관적으로 메뉴를 정할 수 있도록 돕습니다.",
    languages: ["Next.js", "Typescript", "TailwindCSS"],
    href: "https://qnon.kr/mechu",
    repo: "https://github.com/anon-js/mechurial",
  },
  {
    slug: "tkku",
    name: "트꾸",
    description:
      "크리스마스 트리를 꾸미고 친구들과 편지를 나누는 서비스입니다.",
    details:
      "5일 동안 출석하며 나만의 트리를 키우고 꾸미고, 친구들과 편지를 나눠 크리스마스에 함께 열어보는 서비스입니다.\n편지는 25일에 일괄적으로 확인할 수 있고 supabase를 통해 DB를 관리하고 카카오 로그인을 연계하여 어느 브라우저에서든지 내 트리를 확인할 수 있도록 했습니다.",
    languages: ["Vite", "Typescript", "TailwindCSS", "Supabase"],
    href: "https://qnon.kr/tkku",
  },
];
