export const ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
  STORE_OWNER: "STORE_OWNER",
};

export const ROLE_LABELS = {
  ADMIN: "Admin",
  USER: "User",
  STORE_OWNER: "Store Owner",
};

export const ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",
  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    USERS: "/admin/users",
    CREATE_USER: "/admin/users/new",
    STORES: "/admin/stores",
    STORE_DETAIL: "/admin/stores/:id",
    CREATE_STORE: "/admin/stores/new",
  },
  USER: {
    STORES: "/user/stores",
    PASSWORD: "/user/password",
  },
  OWNER: {
    DASHBOARD: "/owner/dashboard",
    PASSWORD: "/owner/password",
  },
};

export const DEFAULT_PAGE_SIZE = 10;
