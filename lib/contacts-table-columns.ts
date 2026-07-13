import type { VisibilityState } from "@tanstack/react-table"

export const CONTACTS_COLUMN_STORAGE_KEY = "toto-crm-contacts-columns-v2"

export const contactColumnLabels: Record<string, string> = {
  avatar: "Avatar",
  name: "Name",
  jobTitle: "Job Title",
  organization: "Organization",
  category: "Category",
  buyerRole: "Buyer Role",
  owner: "Owner",
  email: "Email",
  phone: "Phone",
  relationshipScore: "Relationship Score",
  lastInteraction: "Last Interaction",
  nextTouch: "Next Touch",
  followUpStatus: "Follow-up Status",
  openOpportunities: "Open Opportunities",
  tags: "Tags",
}

/** Default visible: core fields + job title, email, category */
export const defaultContactColumnVisibility: VisibilityState = {
  buyerRole: false,
  phone: false,
  lastInteraction: false,
  nextTouch: false,
  openOpportunities: false,
  tags: false,
}

export function loadContactColumnVisibility(): VisibilityState {
  if (typeof window === "undefined") {
    return defaultContactColumnVisibility
  }

  try {
    const stored = window.localStorage.getItem(CONTACTS_COLUMN_STORAGE_KEY)
    if (!stored) {
      return defaultContactColumnVisibility
    }

    return {
      ...defaultContactColumnVisibility,
      ...(JSON.parse(stored) as VisibilityState),
    }
  } catch {
    return defaultContactColumnVisibility
  }
}

export function saveContactColumnVisibility(visibility: VisibilityState) {
  window.localStorage.setItem(
    CONTACTS_COLUMN_STORAGE_KEY,
    JSON.stringify(visibility)
  )
}
