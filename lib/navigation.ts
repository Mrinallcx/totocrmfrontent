import {
  Building2Icon,
  CalendarDaysIcon,
  CircleHelpIcon,
  FileChartColumnIcon,
  HandshakeIcon,
  LayoutDashboardIcon,
  ListTodoIcon,
  SearchIcon,
  Settings2Icon,
  UsersIcon,
} from "lucide-react"

export const crmUser = {
  name: "Steven",
  email: "steven@totocrm.com",
  avatar: "",
}

export const crmNavMain = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboardIcon,
  },
  {
    title: "Contacts",
    url: "/contacts",
    icon: UsersIcon,
  },
  {
    title: "Organizations",
    url: "/organizations",
    icon: Building2Icon,
  },
  {
    title: "Opportunities",
    url: "/opportunities",
    icon: HandshakeIcon,
  },
  {
    title: "Tasks & Follow-ups",
    url: "/tasks",
    icon: ListTodoIcon,
  },
  {
    title: "Calendar",
    url: "/calendar",
    icon: CalendarDaysIcon,
  },
] as const

export const crmNavDocuments = [
  {
    name: "Pipeline",
    url: "/pipeline",
    icon: FileChartColumnIcon,
  },
] as const

export const crmNavSecondary = [
  {
    title: "Settings",
    url: "/settings",
    icon: Settings2Icon,
  },
  {
    title: "Get Help",
    url: "#",
    icon: CircleHelpIcon,
  },
  {
    title: "Search",
    url: "#",
    icon: SearchIcon,
  },
] as const

export const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/contacts": "Contacts",
  "/organizations": "Organizations",
  "/opportunities": "Opportunities",
  "/pipeline": "Pipeline",
  "/tasks": "Tasks & Follow-ups",
  "/calendar": "Calendar",
  "/activity": "Activity",
  "/settings": "Settings",
}

export function getPageTitle(pathname: string) {
  if (pageTitles[pathname]) {
    return pageTitles[pathname]
  }

  if (pathname.startsWith("/contacts/")) {
    return "Contact Details"
  }

  if (pathname.startsWith("/organizations/")) {
    return "Organization Details"
  }

  if (pathname.startsWith("/opportunities/")) {
    return "Opportunity Details"
  }

  if (pathname.startsWith("/settings")) {
    return "Settings"
  }

  return "Toto CRM"
}
