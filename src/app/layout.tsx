import Providers from "@/context/providers/Providers";
import StyledComponentsRegistry from "@/lib/registry";
import "@/styles/css/global.css";
import { getServerTheme } from "@/utils/theme";
import { GoogleAnalytics } from "@next/third-parties/google";

const lightTheme = {
  background: "#ffffff",
  text: "#000000",
};

const darkTheme = {
  background: "#000000",
  text: "#ffffff",
};

const themes = {
  light: lightTheme,
  dark: darkTheme,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const serverTheme = await getServerTheme();
  const theme = themes[serverTheme] || lightTheme;
  return (
    <html lang="en" data-theme={theme}>
      <head>
        <meta
          name="viewport"
          content="width=device-width,initial-scale=1.0,minimum-scale=1"
        />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          //@ts-ignore
          crossOrigin="true"
        />
        <GoogleAnalytics gaId="G-ZPT37JPZQN" />
      </head>
      <body>
        <main style={{ height: "100%" }}>
          <Providers theme={theme}>
            <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
          </Providers>
        </main>
      </body>
    </html>
  );
}
