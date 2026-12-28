import { Link } from "@/types";

const link = (title: string, href: string, preview: string): Link => ({
  title, href, thumbnail: `/assets/nav-link-previews/${preview}.jpg`,
});

const links: Link[] = [
  link("Home", "/", "home"),
  link("Skills", "/#skills", "skills"),
  link("Projects", "/#projects", "projects"),
  link("Education", "/#education", "education"),
  link("Certificates", "/#certificates", "certificates"),
  link("Achievements", "/#achievements", "achievements"),
  link("Contact", "/#contact", "contact"),
];

export { links };
