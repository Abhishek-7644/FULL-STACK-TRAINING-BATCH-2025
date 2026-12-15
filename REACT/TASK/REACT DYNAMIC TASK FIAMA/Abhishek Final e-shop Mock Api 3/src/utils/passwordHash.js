// Demo-only client-side digest so plaintext passwords are not sent to MockAPI.
// Real authentication must hash passwords on a trusted server (e.g. Argon2/bcrypt).
export async function hashPassword(password) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure password hashing is unavailable in this browser.");
  }
  const bytes = new TextEncoder().encode(String(password));
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function toAppUser(record) {
  if (!record) return null;
  const fullName = String(record.name || "").trim();
  const parts = fullName ? fullName.split(/\s+/) : [];
  return {
    ...record,
    firstName: record.firstName || parts[0] || "",
    lastName: record.lastName || parts.slice(1).join(" "),
    displayName: record.displayName || fullName,
    role: record.role || "user",
  };
}
