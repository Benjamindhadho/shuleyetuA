const ROLE_ROUTES: Record<string, string> = {
  SUPER_ADMIN: "/super-admin/dashboard",
  SCHOOL_ADMIN: "/(pages)/school-admin/dashboard",
  TEACHER: "/(pages)/teacher/teacher-dashboard",
  BURSAR: "/(pages)/fee/dashboard",
  PARENT: "/(pages)/parent/myChild",
};

export const resolveRoleRoute = (roles: string[] = []) => {
  if (!roles.length) return "/(home)";

  // priority-based resolution
  const ordered = [
    "SUPER_ADMIN",
    "SCHOOL_ADMIN",
    "TEACHER",
    "BURSAR",
    "PARENT",
  ];

  const matchedRole = ordered.find((role) => roles.includes(role));

  return matchedRole ? ROLE_ROUTES[matchedRole] : "/(home)/unauthorized";
};
