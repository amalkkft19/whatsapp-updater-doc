// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://help.sendwise.example", // [PLACEHOLDER] final docs URL
  integrations: [
    starlight({
      title: "SendWise Help Centre",
      description:
        "How to use SendWise: WhatsApp automations, campaigns, AI replies and analytics for Shopify.",
      logo: { src: "./src/assets/logo.svg", replacesTitle: false },
      favicon: "/favicon.svg",
      customCss: ["@fontsource/inter/400.css", "@fontsource/inter/600.css", "./src/styles/custom.css"],
      lastUpdated: true,
      pagination: true,
      // Internal docs: no public "edit this page" link (editLink left unset).
      social: [
        // [PLACEHOLDER] links
        { icon: "external", label: "SendWise website", href: "https://www.sendwise.example" },
        { icon: "email", label: "Email support", href: "mailto:support@sendwise.example" },
      ],
      sidebar: [
        { label: "Start here", items: [{ autogenerate: { directory: "getting-started" } }] },
        { label: "Automations", items: [{ autogenerate: { directory: "automations" } }] },
        { label: "Templates", items: [{ autogenerate: { directory: "templates" } }] },
        { label: "Campaigns", items: [{ autogenerate: { directory: "campaigns" } }] },
        { label: "Inbox & AI assistant", items: [{ autogenerate: { directory: "inbox-ai" } }] },
        { label: "Copilot", items: [{ autogenerate: { directory: "copilot" } }] },
        { label: "Contacts & consent", items: [{ autogenerate: { directory: "contacts" } }] },
        { label: "Results & costs", items: [{ autogenerate: { directory: "results" } }] },
        { label: "Your storefront", items: [{ autogenerate: { directory: "storefront" } }] },
        { label: "Account, billing & privacy", items: [{ autogenerate: { directory: "account" } }] },
        { label: "Help", items: [{ autogenerate: { directory: "help" } }] },
      ],
    }),
  ],
});
