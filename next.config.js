/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  basePath: process.env.BASE_PATH || "",
};
