import { createCn } from "cn/config"

/**
 * Class merger that knows OnTheWay's own tokens. Without this, `text-16`
 * looks like a colour and silently removes `text-primary-foreground`.
 * Every component must import `cn` from here, never from "cn" directly.
 */
export const cn = createCn<"type-role">({
  extend: {
    theme: {
      spacing: ["tap"],
    },
    classGroups: {
      "font-size": [{ text: ["72", "64", "56", "48", "40", "32", "24", "20", "18", "16", "14", "12", "10"] }],
      tracking: [{ tracking: ["display", "heading"] }],
      "type-role": [
        { type: ["display", "h1", "h2", "h3", "h4", "body-lg", "body", "small", "caption", "micro"] },
      ],
    },
    conflictingClassGroups: {
      "type-role": ["font-size"],
      "font-size": ["type-role"],
    },
  },
})
