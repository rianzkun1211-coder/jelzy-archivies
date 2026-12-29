export interface ArtworkItem {
  title?: string;
  credit?: string;
  href?: string;
  aspectRatio?: string;
  /** Path under public/, e.g. "/images/key-visual.webp". Placeholder shows while empty. */
  image?: string;
  imageAlt?: string;
  /** "cover" crops to fill the card; "contain" shows the whole image. */
  imageFit?: "cover" | "contain";
  /** CSS object-position, e.g. "center", "top", "50% 30%". */
  imagePosition?: string;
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
  /** Path under public/, e.g. "/images/banner.webp". Placeholder shows while empty. */
  aboutBannerImage?: string;
  /** "cover" crops to fill the banner; "contain" shows the whole image. */
  aboutBannerImageFit?: "cover" | "contain";
  /** CSS object-position, e.g. "center", "top", "50% 30%". */
  aboutBannerImagePosition?: string;
  aboutStory: string;
  artworks: ArtworkItem[];
  commissions: ArtworkItem[];
  commissionInfoUrl: string;
  supportLinks: {
    label: string;
    href: string;
  }[];
  socials: {
    label: string;
    href: string;
    kind: "youtube" | "x" | "discord" | "tiktok" | "mail";
  }[];
}

/**
 * Single source of truth for the VTuber introduction landing page.
 * Replace these placeholders with your character info, artwork, and links.
 */
export const profile: ProfileData = {
  name: "Jelzy Archivies",
  initials: "JA",
  handle: "@Jelzy_Archivies",
  role: "Independent VTuber",
  availability: "Livestreams · Cozy Games · Freetalk",
  // Fill in once Jelzy has a VTuber email; contact buttons stay hidden while empty.
  email: "",
  greeting: "Nyahooo! I'm Jelzy Archivies",
  headlinePrefix: "Welcome to my",
  headlineHighlight: "cozy, comforting",
  headlineWords: ["quiet", "warm", "dreamy", "gentle"],
  headlineSuffix: "little cafe, Custiez.",
  intro:
    "Your little cup of comfort to come home to",
  aboutBannerLabel: "16:9 Character Sheet / Banner Placeholder",
  aboutBannerAspect: "16:9",
  aboutBannerImage: "/images/about-banner.webp",
  aboutBannerImageFit: "cover",
  aboutBannerImagePosition: "center",
  aboutStory:
    "Nyahooo! I'm Jelzy, a snow leopard girl barista living in a cozy cabin surrounded by snow. Whether you're here to relax, chat, or simply enjoy a warm cup of coffee, I hope my little cafe can become a place you'll always love coming back to.",
  artworks: [
    {
      title: "Key Visual",
      href: "#artwork",
      aspectRatio: "3:4",
      image: "/images/key-visual.webp",
      imageAlt: "Jelzy Archivies key visual",
      imageFit: "cover",
      imagePosition: "center",
    },
    {
      title: "Character Sheet",
      href: "#artwork",
      aspectRatio: "4:3",
      image: "/images/character-sheet.webp",
      imageAlt: "Jelzy Archivies character sheet",
      imageFit: "contain",
      imagePosition: "center",
    },
    {
      title: "Pandavvasona",
      href: "#artwork",
      aspectRatio: "9:16",
      image: "/images/pandavvasona.webp",
      imageAlt: "Jelzy Archivies Pandavvasona artwork",
      imageFit: "cover",
      imagePosition: "center",
    },
  ],
  // The commissions section stays hidden until this has entries.
  commissions: [],
  commissionInfoUrl:
    "https://docs.google.com/spreadsheets/d/13PrmxtpNlf5MKitAvOysbVWOqim3C16gLfUjRyMw8KA/edit?usp=sharing",
  supportLinks: [
    { label: "Tako", href: "https://tako.id/Jelzy_Archivies/gift" },
    { label: "Trakteer", href: "https://trakteer.id/JelzyArchivies" },
  ],
  socials: [
    { label: "YouTube", href: "https://youtube.com/@JelzyArchivies", kind: "youtube" },
    { label: "Discord", href: "https://discord.com/invite/FZhTVHt7Rx", kind: "discord" },
    { label: "X / Twitter", href: "https://x.com/Jelzy_Archivies", kind: "x" },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@jelzy_archivies",
      kind: "tiktok",
    },
  ],
};
