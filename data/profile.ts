export interface ArtworkItem {
  title?: string;
  credit?: string;
  href?: string;
  aspectRatio?: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  handle: string;
  role: string;
  availability: string;
  email: string;
  greeting: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineWords: string[];
  headlineSuffix: string;
  intro: string;
  aboutBannerLabel: string;
  aboutBannerAspect: string;
  aboutStory: string;
  artworks: ArtworkItem[];
  commissions: ArtworkItem[];
  socials: {
    label: string;
    href: string;
    kind: "youtube" | "x" | "discord" | "mail";
  }[];
}

/**
 * Single source of truth for the VTuber introduction landing page.
 * Replace these placeholders with your character info, artwork, and links.
 */
export const profile: ProfileData = {
  name: "Jelzy Archvies",
  initials: "JA",
  handle: "@Jelzy_Archivies",
  role: "Independent VTuber",
  availability: "Livestreams · Cozy Games · Freetalk",
  email: "hello@minasora.example",
  greeting: "Nyahooo! I'm Jelzy Archivies",
  headlinePrefix: "Welcome to my",
  headlineHighlight: "cozy, comforting",
  headlineWords: ["quiet", "warm", "dreamy", "gentle"],
  headlineSuffix: "little cafe, Custiez.",
  intro:
    "Your little cup of comfort to come home to",
  aboutBannerLabel: "16:9 Character Sheet / Banner Placeholder",
  aboutBannerAspect: "16:9",
  aboutStory:
    "Nyahooo! I'm Jelzy, a snow leopard girl barista living in a cozy cabin surrounded by snow. Whether you're here to relax, chat, or simply enjoy a warm cup of coffee, I hope my little cafe can become a place you'll always love coming back to.",
  artworks: [
    {
      title: "Key Visual",
      credit: "4:3 Artwork Placeholder",
      href: "#artwork",
      aspectRatio: "4:3",
    },
    {
      title: "Character Sheet",
      credit: "4:3 Artwork Placeholder",
      href: "#artwork",
      aspectRatio: "4:3",
    },
  ],
  commissions: [
    { aspectRatio: "4:3", href: "#commissions" },
    { aspectRatio: "4:3", href: "#commissions" },
    { aspectRatio: "4:3", href: "#commissions" },
    { aspectRatio: "4:3", href: "#commissions" },
  ],
  socials: [
    { label: "YouTube", href: "https://youtube.com/JelzyArchivies", kind: "youtube" },
    { label: "Discord", href: "https://discord.com/invite/FZhTVHT7Rx", kind: "discord" },
    { label: "X / Twitter", href: "https://x.com/Jelzy_Archivies", kind: "x" },
    { label: "Email", href: "mailto:hello@minasora.example", kind: "mail" },
  ],
};
