/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  // output: "export",
  images: {
    unoptimized: true,
  },
  eslint: {
    //todo: find a work around for this
    ignoreDuringBuilds: true,
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.(mp4|mp3|ogg)$/,
      use: {
        loader: "file-loader",
        options: {
          publicPath: "/_next/static/files/",
          outputPath: "static/files/",
          name: "[name].[hash].[ext]",
          esModule: false,
        },
      },
    });

    return config;
  },
  serverExternalPackages: ["pdfkit"],
};

module.exports = nextConfig;
