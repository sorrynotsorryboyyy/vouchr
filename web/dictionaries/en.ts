import type { Dictionary } from "./fr";

export const en: Dictionary = {
  meta: {
    title: "Vouchr — Grow your Discord server, for free",
    description:
      "Vouchr gets your Discord server discovered by communities in your niche. Show servers, earn credits, get shown everywhere else. Join early access.",
  },
  nav: {
    how: "How it works",
    faq: "FAQ",
    cta: "Early access",
  },
  hero: {
    badge: "Coming soon — waitlist open",
    title: "Grow your Discord server,",
    titleAccent: "for free.",
    subtitle:
      "Vouchr gets your server discovered by communities that talk about the same things you do. Show servers from your niche, earn credits, and get your server shown across the network.",
    primary: "Join the waitlist",
    secondary: "How it works",
    preview: {
      header: "🔎 Minecraft servers to discover",
      footer: "Powered by Vouchr · moderated listings",
      servers: [
        { name: "Pixel Builders", desc: "Creative builds and weekly contests", members: "2.4k members" },
        { name: "Redstone Lab", desc: "Contraptions, farms and technical help", members: "860 members" },
        { name: "Chill Survival", desc: "No-grief survival, laid-back vibes", members: "1.1k members" },
      ],
      join: "Join",
      channel: "#discover",
    },
  },
  how: {
    title: "How it works",
    subtitle: "Three steps. No money upfront.",
    steps: [
      {
        title: "Add Vouchr",
        text: "Invite the bot to your server, pick your niche and the channel where discoveries are posted.",
      },
      {
        title: "Show servers from your niche",
        text: "Vouchr regularly posts a selection of servers similar to yours. You choose how often: never spammy.",
      },
      {
        title: "Earn credits, get discovered",
        text: "Every display earns you credits. They're spent to feature your server on other servers in the network.",
      },
    ],
  },
  themes: {
    title: "For every community",
    subtitle: "Your server is only shown to communities in your niche.",
    list: ["Gaming", "Minecraft", "Development", "Sports", "Music", "Art & design", "Anime & manga", "Study", "Crypto & finance", "Roleplay", "Tech", "Languages", "Content creators", "And many more…"],
  },
  features: {
    title: "Why Vouchr",
    list: [
      { title: "Niche targeting", text: "Your server is shown to people already into your topic. Members who stick around." },
      { title: "Zero spam", text: "One grouped message, as often as the admin decides. Your community stays peaceful." },
      { title: "Moderated listings", text: "Every server is reviewed before joining the network. No scams, no shady content." },
      { title: "Measured results", text: "A unique invite link per campaign: see exactly how many members Vouchr brought you." },
    ],
  },
  waitlist: {
    title: "Join early access",
    subtitle:
      "Register your server now. You'll be the first to know when the bot launches, and early sign-ups get bonus credits to get started.",
    email: "Your email",
    emailPlaceholder: "you@example.com",
    discord: "Your Discord username",
    discordPlaceholder: "username",
    optional: "optional",
    serverName: "Server name",
    serverNamePlaceholder: "My awesome server",
    invite: "Server invite link",
    invitePlaceholder: "https://discord.gg/…",
    inviteHint: "Pick a link that never expires. We use it to show your server and its member count.",
    theme: "Main niche",
    themeOptions: [
      { value: "gaming", label: "Gaming" },
      { value: "minecraft", label: "Minecraft" },
      { value: "dev", label: "Development / Tech" },
      { value: "sport", label: "Sports" },
      { value: "music", label: "Music" },
      { value: "art", label: "Art & design" },
      { value: "anime", label: "Anime & manga" },
      { value: "study", label: "Study" },
      { value: "finance", label: "Crypto & finance" },
      { value: "roleplay", label: "Roleplay" },
      { value: "creator", label: "Content creator" },
      { value: "other", label: "Other" },
    ],
    choose: "Choose…",
    consent: "I agree to be contacted by email about the Vouchr launch. I can unsubscribe at any time.",
    privacyLink: "Privacy policy",
    submit: "Sign me up",
    submitting: "Signing up…",
    success: "You're on the list! We'll let you know as soon as Vouchr is live. 🎉",
    errors: {
      generic: "Something went wrong. Please try again in a moment.",
      invalid: "Please check the form fields.",
      invite: "This invite link doesn't work: check that it hasn't expired.",
    },
  },
  stats: {
    servers: { one: "server signed up", other: "servers signed up" },
    members: { one: "member in total", other: "members in total" },
    caption: "That many members who could discover your server.",
  },
  faq: {
    title: "FAQ",
    list: [
      {
        q: "Is Vouchr really free?",
        a: "Yes, 100% free. You show servers from your niche and your server gets shown in return. No subscription, no paid options.",
      },
      {
        q: "Does it follow Discord's rules?",
        a: "Yes. Vouchr never sends unsolicited messages: the admin installs the bot and picks the channel and frequency. Vouchr never rewards members for joining a server.",
      },
      {
        q: "Will my members get spammed?",
        a: "No. Vouchr posts a single grouped message, as often as you choose (for example once a day or once a week), in the channel of your choice.",
      },
      {
        q: "Do credits have any cash value?",
        a: "No. Credits are only used to get your server shown in the Vouchr network. They can't be withdrawn or exchanged for money.",
      },
      {
        q: "When will the bot be available?",
        a: "Very soon. Join the waitlist: you'll be the first to know, with bonus credits to get started.",
      },
    ],
  },
  footer: {
    tagline: "The discovery network for Discord servers.",
    legal: "Legal notice",
    privacy: "Privacy",
    disclaimer: "Vouchr is not affiliated with Discord Inc. Discord is a trademark of Discord Inc.",
    language: "Language",
  },
  notFound: {
    title: "Oops, this page hopped away!",
    text: "The page you're looking for doesn't exist or has moved.",
    home: "Back to home",
  },
  legal: {
    back: "← Back to home",
    legalTitle: "Legal notice",
    legalBody: [
      ["Publisher", "[Full name or company name] — [Legal status] — Registration no.: [to be completed] — Address: [to be completed]."],
      ["Contact", "Email: {email}"],
      ["Publication director", "[Full name]"],
      ["Hosting", "Website hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Data hosted by Railway Corporation."],
      ["Trademarks", "Vouchr is not affiliated with Discord Inc. Discord is a registered trademark of Discord Inc."],
    ],
    privacyTitle: "Privacy policy",
    privacyBody: [
      ["Data collected", "When you join the waitlist: your email, your server's name, invite link and niche, your Discord username if provided, plus the site language. From the invite link, we fetch the server's public information from Discord (ID and member count) to display network statistics."],
      ["Purpose", "To notify you when Vouchr launches and to prepare the network (adjusting available niches). Your data is never sold or shared with third parties for marketing purposes."],
      ["Legal basis", "Your consent, given by ticking the form checkbox, which you can withdraw at any time."],
      ["Retention", "Until the service launches, then at most 12 months if you don't follow up, or until you ask for deletion."],
      ["Audience measurement", "The site uses Vercel Analytics to count visits anonymously, without cookies and without tracking anyone across sites."],
      ["Hosting", "Data is stored with Railway Corporation (database) and the site is served by Vercel Inc."],
      ["Your rights", "You can request access to, correction or deletion of your data at any time by writing to {email}. You may also contact your data protection authority."],
    ],
  },
};
