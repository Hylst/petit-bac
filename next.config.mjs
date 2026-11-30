/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/petit-bac",
  trailingSlash: true,
  typescript: { ignoreBuildErrors: true },
}

export default nextConfig
