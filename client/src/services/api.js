import { PRODUCTS } from "../data/products";
import { ALL_CATEGORIES } from "../data/categories";

// Simulates real backend network latency (e.g. 200ms - 400ms)
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  /**
   * Fetches the products list filtered by search query and category.
   * In a real application, this triggers: GET /api/products?searchQuery=...&category=...
   */
  async getProducts({ searchQuery = "", category = "" } = {}) {
    await delay(300);
    return PRODUCTS.filter((p) => {
      const matchesCategory = !category || p.category === category;
      const matchesSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  },

  /**
   * Fetches a single product by title (matching ID for mock database).
   * In a real application, this triggers: GET /api/products/:title
   */
  async getProductByTitle(title) {
    await delay(200);
    return PRODUCTS.find((p) => p.title === title) || null;
  },

  /**
   * Fetches all product categories.
   * In a real application, this triggers: GET /api/categories
   */
  async getCategories() {
    await delay(200);
    return ALL_CATEGORIES;
  },

  /**
   * Simulates user authentication (Login).
   * In a real application, this triggers: POST /api/auth/login
   */
  async login(email, password) {
    await delay(400);
    if (!email.includes("@")) {
      throw new Error("Invalid email address format.");
    }
    if (password.length < 4) {
      throw new Error("Password must be at least 4 characters long.");
    }
    // Return mock user token details
    return {
      name: email.split("@")[0],
      token: "mock-jwt-auth-token-xyz"
    };
  },

  /**
   * Simulates user registration (Signup).
   * In a real application, this triggers: POST /api/auth/signup
   */
  async signup(name, email, password) {
    await delay(450);
    if (!name.trim()) {
      throw new Error("Name is required.");
    }
    if (!email.includes("@")) {
      throw new Error("Invalid email address format.");
    }
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters long.");
    }
    return {
      name,
      token: "mock-jwt-auth-token-xyz"
    };
  }
};
