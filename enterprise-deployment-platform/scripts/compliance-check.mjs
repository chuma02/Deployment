const requiredEnvironmentKeys = [
  "NEXT_PUBLIC_APP_ENV",
  "TENANT_HEADER_NAME",
  "JWT_ISSUER",
  "JWT_AUDIENCE",
];

const missing = requiredEnvironmentKeys.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error("Compliance check failed. Missing environment variables:", missing);
  process.exit(1);
}

console.log("Compliance check passed. Required environment keys are configured.");
