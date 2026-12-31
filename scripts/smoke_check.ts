import request from "supertest";

// app.ts starts a listener unless NODE_ENV is "test", which would keep this script running forever.
process.env.NODE_ENV = "test";
const { default: app } = await import("../src/app.js");

const routes = [
  "/",
  "/identity-lane",
  "/risk-evidence",
  "/board-memo",
  "/verification",
  "/docs",
  "/api/dashboard/summary",
  "/api/identity-lane",
  "/api/risk-evidence",
  "/api/board-memo",
  "/api/verification",
  "/api/sample"
];

for (const route of routes) {
  const response = await request(app).get(route);
  if (response.status !== 200) {
    throw new Error(`Smoke check failed for ${route}: ${response.status}`);
  }
}

console.log(`Smoke check passed for ${routes.length} routes.`);
