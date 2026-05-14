import { BASE_URL } from "./config";

export const logtoConfig = {
  endpoint: "https://lto.martinpetr.dev/",
  appId: "23wutrs1hvhwn7kl7p1wa",
  appSecret: "zXImRsRVwVUlsueMQP8rjuNSSbp75c5T",
  baseUrl: `${BASE_URL}/auth`,
  cookieSecret: "rBynWcRzDiwnY9Qhg539lhivPYnNu2lW",
  cookieSecure: process.env.NODE_ENV === "production",
  resources: ["http://localhost:3001"],
};
