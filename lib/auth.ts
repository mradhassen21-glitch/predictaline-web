export type Role = "admin" | "employee" | "technician";

export interface Session {
  name: string;
  role: Role;
}

export const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrateur",
  employee: "Opérateur",
  technician: "Technicien",
};

export const ROLE_HOME: Record<Role, string> = {
  admin: "/admin",
  employee: "/employee",
  technician: "/technician",
};
