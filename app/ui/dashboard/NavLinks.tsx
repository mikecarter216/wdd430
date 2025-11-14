"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  UsersIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";

interface NavLink {
  name: string;
  href: string;
  icon: React.ElementType;
}

const links: NavLink[] = [
  { name: "Home", href: "/dashboard", icon: HomeIcon },
  { name: "Invoices", href: "/dashboard/invoices", icon: DocumentTextIcon },
  { name: "Customers", href: "/dashboard/customers", icon: UsersIcon },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2 p-4">
      {links.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.name}
            href={link.href}
            className={`flex items-center gap-2 p-3 rounded-lg transition
              ${isActive ? "bg-blue-600 text-white" : "hover:bg-blue-100 text-gray-700"}
            `}
          >
            <Icon className="w-5 h-5" />
            <span>{link.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
