"use client";
import Layout from "../Layouts/HomeLayout";
import LandingIntro from "./components/LandingIntro";

export default function Home() {
  return (
    <Layout hasBorder>
      <LandingIntro />
    </Layout>
  );
}
