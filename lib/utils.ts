import { createCn } from "cn/config"

// Teach the merger our @theme type scale so text-tag etc. aren't treated as colors.
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "home-hero", "title", "body", "small", "eyebrow", "tag", "stat"] },
      ],
    },
  },
})
