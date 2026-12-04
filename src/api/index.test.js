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

  it("uses the configured client for authentication requests", async () => {
    const axios = require("axios").default;
    const { UserSignIn, UserSignUp } = require("./index");
    const client = axios.create.mock.results[0].value;

    await UserSignIn({ email: "student@example.test", password: "pass" });
    await UserSignUp({ email: "student@example.test" });

    expect(client.post).toHaveBeenNthCalledWith(1, "/user/login", {
      email: "student@example.test",
      password: "pass",
    });
    expect(client.post).toHaveBeenNthCalledWith(2, "/user/signup", {
      email: "student@example.test",
    });
  });
});
