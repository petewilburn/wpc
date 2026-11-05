export interface PublishedSystem {
  name: string;
  domain: string;
  href: string;
}

export const publishedSystems: PublishedSystem[] = [
  {
    name: "Jelby",
    domain: "jelby.ai",
    href: "https://jelby.ai",
  },
  {
    name: "SpamBlaster",
    domain: "spamblaster.org",
    href: "https://spamblaster.org",
  },
  {
    name: "Sortrs",
    domain: "sortrs.com",
    href: "https://sortrs.com",
  },
];

export const navigation = {
  links: [
    { title: "Inquiries", href: "/company/contact" },
  ],
};
