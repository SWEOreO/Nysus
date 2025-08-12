"use client";
import { PropsWithChildren } from "@/types";
import { FC } from "react";
import { ToastContainer } from "react-toastify";
import { ThemeProvider } from "styled-components";

const Providers: FC<PropsWithChildren & { theme: any }> = ({
  children,
  theme,
}) => {
  return (
    <ThemeProvider theme={theme}>
      {children}
      <ToastContainer />
    </ThemeProvider>
  );
};

export default Providers;
