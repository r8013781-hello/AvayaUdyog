import { COMMERCIAL_PROJECT, RESIDENTIAL_PROJECT } from "./projectTypes";

/**
 * The choices in the free quote form. `project` must be a value from
 * lib/projectTypes.js; everything else is only wording and goes into the
 * enquiry's message for the team to read in the CRM.
 */
const HOME_SIZES = ["1 BHK", "2 BHK", "3 BHK", "4 BHK or larger", "House or villa", "Only one room"];

export const QUOTE_SPACES = [
  { id: "home", label: "A home", hint: "Full flat, house or a few rooms", project: RESIDENTIAL_PROJECT, sizes: HOME_SIZES },
  { id: "kitchen", label: "A kitchen", hint: "New or replacing an old one", project: "Modular Kitchen", sizes: ["Straight", "L-shaped", "U-shaped", "Parallel", "Not sure yet"] },
  { id: "renovation", label: "A renovation", hint: "Reworking where you live now", project: "Renovation", sizes: HOME_SIZES },
  { id: "business", label: "A business space", hint: "Office, shop, showroom or restaurant", project: COMMERCIAL_PROJECT, sizes: ["Office", "Shop", "Showroom", "Restaurant, café or bar", "Something else"] },
];

export const QUOTE_STARTS = ["As soon as possible", "In 1 to 3 months", "Later than 3 months", "Only planning for now"];

export function quoteMessage({ space, size, start, contactBy, likes = [] }) {
  return `Free quote request. Space: ${space.label.replace(/^A /, "")} (${size}). Start: ${start}. Contact by: ${contactBy}.${likes.length ? ` Wants work like: ${likes.join(", ")}.` : ""}`;
}
