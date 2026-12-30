import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: __dirname },
  // Forms carry passwords, civil IDs and signatures: never print them in the development log.
  logging: { serverFunctions: false },
};

export default config;
