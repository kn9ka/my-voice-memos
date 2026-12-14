import { BrowserRouter } from "react-router";

import { Navigation } from "./Navigation";

export const App = () => {
  return (
    <BrowserRouter basename="/">
      <Navigation />
    </BrowserRouter>
  );
};
