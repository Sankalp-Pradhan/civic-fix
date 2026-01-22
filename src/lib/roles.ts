// src/lib/roles.ts
const ADMIN_EMAILS = ["admin@civicfix.com"];

export const getUserRole = (email?: string | null) => {
    if (!email) return "user";
    return ADMIN_EMAILS.includes(email) ? "admin" : "user";
};
