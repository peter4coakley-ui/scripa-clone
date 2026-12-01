import { createStartHandler, StartServer } from "@tanstack/react-start/server";
import { renderToString } from "react-dom/server";
import { getRouter } from "./router";

export default createStartHandler({
  createRouter: getRouter,
  render: (props) =>
    renderToString(<StartServer {...props} />),
});
