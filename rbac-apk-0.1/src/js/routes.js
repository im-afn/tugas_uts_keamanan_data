// Import pages
import LoginPage from "../pages/login.f7";
import HomePage from "../pages/home.f7";
import ProductPage from "../pages/product.f7";
import NotFoundPage from "../pages/404.f7";

// Import dari rbac.js
import { authGuard, permissionGuard, PERMISSIONS } from "./rbac.js";

var routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    component: LoginPage,
  },
  {
    path: "/home",
    component: HomePage,
    beforeEnter: authGuard,
  },
  {
    path: "/products",
    component: ProductPage,
    beforeEnter: [authGuard, permissionGuard(PERMISSIONS.VIEW_PRODUCT)],
  },
  {
    path: "(.*)",
    component: NotFoundPage,
  },
];

export default routes;
