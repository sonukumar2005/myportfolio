// Edit this file to update Education, Certificates and Achievements.
const drive = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;

export const EDUCATION = [
  {
    school: "Lovely Professional University",
    place: "Punjab, India",
    degree: "B.Tech, Computer Science and Engineering",
    score: "CGPA 7.41",
    period: "Aug 2023 – Present",
  },
  { school: "Prince Academy", place: "Sikar, Rajasthan", degree: "Intermediate", score: "84%", period: "Apr 2021 – Mar 2022" },
  { school: "Tagore Public School", place: "Sikar, Rajasthan", degree: "Matriculation", score: "94%", period: "Mar 2019 – Mar 2020" },
];

export const CERTIFICATES = [
  { title: "Cloud Computing", issuer: "NPTEL", date: "Apr 2026", url: drive("1C12ICETK7nWtkDgD9insUolSx3CFoget") },
  { title: "AI Foundations Associate", issuer: "Oracle", date: "Apr 2026", url: drive("1ezVMRf76pN3ERnhEJxLIVXXJRBSf4Y8T") },
  {
    title: "DSA & Java Training",
    issuer: "Summer training",
    date: "Jun – Jul 2025",
    url: drive("1zzOKeFwLnlmy-TgBINe0nNx_6SsylUL2"),
    detail: "Core Java (OOP, exceptions, file handling) and DSA: linked lists, stacks, queues, trees, graphs, recursion and DP.",
  },
  { title: "Java Programming", issuer: "NeoColab", date: "May 2025", url: drive("10p99pLG_ziAk_zERUr7-zsZuKn8gFMpS") },
  { title: "Data Structure and Algorithm", issuer: "NeoColab", date: "Dec 2024", url: drive("1hCFL8wfACH_CFCDWUxrCAYYgdmFn3Pzi") },
  { title: "Responsive Web Design", issuer: "freeCodeCamp", date: "Nov 2023", url: drive("1iUFkvTQQx-sBOvh7BbgWSrcqozshX4WB") },
];

export const ACHIEVEMENTS = [
  {
    stat: "450+",
    title: "Coding problems solved",
    detail: "Regular practice on LeetCode and other platforms to sharpen analytical and algorithmic skills.",
    url: "https://leetcode.com/u/Sonu_Kumar_2005/",
    link: "LeetCode profile",
  },
  {
    stat: "6th",
    title: "Rank in Code-A-Haunt 2.0",
    detail: "Placed sixth among 2,000+ participants at a state-level programming contest.",
  },
];
