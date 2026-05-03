// For local backend development, developers can set VITE_USE_LOCAL_BACKEND=true
// For remote backend (default), we use proxy or direct connection based on VITE_API_BASE_URL
const API_URL =
  import.meta.env.VITE_USE_LOCAL_BACKEND === "true"
    ? "http://localhost:8000" // Local Django dev server
    : import.meta.env.VITE_API_BASE_URL || ""; // Remote backend or proxy

// Roles
const roles = {
  ADMIN: "Admin",
  AGENT: "Agent",
  BUYER: "Buyer",
};

export { API_URL, roles };
