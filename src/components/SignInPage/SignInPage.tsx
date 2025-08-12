"use client";
import { Suspense } from "react";
import Layout from "../Layouts/HomeLayout";
import SignIn from "./components/SignIn";

export default function SignInPage() {
  return (
    <Layout hasBorder hideLinks>
      <Suspense>
        <SignIn />
      </Suspense>
    </Layout>
  );
}
