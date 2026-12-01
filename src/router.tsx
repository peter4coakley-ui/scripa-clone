import {
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import {
  TanStackRouterDevtools,
} from "@tanstack/router-devtools";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
  });
}

export { RouterProvider, TanStackRouterDevtools };
