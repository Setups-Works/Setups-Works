import { PolicyPage, policyMetadata } from "@/components/sections/shared/PolicyPage";
import { policies } from "@/data/policies";

export const metadata = policyMetadata(policies.terms);

export default function Page() {
  return <PolicyPage policy={policies.terms} />;
}
