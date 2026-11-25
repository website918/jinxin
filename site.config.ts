export const siteConfig = {
  language: "en",
  locale: "en_US",
  siteUrl: undefined as string | undefined,
  siteMode: "local" as "local" | "production",
  contentStatus: "draft" as "demo" | "draft" | "ready",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects/" },
    { label: "GSIN Homes", href: "/products/" },
    { label: "Company", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
};
