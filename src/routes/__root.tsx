import {
  createRootRouteWithContext,
  Outlet,
} from "@tanstack/react-router";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import Layout from "@/components/feature/Layout";

export const Route = createRootRouteWithContext()({
  component: RootComponent,
});

function RootComponent() {
  return (
    <I18nextProvider i18n={i18n}>
      <Layout>
        <Outlet />
      </Layout>
    </I18nextProvider>
  );
}
