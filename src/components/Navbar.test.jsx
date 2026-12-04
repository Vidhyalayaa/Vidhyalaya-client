import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";
import { MAP_URL } from "../config/portal";

jest.mock("axios", () => ({
  __esModule: true,
  default: { create: jest.fn(() => ({ post: jest.fn() })) },
}));

it("offers the map to signed-in users", () => {
  const store = configureStore({
    reducer: {
      user: (state = { currentUser: { name: "Student", isAdmin: false } }) =>
        state,
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    </Provider>
  );

  const mapLink = screen.getByRole("link", { name: "3D Map" });
  expect(mapLink.getAttribute("href")).toBe(MAP_URL);
  expect(mapLink.getAttribute("target")).toBe("_blank");
  expect(mapLink.getAttribute("rel")).toBe("noopener noreferrer");
});
