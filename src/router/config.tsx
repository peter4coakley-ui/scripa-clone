import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Layout from "@/components/feature/Layout";
import Home from "../pages/home/page";
import CommercialServices from "../pages/commercial-services/page";
import IndustrialWarehouse from "../pages/industrial-warehouse-space-central-new-york/page";
import ResidentialServices from "../pages/residential-services/page";
import PropertyManagement from "../pages/property-management/page";
import DevelopmentAdvisory from "../pages/development-advisory/page";
import Listings from "../pages/listings/page";
import ListingDetail from "../pages/listing-detail/page";
import Team from "../pages/team/page";
import AgentPage from "../pages/agent/page";
import Reviews from "../pages/reviews/page";
import About from "../pages/about/page";
import Careers from "../pages/careers/page";
import Contact from "../pages/contact/page";
import News from "../pages/news/page";
import SellingCommercialProperty from "../pages/news/selling-commercial-property-central-new-york/page";
import PropertyManagementArticle from "../pages/news/property-management-central-new-york/page";
import BuyingCommercialLand from "../pages/news/buying-commercial-land-central-new-york/page";
import Relocation from "../pages/relocation/page";
import BuyerGuide from "../pages/buyer-guide/page";
import SellerGuide from "../pages/seller-guide/page";
import Neighborhoods from "../pages/neighborhoods/page";
import StandardizedOperatingProcedure from "../pages/standardized-operating-procedure/page";
import FairHousing from "../pages/fair-housing/page";
import Privacy from "../pages/privacy/page";
import Accessibility from "../pages/accessibility/page";
import Videos from "../pages/videos/page";
import Resources from "../pages/resources/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: "/commercial-services",
    element: (
      <Layout>
        <CommercialServices />
      </Layout>
    ),
  },
  {
    path: "/industrial-warehouse-space-central-new-york",
    element: (
      <Layout>
        <IndustrialWarehouse />
      </Layout>
    ),
  },
  {
    path: "/residential-services",
    element: (
      <Layout>
        <ResidentialServices />
      </Layout>
    ),
  },
  {
    path: "/property-management",
    element: (
      <Layout>
        <PropertyManagement />
      </Layout>
    ),
  },
  {
    path: "/development-advisory",
    element: (
      <Layout>
        <DevelopmentAdvisory />
      </Layout>
    ),
  },
  {
    path: "/listings",
    element: (
      <Layout>
        <Listings />
      </Layout>
    ),
  },
  {
    path: "/listings/:id",
    element: (
      <Layout>
        <ListingDetail />
      </Layout>
    ),
  },
  {
    path: "/team",
    element: (
      <Layout>
        <Team />
      </Layout>
    ),
  },
  {
    path: "/team/:slug",
    element: (
      <Layout>
        <AgentPage />
      </Layout>
    ),
  },
  {
    path: "/videos",
    element: (
      <Layout>
        <Videos />
      </Layout>
    ),
  },
  {
    path: "/resources",
    element: (
      <Layout>
        <Resources />
      </Layout>
    ),
  },
  {
    path: "/reviews",
    element: (
      <Layout>
        <Reviews />
      </Layout>
    ),
  },
  {
    path: "/about",
    element: (
      <Layout>
        <About />
      </Layout>
    ),
  },
  {
    path: "/careers",
    element: (
      <Layout>
        <Careers />
      </Layout>
    ),
  },
  {
    path: "/contact",
    element: (
      <Layout>
        <Contact />
      </Layout>
    ),
  },
  {
    path: "/news",
    element: (
      <Layout>
        <News />
      </Layout>
    ),
  },
  {
    path: "/news/selling-commercial-property-central-new-york",
    element: (
      <Layout>
        <SellingCommercialProperty />
      </Layout>
    ),
  },
  {
    path: "/news/property-management-central-new-york",
    element: (
      <Layout>
        <PropertyManagementArticle />
      </Layout>
    ),
  },
  {
    path: "/news/buying-commercial-land-central-new-york",
    element: (
      <Layout>
        <BuyingCommercialLand />
      </Layout>
    ),
  },
  {
    path: "/relocation",
    element: (
      <Layout>
        <Relocation />
      </Layout>
    ),
  },
  {
    path: "/buyer-guide",
    element: (
      <Layout>
        <BuyerGuide />
      </Layout>
    ),
  },
  {
    path: "/seller-guide",
    element: (
      <Layout>
        <SellerGuide />
      </Layout>
    ),
  },
  {
    path: "/neighborhoods",
    element: (
      <Layout>
        <Neighborhoods />
      </Layout>
    ),
  },
  {
    path: "/standardized-operating-procedure",
    element: (
      <Layout>
        <StandardizedOperatingProcedure />
      </Layout>
    ),
  },
  {
    path: "/fair-housing",
    element: (
      <Layout>
        <FairHousing />
      </Layout>
    ),
  },
  {
    path: "/privacy",
    element: (
      <Layout>
        <Privacy />
      </Layout>
    ),
  },
  {
    path: "/accessibility",
    element: (
      <Layout>
        <Accessibility />
      </Layout>
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;