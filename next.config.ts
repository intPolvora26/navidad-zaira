import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/": ["./recuerdos/**/*"],
    "/api/memory": ["./recuerdos/**/*"],
  },
};
export default config;
