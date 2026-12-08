import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/TagList";

export function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="section block">
      <SectionHeading title={[title]} titleClassName="h3" />
      <TagList items={items} />
    </section>
  );
}
