import { spawn } from "node:child_process";

const minimum = {
  performance: 0.8,
  accessibility: 0.9,
  "best-practices": 0.9,
  seo: 0.9,
};

console.log("Performance budget policy");
for (const [metric, threshold] of Object.entries(minimum)) {
  console.log(`- ${metric}: ${threshold}`);
}

console.log(
  "Placeholder check: run Lighthouse in CI and fail if any score is below thresholds.",
);

const isCi = process.env.CI === "true";
if (isCi) {
  const server = spawn("npm", ["run", "start"], { stdio: "inherit", shell: true });

  setTimeout(() => {
    server.kill();
    console.log("Skipping full lighthouse run in template project.");
    process.exit(0);
  }, 3000);
}
