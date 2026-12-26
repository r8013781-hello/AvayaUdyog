/**
 * The project types a visitor can pick in any enquiry form.
 *
 * `value` is a closed list shared with backend/routes/leads.js and the database
 * constraint in migration 013, so changing one means changing all three. Only
 * `label` is shown, and it can be reworded freely.
 */
export const RESIDENTIAL_PROJECT = "Residential";
export const COMMERCIAL_PROJECT = "Commercial / Office";

export const PROJECT_TYPES = [
  { value: RESIDENTIAL_PROJECT, label: "Residential" },
  { value: "Renovation", label: "Renovation" },
  { value: "Modular Kitchen", label: "Modular Kitchen" },
  { value: COMMERCIAL_PROJECT, label: "Office, shop, restaurant or other business" },
  { value: "Not sure yet", label: "Not sure yet" },
];
