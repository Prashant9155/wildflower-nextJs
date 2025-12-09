import React from "react";
import { useParams } from "react-router-dom";
import policies from "../data/policies.json";
import PolicySection from "./PolicySection";
import Header2 from "./Header2";
import Footer from "./Footer";

export default function PolicyPage() {
  const { slug } = useParams();
  const policy = policies[slug];

  if (!policy) {
    return <h2 className="text-center mt-10">Policy not found</h2>;
  }

  return (
    <div>
      <Header2 />
      <PolicySection title={policy.title} sections={policy.sections} />
      <Footer />
    </div>
  );
}
