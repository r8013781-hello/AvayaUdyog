/**
 * The questions people actually ask before enquiring.
 *
 * Every answer uses only what the owner has confirmed: the scope of work, the
 * founder's 35+ years, the free consultation and free quote, and projects
 * across India. Nothing here states a price, a duration or a project count,
 * because an FAQ is where people decide whether to trust you.
 *
 * The two questions deliberately left out are "how long does it take" and a
 * specific price range. Both are among the most searched, and both are
 * unanswerable here without making something up. They are the first two to
 * add once the business supplies real figures.
 *
 * Kept in this plain module rather than in components/FAQ.jsx so the page's
 * Server Component can import it for JSON-LD without crossing the client
 * boundary — and so the rendered answers and the structured data can only
 * ever come from one source.
 */


export const FAQS = [
  {
    q: "Do you handle the building work, or only the design?",
    a: "Both. We design it, build it and finish it, and one team manages everything on site. If you only need the design, we can do just that too.",
  },
  {
    q: "Do you build offices, shops and restaurants, or only homes?",
    a: "Both. We do homes, from a single room to a full flat or house. For businesses, we do offices, shops, showrooms, restaurants, cafés and bars.",
  },
  {
    q: "What happens in the first consultation?",
    a: "We talk about your space, how you use it and what you want from it. Then we suggest a direction for the layout, materials and finishes. The consultation is free.",
  },
  {
    q: "Do you supply furniture and materials, or do we source them?",
    a: "We take care of both. You choose the materials and finishes with us, and we make furniture to fit your space.",
  },
  {
    q: "Who will actually be working on my project?",
    a: "One team, from the first drawing to the handover. Avaya Udyog is led by its founder, Mr. Biswanath Adhikari, who has over 35 years of experience.",
  },
  {
    q: "How much does an interior project cost?",
    // Deliberately no figure. Nothing in the business's published material
    // establishes a rate, and an invented range would be the single most
    // damaging thing on this page.
    a: "It depends on the size of the space, how much work it needs and the materials you choose. Tell us about your space and we will give you a free quote.",
  },
  {
    // Merged from the retired /process page. Only the two questions that were
    // not already answered above came across — "who will be working on my
    // project", "what happens in the first consultation" and "do you work on
    // offices and shops" were all near-duplicates of existing entries, and a
    // FAQ that asks the same thing twice in different words is worse than a
    // shorter one.
    q: "How long does each stage take?",
    a: "It depends on the size and condition of the space, and how quickly materials are chosen. Once we have seen it and agreed the work, we will talk you through a realistic timeline.",
  },
  {
    q: "Can I make changes once the design is agreed?",
    a: "Yes. Changes are easiest while we are still designing. Once work has started on site, a change can mean undoing finished work and can cost more, so we settle the design carefully first.",
  },
  {
    q: "Where are you based, and do you work outside Kolkata?",
    a: "We are based in Kolkata, West Bengal, and take on projects across India. Tell us your city and a little about the space, and we will explain how we would handle it.",
  },
];
