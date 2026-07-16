import Link from "next/link";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AdminTopbar({
  adminName,
  adminEmail,
}: {
  adminName: string;
  adminEmail: string;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-neutral-100 bg-white/90 px-6 backdrop-blur">
      <div className="lg:hidden" />
      <p className="hidden text-sm font-medium text-neutral-500 lg:block">
        Welcome back,&nbsp;<span className="text-brand-black">{adminName}</span>
      </p>

      <Link href="/admin/profile" className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-brand-black">{adminName}</p>
          <p className="text-xs text-neutral-400">{adminEmail}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-black text-xs font-semibold text-white">
          {initials(adminName)}
        </div>
      </Link>
    </header>
  );
}
