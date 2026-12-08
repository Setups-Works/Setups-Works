import { Icon, type IconName } from "@/components/ui/Icon";

// where each icon comes to rest: [name, x, y] centres in rem on the 138 x 85 stage
const tools: [IconName, number, number][] = [
  ["nib", 17.5, 53.4], ["fountain", 13.1, 60.9], ["venn", 21.7, 60.9], ["button", 32.5, 63],
  ["shapes", 45, 62.2], ["pencil", 17.1, 68.5], ["stack", 25.8, 68.5], ["wand", 39.1, 68.5],
];

export function Pile() {
  return (
    <div className="pile" aria-hidden="true">
      {tools.map(([name, x, y]) => (
        <span key={name} style={{ left: `${x - 4.15}rem`, top: `${y - 4.15}rem` }}>
          <Icon name={name} />
        </span>
      ))}
    </div>
  );
}
