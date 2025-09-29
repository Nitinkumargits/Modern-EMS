import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import {
  Users,
  Building2,
  GraduationCap,
  BarChart4,
  Calendar,
  Settings,
  ClipboardList,
  MessageSquare,
  Home,
  ServerCog,
} from "lucide-react";

/**
 * @typedef {Object} SidebarNavProps
 * @property {boolean} isCollapsed - Whether the sidebar is collapsed
 * @property {string} [className] - Additional CSS classes
 * @property {Object} [props] - Additional HTML attributes
 */

export function SidebarNav({ className, isCollapsed, ...props }) {
  const location = useLocation();

  const items = [
    {
      title: "Dashboard",
      href: "/",
      icon: Home,
    },
    {
      title: "Employees",
      href: "/employees",
      icon: Users,
    },
    {
      title: "Departments",
      href: "/departments",
      icon: Building2,
    },
    {
      title: "Training",
      href: "/training",
      icon: GraduationCap,
    },
    {
      title: "Performance",
      href: "/performance",
      icon: BarChart4,
    },
    {
      title: "Calendar",
      href: "/calendar",
      icon: Calendar,
    },
    {
      title: "Tasks",
      href: "/tasks",
      icon: ClipboardList,
    },
    {
      title: "Communication",
      href: "/messages",
      icon: MessageSquare,
    },
    {
      title: "Settings",
      href: "/settings",
      icon: Settings,
    },
    {
      title: "Administration",
      href: "/admin",
      icon: ServerCog,
    },
  ];

  return (
    <nav className={cn("flex flex-col gap-2", className)} {...props}>
      {items.map((item) => {
        const isActive = location.pathname === item.href;
        return (
          <Button
            key={item.href}
            variant={isActive ? "secondary" : "ghost"}
            size={isCollapsed ? "icon" : "default"}
            className={cn("justify-start", isCollapsed && "h-10 w-10 p-0")}
            asChild>
            <Link to={item.href}>
              <item.icon className={cn("h-5 w-5", !isCollapsed && "mr-2")} />
              {!isCollapsed && <span>{item.title}</span>}
            </Link>
          </Button>
        );
      })}
    </nav>
  );
}
