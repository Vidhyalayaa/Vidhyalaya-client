import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { ThemeProvider } from "styled-components";
import { MAP_URL } from "../config/portal";
import { lightTheme } from "../utils/Themes";
import Authentication from "./Authentication";

jest.mock("axios", () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
    create: jest.fn(() => ({ post: jest.fn() })),
  },
}));

it("offers the public 3D map link on the sign-in screen", () => {
  const store = configureStore({
    reducer: { user: (state = { currentUser: null }) => state },
  });

  render(
    <Provider store={store}>
      <ThemeProvider theme={lightTheme}>
        <Authentication />
      </ThemeProvider>
    </Provider>
  );

  const mapLink = screen.getByRole("link", { name: "Explore the 3D map" });
  expect(mapLink.getAttribute("href")).toBe(MAP_URL);
  expect(mapLink.getAttribute("target")).toBe("_blank");
  expect(mapLink.getAttribute("rel")).toBe("noopener noreferrer");
});
