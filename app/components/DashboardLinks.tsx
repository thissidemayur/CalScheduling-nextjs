"use client";
import { cn } from "@/lib/utils";
import {
  CalendarCheck,
  HomeIcon,
  LucideProps,
  Settings,
  User2,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface iNavItem {
  id: number;
  name: string;
  href: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}

const dashboardNavItems: iNavItem[] = [
  {
    id: 1,
    name: "Event Types",
    href: "/dashboard",
    icon: HomeIcon,
  },
  {
    id: 2,
    name: "Meeting",
    href: "/dashboard/meetings",
    icon: User2,
  },
  {
    id: 3,
    name: "Avliablity",
    href: "/dashboard/availibility",
    icon: CalendarCheck,
  },
  {
    id: 4,
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function DashboardSidebar() {
  const pathName = usePathname();
  return (
    <>
      {dashboardNavItems.map((item) => (
        <Link
          href={item.href}
          key={item.id}
          className={cn(
            pathName === item.href
              ? "text-primary bg-primary/10"
              : "text-muted-foreground hover:text-foreground",
            "px-2 md:px-4 lg:px-6 flex items-center gap-3 py-2 transition-all hover:text-primary rounded-lg"
          )}
        >
          <item.icon className="size-4" />
          {item.name}
        </Link>
      ))}
    </>
  );
}
