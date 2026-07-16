import Image from "next/image";
import Link from "next/link";

export interface CategoryTile {
  label: string;
  image: string;
  href: string;
  count: number;
}

export function CategoryTiles({ tiles }: { tiles: CategoryTile[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
      {tiles.map((tile) => (
        <Link
          key={tile.label}
          href={tile.href}
          className="group flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-brand-gray">
            <Image
              src={tile.image}
              alt={tile.label}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="56px"
            />
          </div>
          <div>
            <p className="text-sm font-medium text-brand-black">{tile.label}</p>
            <p className="text-xs text-neutral-500">{tile.count} products</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
