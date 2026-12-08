import { PageHeader } from "@/components/sections/shared/PageHeader";

export default function NotFound() {
  return (
    <PageHeader eyebrow="404" title="Page not found" intro="The page you were looking for is not here." actions={[{ label: "Back to home", href: "/" }]} />
  );
}
