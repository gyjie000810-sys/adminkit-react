// Team and projects of the profile page (/pages-profile)

export const team = [
  {
    name: "Sharon Lessman",
    role: "team.designLead",
    avatar: "avatar-3.jpg",
    email: "sharon.lessman@example.com",
  },
  {
    name: "Christina Mason",
    role: "team.devLead",
    avatar: "avatar-4.jpg",
    email: "christina.mason@example.com",
  },
  {
    name: "William Harris",
    role: "team.productManager",
    avatar: "avatar-2.jpg",
    email: "william.harris@example.com",
  },
  {
    name: "Vanessa Tucker",
    role: "team.uxResearcher",
    avatar: "avatar-5.jpg",
    email: "vanessa.tucker@example.com",
  },
] as const;

export const projects = [
  {
    name: "Company posters",
    role: "project.leadDesigner",
    status: "project.inProgress",
    color: "warning",
    progress: 75,
    due: "2026-11-06",
  },
  {
    name: "Upgrade CRM software",
    role: "project.uiDesign",
    status: "project.inProgress",
    color: "warning",
    progress: 50,
    due: "2026-11-20",
  },
  {
    name: "New company logo",
    role: "project.brandDesign",
    status: "project.onHold",
    color: "danger",
    progress: 20,
    due: "2026-12-04",
  },
  {
    name: "Landing page redesign",
    role: "project.leadDesigner",
    status: "project.finished",
    color: "success",
    progress: 100,
    due: "2026-10-16",
  },
] as const;
