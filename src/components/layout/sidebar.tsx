import Link from "next/link";
import Image from "next/image";

export function Sidebar() {
  return (
    <div className="flex h-full max-h-screen flex-col border-r-4 border-text-dark bg-ubuntu-yellow">
      <div className="flex h-14 items-center border-b-4 border-text-dark px-6">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-semibold"
        >
          <Image src="/images/LOGO.PNG" alt="Ubuntu Tech Logo" width={140} height={32} />
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-4 font-bebas text-lg">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-dark transition-all hover:bg-card-papiro/50"
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </div>
  );
}