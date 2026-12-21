import type { CaseStudy } from "./types"

export const subscriptionJourney: CaseStudy = {
  slug: "subscription-journey",
  navLabel: "IBD subscription journey",
  backdrop: { palette: "sweep", color: "clay" },
  title: "Redesigning IBD's subscription journey, from cart to cancellation",
  tags: ["Checkout", "Onboarding", "Retention"],
  subhead:
    "The goal was to make an IBD subscription easy to buy, start, keep and leave. It worked: trials converted more often, failed payments came back, and fewer people abandoned their carts.",
  cardDescription:
    "I fixed a buggy checkout, added onboarding after purchase, and let subscribers see renewals and cancel on their own.",
  stats: [
    {
      value: "51% vs 40%",
      label: "Trial-to-paid conversion for subscribers who went through IBD's first onboarding flow, compared with those who didn't.",
    },
    {
      value: "$650,686",
      label: "Revenue recovered from failed payments since September 2023, after the 28-day grace period and payment alerts launched.",
    },
    { value: "13.5% → 38.7%", label: "Share of failed payments recovered, before and after the grace period." },
    { value: "−12%", label: "Cart abandonment, over almost two years after the 2024 checkout release." },
  ],
  cardStats: [
    { value: "$650K", label: "Revenue recovered" },
    { value: "51% vs 40%", label: "Trial-to-paid" },
    { value: "−12%", label: "Cart abandonment" },
  ],
  summary: {
    context: "Investor's Business Daily (IBD) sells **subscriptions to stock research tools**. I worked on **every step of a subscription**: the cart, checkout, onboarding, payment alerts, account settings and cancellation.",
    problem: "Each step had its own break. Checkout **violated 28 usability guidelines**, new subscribers **didn't know what they'd paid for**, cards **expired without anyone noticing**, and people **called support to cancel**, some calling IBD a scam.",
    whatIDid: "I proposed **fixing cancellation first**, so what we learned there would shape every other flow. Then I designed **IBD's first onboarding**, the **alerts for failed payments**, and a **new cart and checkout** with more ways to pay. For account settings, I made the case to **adopt the Dow Jones template** and theme it for IBD.",
    impact: "**51% vs 40% trial-to-paid** with onboarding, **$650,686 recovered** from failed payments, and **12% less cart abandonment**. The work spanned **two shelved attempts and an acquisition**, and came back to me each time.",
  },
  featured: {
    type: "image",
    src: "/work/subscription-journey/cs4-featured-save-journey.png",
    width: 1968,
    height: 905,
    alt: "Before and after of IBD's cancellation page. The old page pushes a free month with a small \"Proceed with cancellation\" link. The 2022 redesign lists the subscription's benefits and gives \"Keep my subscription\" and \"Proceed with cancellation\" equal weight.",
  },
  facts: [
    { label: "Role", value: "Product Designer, IBD (Dow Jones)" },
    {
      label: "Team",
      value: "IBD product and retention teams; for the 2024 release, a Dow Jones PM and engineering team and a WSJ designer",
    },
    { label: "Timeline", value: "2018 to 2024, in phases" },
    { label: "Scope", value: "Cart, checkout, onboarding, payment alerts, account settings, cancellation" },
  ],
  heroImage: {
    src: "/work/subscription-journey/cs4-hero.png",
    alt: "IBD's 2024 checkout on desktop, with phones showing the onboarding watchlist step and a cancellation confirmation, both reworked in 2026.",
  },
  cardImage: {
    src: "/work/subscription-journey/cs4-card-thumb.png",
    alt: "IBD's subscription journey: checkout with PayPal, Apple Pay and Amazon Pay on desktop, a watchlist onboarding step and a cancellation save offer on mobile.",
  },
  sections: [
    {
      id: "outcomes",
      eyebrow: "Outcomes",
      heading: "More trials that convert, and payments that come back",
      blocks: [
        {
          type: "paragraph",
          text: "The journey shipped in phases between 2021 and 2024. Each phase moved a number the business cared about.",
        },
        {
          type: "outcomes",
          items: [
            {
              title: "Onboarding that paid for itself",
              text: "Subscribers who went through IBD's first onboarding flow converted from trial to paid at 51%, compared with 40% for those who didn't. They stayed longer too: 75% vs 61% at 30 days, and 62% vs 47% at 60 days.",
            },
            {
              title: "$650,686 recovered",
              text: "After the 28-day grace period and payment alerts launched in September 2023, the share of failed payments IBD recovered rose from 13.5% to 38.7%.",
            },
            {
              title: "12% less cart abandonment",
              text: "That's over almost two years after the 2024 cart and checkout release, as reported by IBD's Head of Retention.",
            },
            {
              title: "4% fewer support calls",
              text: "I can't pin this to one flow. My read is that it came from the journey as a whole: self-serve cancellation, clearer renewals, and onboarding that showed people what they'd paid for.",
            },
          ],
        },
        {
          type: "diagram",
          diagram: "cs4-onboarding-cohorts",
          label: "Bar chart comparing subscribers with and without onboarding. Trial-to-paid: 51% with onboarding, 40% without. 30-day retention: 75% with, 61% without. 60-day retention: 62% with, 47% without.",
        },
        {
          type: "paragraph",
          text: "Shipped along the way: PayPal, Amazon Pay and Apple Pay at checkout, the first cart in the Dow Jones design system, a renewal reminder email, and IBD's first exit survey.",
        },
        {
          type: "paragraph",
          text: "One caveat: subscribers chose whether to go through onboarding, so the two groups aren't a controlled test. The gap is still large, and it's consistent across conversion and retention.",
        },
      ],
    },
    {
      id: "problem",
      eyebrow: "The problem",
      heading: "A break at every step of the subscription",
      blocks: [
        { type: "subheading", text: "What IBD sells" },
        {
          type: "paragraph",
          text: "Investor's Business Daily helps individual investors find and time stock trades. Subscribers pay for its research, ratings, stock lists and tools, across products like IBD Digital, MarketSmith, Leaderboard and SwingTrader. The subscription is the business, so every step of it matters.",
        },
        { type: "subheading", text: "Broken from the cart to the cancel button" },
        {
          type: "list",
          items: [
            {
              lead: "Buy:",
              text: "a 2017 Baymard Institute audit ranked Investors.com's checkout 19th of the 50 top-grossing US e-commerce sites. It violated 28 usability guidelines, and four areas rated \"broken\": address fields, payment methods, the card form and order review. Card was the only way to pay.",
            },
            {
              lead: "Start:",
              text: "new subscribers got a welcome email and nothing else. On support calls I listened in on, and in customer interviews, they said they didn't know which premium features they were paying for. Many called in or joined webinars just to find out.",
            },
            {
              lead: "Stay:",
              text: "cards expired without subscribers noticing, and the payments quietly failed. IBD's Head of Retention saw the revenue slipping away.",
            },
            {
              lead: "Manage:",
              text: "the account page was an old .NET page that looked broken. Third-party investment ads surrounded it, RSS feeds and messages didn't work, and it wasn't built for phones. Some subscription dates had no label saying whether they'd renew or expire.",
            },
            {
              lead: "Leave:",
              text: "the cancel button was a faint blue text link, easy to miss and hard to use on mobile. So people called support instead. And IBD had no reliable record of why they were leaving, so it couldn't learn from them.",
            },
          ],
        },
        {
          type: "imagePair",
          caption: "The legacy account page.",
          items: [
            {
              src: "/work/subscription-journey/cs4-legacy-account.png",
              width: 3049,
              height: 1949,
              alt: "IBD's legacy account page: a dense list of links surrounded by third-party investment ads, with an empty Messages box and a paragraph explaining RSS.",
            },
            {
              src: "/work/subscription-journey/cs4-legacy-account-mobile.png",
              width: 750,
              height: 1624,
              alt: "The legacy subscriptions page on a phone: the desktop layout shrunk down, with tiny text and a small Cancel link.",
            },
          ],
        },
        { type: "subheading", text: "Customers called it a scam" },
        {
          type: "paragraph",
          text: "The worst calls came after a trial ended. People who hadn't been warned saw a full subscription charge on their card. Some told support IBD was a scam and asked for their money back.",
        },
        {
          type: "paragraph",
          text: "None of this was new. A journey map I made with another designer in 2018 had already logged the same frustrations. It followed two people: a prospective customer, who asked \"Why do you need my credit card?\" on the offer page, and a current one, who found \"Checkout is complicated\" and, on the account page, \"Frustration, can't find what I need.\"",
        },
        {
          type: "paragraph",
          text: "The challenge was the whole journey, from the first click to the last. A fix at one step would leave the others broken.",
        },
        {
          type: "image",
          src: "/work/subscription-journey/cs4-baymard-broken-rows.png",
          width: 2680,
          height: 1530,
          alt: "Baymard Institute's 2017 checkout scorecard for Investors.com: a score of 385, 28 guidelines violated, and \"Broken\" ratings for address information, payment methods, the credit card form and order review.",
        },
      ],
    },
    {
      id: "constraints",
      eyebrow: "Constraints",
      heading: "Six years, two restarts and an acquisition",
      blocks: [
        {
          type: "paragraph",
          text: "The work kept coming back to me, and each time the company around it had changed.",
        },
        {
          type: "list",
          items: [
            {
              lead: "Shelved twice:",
              text: "my 2018 cart, checkout and account designs were shelved when priorities shifted and the team changed. In 2021 another designer picked up the work and explored a checkout without a cart. Priorities shifted again, and that version didn't ship either.",
            },
            {
              lead: "The acquisition:",
              text: "by 2024, IBD was part of Dow Jones. The work had to fit the Dow Jones design system, which IBD had been slow to adopt.",
            },
            {
              lead: "Four brands, one cart:",
              text: "Dow Jones wanted its first cart in the shared design system, so it had to work for The Wall Street Journal, Barron's and MarketWatch as well as IBD.",
            },
            {
              lead: "Print and digital together:",
              text: "shipping fields could only appear when a print product was in the cart.",
            },
            {
              lead: "Cancellation law:",
              text: "the flow had to meet different rules in California, Colorado and Minnesota, and for subscribers in Germany and the rest of Europe.",
            },
            {
              lead: "One survey per product:",
              text: "each IBD product had its own list of cancellation reasons, which made the real reasons hard to see.",
            },
            {
              lead: "Support on Salesforce:",
              text: "the customer support page ran on Salesforce, so redesigning it was out of scope.",
            },
          ],
        },
      ],
    },
    {
      id: "approach",
      eyebrow: "Approach",
      heading: "Start with why people leave, then fix the way in",
      blocks: [
        {
          type: "paragraph",
          text: "I proposed fixing cancellation first. Every cancellation could tell us why people left, and those answers could shape every other flow. The rest followed over the next three years, each phase building on the last.",
        },
        {
          type: "steps",
          steps: [
            {
              eyebrow: "Step 1",
              title: "Leave",
              body: "Let people cancel on their own, and ask why.",
              tag: "Cancellation flow",
            },
            {
              eyebrow: "Step 2",
              title: "Start",
              body: "Show new subscribers what they paid for.",
              tag: "Onboarding",
            },
            {
              eyebrow: "Step 3",
              title: "Stay",
              body: "Warn people before a failed payment ends their subscription.",
              tag: "Payment recovery",
            },
            {
              eyebrow: "Step 4",
              title: "Buy",
              body: "Rebuild the cart and checkout for four brands.",
              tag: "Checkout",
            },
            {
              eyebrow: "Step 5",
              title: "Manage",
              body: "Adopt the Dow Jones account page and theme it for IBD.",
              tag: "Account settings",
            },
          ],
        },
        { type: "subheading", text: "1. Letting people leave on their own" },
        {
          type: "paragraph",
          text: "I started designing IBD's first self-serve cancellation flow in 2019, and it shipped in 2021 with a cancel button people could find on any screen size. It replaced a phone call. Before the final step, save offers gave people a reason to stay, such as a discount or a switch to a different subscription. We planned to track the save rate overall, per product and per offer card, plus engagement with each card. In the first ten weeks, cancellations swung up and down week to week with no clear trend, so I don't claim a save number.",
        },
        {
          type: "paragraph",
          text: "In 2022 I redesigned it with what WSJ had learned from its own cancellation tests, such as making offers easy to compare side by side. Each version had to work under different cancellation rules in California, Colorado, Minnesota and Europe.",
        },
        {
          type: "paragraph",
          text: "I also added IBD's first optional exit survey. Most answers came back as \"Other,\" most likely because each product had its own list of reasons. So I designed customer satisfaction surveys in Qualtrics for every IBD product, with conditional logic, so the product team could hear about pain points over time.",
        },
        {
          type: "paragraph",
          text: "The surveys didn't change the flows much. They surfaced problems no flow could fix: promo pop-ups that flew in on every page load, ads for IBD products people already paid for, and anger about renewal charges nobody had warned them about.",
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Legacy",
              src: "/work/subscription-journey/cs4-legacy-cancel-link.png",
              width: 2880,
              height: 2437,
              alt: "Legacy Current Subscriptions page, where the only way to cancel is a small blue \"Cancel\" text link beside the renewal date.",
            },
            {
              label: "Shipped 2022",
              src: "/work/subscription-journey/cs4-cancel-2022-intro.png",
              width: 2880,
              height: 2048,
              alt: "2022 cancellation start page: the subscription's benefits, a choice between \"Keep my subscription\" and \"Proceed with cancellation,\" and a help section with a phone number.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Shipped 2022",
              src: "/work/subscription-journey/cs4-cancel-2022-offer.png",
              width: 2880,
              height: 2048,
              alt: "2022 save offer of three months free, with \"Accept offer\" and \"Proceed with cancellation\" side by side.",
            },
            {
              label: "Shipped 2022",
              src: "/work/subscription-journey/cs4-cancel-2022-survey.png",
              width: 2880,
              height: 2830,
              alt: "Cancellation confirmation with an optional exit survey. \"Other\" is selected, and a text box asks why the subscriber is cancelling.",
            },
          ],
        },
        { type: "subheading", text: "2. Showing new subscribers what they paid for" },
        {
          type: "paragraph",
          text: "In interviews and on support calls, new subscribers said they didn't know what their subscription included. Dow Jones research on WSJ's onboarding gave us a hypothesis: new members who entered the first onboarding card stayed 18% better than those who clicked away after buying. If IBD showed new subscribers its benefits the same way, more of them should stay.",
        },
        {
          type: "paragraph",
          text: "In 2022 I designed IBD's first onboarding flow. It walks new subscribers through the app, a new member webinar, building a watchlist, newsletters, podcasts and popular features, and ends with an investor profile.",
        },
        {
          type: "paragraph",
          text: "About half finished it: 669 of 1,403, or 48%. The biggest drops came at the first step, the webinar, and the last, the investor profile. The ones who went through it converted and stayed at higher rates.",
        },
        {
          type: "imageRow",
          caption: "Shipped 2022",
          items: [
            {
              src: "/work/subscription-journey/cs4-onboarding-2022-app.png",
              width: 2880,
              height: 2200,
              alt: "Onboarding step 1 (2022): \"Stay on top of the market with the IBD app,\" with a QR code to download it and screenshots of its features.",
            },
            {
              src: "/work/subscription-journey/cs4-onboarding-2022-webinar.png",
              width: 2880,
              height: 3382,
              alt: "Onboarding step 2 (2022): a sign-up form for the new member webinar, with speaker bios and session details.",
            },
            {
              src: "/work/subscription-journey/cs4-onboarding-2022-profile.png",
              width: 2880,
              height: 2740,
              alt: "Last onboarding step (2022): \"Complete your investing profile,\" with questions about experience, trading frequency and types of investments.",
            },
          ],
        },
        {
          type: "diagram",
          diagram: "cs4-onboarding-funnel",
          label: "Funnel chart of the seven onboarding steps and how many subscribers reached each one. App download: 1,403. Webinar: 1,093. Watchlist: 983. Newsletters: 901. Podcasts: 892. Popular features: 883. Investor profile: 669, so 48% finished.",
        },
        { type: "subheading", text: "3. Catching failed payments before they cost a subscriber" },
        {
          type: "paragraph",
          text: "IBD's Head of Retention saw revenue slipping away from expired cards that subscribers never noticed. In a group brainstorm, we landed on a 28-day grace period, so a failed payment wouldn't end a subscription right away.",
        },
        {
          type: "paragraph",
          text: "I designed how subscribers found out: toast messages, banners and pop-ups on the IBD products where they'd see them. The first release, pop-ups on Investors.com, lifted the share of failed payments recovered from 13.5% to 38.7%. A support team outreach program had reached 17%. Since September 2023, that's $650,686 recovered.",
        },
        {
          type: "paragraph",
          text: "After the satisfaction surveys showed how angry people were about surprise renewals, I also designed a reminder email that warns subscribers before a subscription renews. It shipped.",
        },
        {
          type: "image",
          src: "/work/subscription-journey/cs4-renewal-reminder-email.png",
          width: 2410,
          height: 3146,
          alt: "Renewal reminder email telling an IBD Digital subscriber their subscription renews soon, with the monthly rate, how to cancel and how to update payment details.",
        },
        { type: "subheading", text: "4. Rebuilding the cart and checkout for four brands" },
        {
          type: "paragraph",
          text: "In 2024 checkout came back to me. It was my first project with a Dow Jones team after the acquisition: a Dow Jones PM and engineers, plus a WSJ designer I worked with to line up the design system tokens IBD had been slow to adopt.",
        },
        { type: "paragraph", text: "The Baymard audit was still my checklist. The new checkout:" },
        {
          type: "list",
          items: [
            {
              text: "Shows a progress bar: four steps for digital products, five when a print product needs a shipping address",
            },
            { text: "Fills in the address from a search field on the first line" },
            {
              text: "Offers PayPal, Amazon Pay and Apple Pay alongside card, which I first proposed in my 2018 designs and which finally shipped",
            },
            {
              text: "Spells out each product's payment terms in plain paragraphs, so people know what renews and when",
            },
            {
              text: "Ends on a confirmation page that leads into onboarding, with two cross-sells that use the card already on file",
            },
          ],
        },
        {
          type: "paragraph",
          text: "The cart came back too. In 2021 it had been removed, because fewer than 2% of buyers bought more than one product. In 2024 Dow Jones wanted a cart in its design system that every brand could use later. That was a business decision more than a customer one, and I'd say so plainly. The cart shows each product's offer and renewal price, warns about conflicts like duplicate subscriptions, and keeps cross-sells in their own module.",
        },
        {
          type: "imagePair",
          caption: "What changed in between: a global design system and three more brands.",
          items: [
            {
              label: "2018 design",
              src: "/work/subscription-journey/cs4-checkout-2018-payment.png",
              width: 2880,
              height: 2048,
              alt: "My 2018 checkout design, step 2 of 4: billing info, payment options for card, Apple Pay and PayPal, and an order summary.",
            },
            {
              label: "Shipped 2024",
              src: "/work/subscription-journey/cs4-checkout-2024-payment.png",
              width: 2880,
              height: 2048,
              alt: "2024 checkout, step 2 of 4: choosing a credit card, PayPal, Apple Pay or Amazon Pay, next to the order summary.",
            },
          ],
        },
        {
          type: "imageRow",
          caption: "Shipped 2024",
          items: [
            {
              src: "/work/subscription-journey/cs4-cart-2024.png",
              width: 2880,
              height: 2048,
              alt: "2024 cart with four IBD products, each showing its price and renewal terms, a subtotal and a cross-sell module below.",
            },
            {
              src: "/work/subscription-journey/cs4-cart-2024-conflict.png",
              width: 2880,
              height: 2048,
              alt: "2024 cart with a warning that one product already includes another's benefits, asking the shopper to remove the duplicate.",
            },
            {
              src: "/work/subscription-journey/cs4-checkout-2024-confirmation.png",
              width: 2880,
              height: 2668,
              alt: "2024 order confirmation with the order details, a \"Get started\" button into onboarding and two cross-sell offers.",
            },
          ],
        },
        { type: "subheading", text: "5. Adopting the account page instead of rebuilding it" },
        {
          type: "paragraph",
          text: "In late 2023 I mapped every legacy account page in FigJam and marked what to keep and what to cut. Analytics showed 38% of subscribers visited the account area, on desktop, tablet and phone. My Stock Lists, subscriptions and billing history carried the traffic. The \"most popular\" module, unused profile photos and the old microsite navigation went, and the page would open straight to subscriptions.",
        },
        {
          type: "paragraph",
          text: "While I was wireframing, embedding parts of the Dow Jones account system came up as an option. That led to a question for my PM. The Dow Jones template already covered most of what we needed, and WSJ, Barron's and MarketWatch already ran on it. Why not adopt the whole thing and theme it for IBD? We did, and I gave Dow Jones the brand colors, logo marks and other values to theme it.",
        },
        {
          type: "paragraph",
          text: "I set aside my own idea, a personalized dashboard with watchlist widgets, as a nice-to-have. Clear renewal dates, transaction history, an easy way to cancel and a faster launch mattered more, especially after the complaints about surprise charges.",
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Legacy, annotated",
              src: "/work/subscription-journey/cs4-account-keep-kill.png",
              width: 2880,
              height: 1800,
              alt: "The legacy account page annotated for the redesign, with sections boxed in green to keep and red to cut.",
            },
            {
              label: "2024 wireframe",
              src: "/work/subscription-journey/cs4-account-wireframe-2024.png",
              width: 2880,
              height: 1800,
              alt: "My 2024 account overview wireframe: each subscription's next charge and renewal date, saved payment methods and recent billing history.",
            },
          ],
        },
        {
          type: "imagePair",
          caption: "Live page: Dow Jones account template, themed for IBD.",
          items: [
            {
              label: "Legacy",
              src: "/work/subscription-journey/cs4-legacy-account-subscriptions.png",
              width: 2880,
              height: 1893,
              alt: "Before: the legacy subscriptions page. One subscription shows a date with no label, the others say \"Expires On,\" and only one has a Cancel link.",
            },
            {
              label: "Live",
              src: "/work/subscription-journey/cs4-account-live-subscriptions.png",
              width: 3420,
              height: 2040,
              alt: "After: the live subscription page, on the Dow Jones account template themed for IBD, showing the next charge, renewal date and benefits, with links to change or cancel.",
            },
          ],
        },
        {
          type: "image",
          caption: "The live account overview.",
          src: "/work/subscription-journey/cs4-account-live.png",
          width: 3420,
          height: 2040,
          alt: "The live account overview on the Dow Jones account template, with quick links to update a card, change a password and view receipts.",
        },
      ],
    },
    {
      id: "reflection",
      eyebrow: "Reflection",
      heading: "Each time the work came back, I had more say in it",
      blocks: [
        {
          type: "paragraph",
          text: "In 2018 my checkout designs were shelved, and I had no say in that. Next, I was setting the order of the work, starting with cancellation so it could inform everything else. By 2024 I was shaping what got built at all, with a question to my PM about adopting the Dow Jones account page. Staying with the same problem for six years taught me as much as any single redesign.",
        },
        { type: "subheading", text: "What I learned" },
        {
          type: "paragraph",
          text: "Sometimes the best design move is to reuse something that already works. Three brands already ran on the Dow Jones account template. Adopting it got subscribers a clear, working account page sooner than a rebuild would have.",
        },
        { type: "subheading", text: "What I'd do differently" },
        {
          type: "list",
          items: [
            {
              lead: "Test, and not only infer.",
              text: "I didn't A/B test these flows myself. My decisions came from WSJ's research and tests, Baymard's best practices and my own judgment. Today I'd test the save offers and the onboarding steps directly, starting with the webinar step where the most people dropped off.",
            },
            {
              lead: "Sandbox the payment flows.",
              text: "PayPal, Amazon Pay and Apple Pay shipped, but I never saw their pop-up flows end to end. Even getting a test account with fake card data was hard. Next time I'd push for sandbox access at kickoff, because payments are where trust is won or lost.",
            },
            {
              lead: "Name the business calls.",
              text: "The cart came back for scale across brands. I'd track how many orders hold more than one product, to see whether it earns its place.",
            },
            {
              lead: "Agree on success metrics at kickoff.",
              text: "We defined save metrics for the cancellation flow, but the early numbers were week-to-week swings with nothing to compare against. I'd agree on a baseline and a target save rate with the PM before launch, so we'd know whether it worked.",
            },
          ],
        },
        { type: "subheading", text: "Revisited in 2026" },
        {
          type: "paragraph",
          text: "After the acquisition, the cart and checkout followed the Dow Jones design system, but onboarding and cancellation still used IBD's older styles. I redesigned both on that system so the whole journey looks like one product, and used the chance to fix what I'd learned since.",
        },
        {
          type: "list",
          items: [
            {
              lead: "Onboarding:",
              text: "I cut illustrations and device mockups that didn't help anyone finish a step, added a way to text the app download link to your phone, and condensed the webinar sign-up, the step where the most people dropped off, so it's quicker to scan.",
            },
            {
              lead: "Cancellation:",
              text: "it takes fewer screens now, and the reason survey sits on the first one, so every cancellation tells us why. Accepting an offer shows exactly what changes in your subscription, and the button names the offer you picked, like \"Accept 50% off\" or \"Accept 2 months for $17.\"",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Shipped 2022",
              src: "/work/subscription-journey/cs4-onboarding-2022-app.png",
              width: 2880,
              height: 2200,
              alt: "Onboarding step 1 (2022): \"Stay on top of the market with the IBD app,\" with a QR code to download it and screenshots of its features.",
            },
            {
              label: "Reworked in 2026",
              src: "/work/subscription-journey/cs4-rework-onboarding-app.png",
              width: 2880,
              height: 2048,
              alt: "2026 rework of the app download step: scan a QR code, or enter a phone number to get a text link.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Shipped 2022",
              src: "/work/subscription-journey/cs4-onboarding-2022-webinar.png",
              width: 2880,
              height: 3382,
              alt: "Onboarding step 2 (2022): a sign-up form for the new member webinar, with speaker bios and session details.",
            },
            {
              label: "Reworked in 2026",
              src: "/work/subscription-journey/cs4-rework-onboarding-webinar.png",
              width: 2880,
              height: 2668,
              alt: "2026 rework of the webinar step: a condensed sign-up card with the session date and a short form.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Shipped 2022",
              src: "/work/subscription-journey/cs4-cancel-2022-survey.png",
              width: 2880,
              height: 2830,
              alt: "Cancellation confirmation with an optional exit survey. \"Other\" is selected, and a text box asks why the subscriber is cancelling.",
            },
            {
              label: "Reworked in 2026",
              src: "/work/subscription-journey/cs4-rework-cancel-reasons.png",
              width: 2880,
              height: 2772,
              alt: "2026 rework, cancellation step 1 of 2: what the subscriber keeps until the billing cycle ends, with the reason survey on the same screen.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Shipped 2022",
              src: "/work/subscription-journey/cs4-cancel-2022-offer.png",
              width: 2880,
              height: 2048,
              alt: "2022 save offer of three months free, with \"Accept offer\" and \"Proceed with cancellation\" side by side.",
            },
            {
              label: "Reworked in 2026",
              src: "/work/subscription-journey/cs4-rework-cancel-offer.png",
              width: 2880,
              height: 1800,
              alt: "2026 rework, cancellation step 2 of 2: two offers to compare, with the selected one named on the button, \"Accept 50% off offer.\"",
            },
          ],
        },
        { type: "subheading", text: "How I'd use AI now" },
        {
          type: "paragraph",
          text: "I'd use AI to sort thousands of free-text cancellation answers into themes, then have it suggest new survey questions based on what people wrote. The \"Other\" pile would turn into the next version of the survey.",
        },
        { type: "subheading", text: "Closing thought" },
        {
          type: "paragraph",
          text: "A subscription is a conversation between the brand and the customer, from the first offer to cancellation (and even after). My job was to make sure that IBD kept up that relationship at every crucial moment: showing its value, maintaining customer transparency and autonomy, and addressing customers when their needs aren't being met.",
        },
      ],
    },
  ],
}
