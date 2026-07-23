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
    <header className="sticky top-0 z-20 flex h-16 select-none items-center justify-between border-b border-neutral-200/70 bg-white/80 px-6 shadow-[0_1px_0_rgba(0,0,0,0.02)] backdrop-blur-md">
      <div className="lg:hidden" />
      <p className="hidden text-sm text-neutral-500 lg:block">
        Welcome back,&nbsp;
        <span className="font-semibold text-brand-black">{adminName}</span>
      </p>

      <Link
        href="/admin/profile"
        className="group flex items-center gap-3 rounded-full py-1 pl-3 pr-1 transition-colors hover:bg-brand-gray/60"
      >
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-brand-black">{adminName}</p>
          <p className="text-xs text-neutral-400">{adminEmail}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-blue-dark text-xs font-semibold text-white ring-2 ring-white shadow-md transition-shadow group-hover:shadow-lg">
          {initials(adminName)}
        </div>
      </Link>
    </header>
  );
}
