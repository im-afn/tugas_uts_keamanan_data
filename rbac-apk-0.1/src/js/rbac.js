/**
 * RBAC Frontend - Single File Module
 * Menggabungkan: constants, helpers, auth, api, permission, services, middleware
 */

// ============================================================
// SECTION: constants.js
// ============================================================
export const API_BASE_URL = "http://127.0.0.1:8000/api";

export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
  PERMISSIONS: "permissions",
};

export const PERMISSIONS = {
  VIEW_PRODUCT: "view_product",
  CREATE_PRODUCT: "create_product",
  UPDATE_PRODUCT: "update_product",
  DELETE_PRODUCT: "delete_product",
};

export const ROLE_LABELS = {
  admin: "Administrator",
  staff: "Staff Member",
  user: "User",
};

// ============================================================
// SECTION: helpers.js
// ============================================================
export function escapeHtml(text) {
  if (!text) return "";
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function truncate(text, length = 50) {
  if (!text || text.length <= length) return text;
  return text.substring(0, length) + "...";
}

// ============================================================
// SECTION: auth.js (Core)
// ============================================================
export function getToken() {
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
}

export function setToken(token) {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
}

export function getUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || "null");
}

export function setUser(user) {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

export function getPermissions() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.PERMISSIONS) || "[]");
}

export function setPermissions(permissions) {
  localStorage.setItem(STORAGE_KEYS.PERMISSIONS, JSON.stringify(permissions));
}

export function clearStorage() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.PERMISSIONS);
}

export function isAuthenticated() {
  return !!getToken();
}

// ============================================================
// SECTION: api.js
// ============================================================
class ApiService {
  async request(endpoint, options = {}) {
    const token = getToken();

    const config = {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      ...options,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (response.status === 204) {
      return null;
    }

    if (response.status === 401) {
      clearStorage();
      window.location.hash = "#/login";
      throw {
        status: 401,
        message: "Session expired. Please login again.",
      };
    }

    let data;
    try {
      data = await response.json();
    } catch (error) {
      const text = await response.text();
      data = { message: text || "Request failed" };
    }

    if (!response.ok) {
      throw {
        status: response.status,
        message: data.message || "Something went wrong",
        data: data,
      };
    }

    return data;
  }

  get(endpoint, params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`${endpoint}${query ? "?" + query : ""}`);
  }

  post(endpoint, data) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  put(endpoint, data) {
    return this.request(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  delete(endpoint) {
    return this.request(endpoint, { method: "DELETE" });
  }
}

export const api = new ApiService();

// ============================================================
// SECTION: permission.js (Core)
// ============================================================
class Permission {
  constructor() {
    this.permissions = [];
  }

  load() {
    this.permissions = getPermissions();
  }

  can(permission) {
    return this.permissions.includes(permission);
  }

  cannot(permission) {
    return !this.can(permission);
  }

  hasAny(permissions) {
    return permissions.some((p) => this.can(p));
  }

  hasAll(permissions) {
    return permissions.every((p) => this.can(p));
  }

  getAll() {
    return this.permissions;
  }
}

export const permission = new Permission();

// ============================================================
// SECTION: auth.service.js
// ============================================================
export const authService = {
  async login(email, password) {
    const response = await api.post("/login", { email, password });

    setToken(response.token);
    setUser(response.user);
    setPermissions(response.permissions);

    return response;
  },

  async logout() {
    try {
      await api.post("/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      clearStorage();
    }
  },

  async getProfile() {
    return await api.get("/me");
  },
};

// ============================================================
// SECTION: product.service.js
// ============================================================
export const productService = {
  async getAll() {
    return await api.get("/products");
  },

  async getById(id) {
    return await api.get(`/products/${id}`);
  },

  async create(data) {
    return await api.post("/products", data);
  },

  async update(id, data) {
    return await api.put(`/products/${id}`, data);
  },

  async delete(id) {
    return await api.delete(`/products/${id}`);
  },
};

// ============================================================
// SECTION: middleware/auth.js
// ============================================================
export function authGuard({ resolve, reject, router }) {
  if (isAuthenticated()) {
    resolve();
  } else {
    reject();
    router.navigate("/login");
  }
}

// ============================================================
// SECTION: middleware/permission.js
// ============================================================
export function permissionGuard(requiredPermission) {
  return function ({ resolve, reject, router, app }) {
    permission.load();

    if (permission.can(requiredPermission)) {
      resolve();
    } else {
      reject();
      app.dialog.alert("You do not have permission to access this page");
      router.navigate("/home");
    }
  };
}
