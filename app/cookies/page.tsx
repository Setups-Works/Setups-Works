import { PolicyPage, policyMetadata } from "@/components/sections/shared/PolicyPage";
import { policies } from "@/data/policies";

export const metadata = policyMetadata(policies.cookies);

export default function Page() {
  return <PolicyPage policy={policies.cookies} />;
}
