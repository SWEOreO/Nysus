"use client";
import { Suspense } from "react";
import Layout from "../Layouts/HomeLayout";
import SignUp from "./components/SignUp";

export default function SignInPage() {
  return (
    <Layout hasBorder hideLinks>
      <Suspense>
        <SignUp />
      </Suspense>
    </Layout>
  );
}
