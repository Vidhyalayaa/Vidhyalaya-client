jest.mock("axios", () => ({
  __esModule: true,
  default: {
    create: jest.fn(() => ({ post: jest.fn() })),
  },
}));

describe("API base URL", () => {
  const originalApiUrl = process.env.REACT_APP_API_URL;

  afterEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
    if (originalApiUrl === undefined) {
      delete process.env.REACT_APP_API_URL;
    } else {
      process.env.REACT_APP_API_URL = originalApiUrl;
    }
  });

  it("uses the configured server URL", () => {
    process.env.REACT_APP_API_URL = "https://api.example.test/api/";
    const axios = require("axios").default;

    require("./index");

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: "https://api.example.test/api/",
    });
  });

  it("retains the local API URL when no override is set", () => {
    delete process.env.REACT_APP_API_URL;
    const axios = require("axios").default;

    require("./index");

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: "http://localhost:8081/api/",
    });
  });
});
