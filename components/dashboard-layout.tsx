"use client";

import type React from "react";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Users,
  Calendar,
  CreditCard,
  LogOut,
  Menu,
  X,
  MapPin,
  Building2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

interface UserSession {
  uid: string;
  email: string | null;
  role: string;
  name?: string | null;
}

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  /**
   * If provided, the sidebar will render exactly these items.
   * If omitted, it will fall back to a role-based default.
   */
  navItems?: NavItem[];
  /** Optional title shown in the top bar. Defaults to "FitHub Manager" */
  title?: string;
  /**
   * Force show/hide the branch picker. If undefined, it shows only for gym admins (role-based).
   */
  showBranchPicker?: boolean;
}

const defaultBranches = [
  { id: "all", name: "All Branches" },
  { id: "1", name: "Downtown Branch" },
  { id: "2", name: "Uptown Branch" },
  { id: "3", name: "Westside Branch" },
];

export function DashboardLayout({
  children,
  navItems: navItemsProp,
  title = "FitHub Manager",
  showBranchPicker,
}: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [menuItems, setMenuItems] = useState([]);
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        router.replace("/login");
        return;
      }

      try {
        // Force refresh to ensure latest custom claims are present
        const token = await fbUser.getIdTokenResult(true);
        const roleClaim = (token.claims?.role as string) || "member";

        setUser({
          uid: fbUser.uid,
          email: fbUser.email,
          role: roleClaim,
          name: fbUser.displayName,
        });
      } catch (err) {
        console.warn("Failed to load token claims:", err);
        // Fallback to a minimal session so UI can still render
        setUser({
          uid: fbUser.uid,
          email: fbUser.email,
          role: "member",
          name: fbUser.displayName,
        });
      }
    });

    return () => unsub();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("signOut warning:", e);
    } finally {
      router.replace("/login");
    }
  };

  // Default role-based navigation (used if `navItems` prop is not passed)
  const gymAdminNav: NavItem[] = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/members", label: "Members", icon: Users },
    { href: "/dashboard/classes", label: "Trainers & Classes", icon: Calendar },
    { href: "/dashboard/payments", label: "Payments", icon: CreditCard },
    { href: "/dashboard/branches", label: "Branches", icon: Building2 },
  ];

  const superAdminNav: NavItem[] = [
    { href: "/super-admin", label: "Overview", icon: LayoutDashboard },
    { href: "/super-admin/gyms", label: "Gyms", icon: Building2 },
    { href: "/super-admin/admins", label: "Admins", icon: Users },
    { href: "/super-admin/plans", label: "Plans", icon: CreditCard },
  ];

  const platformRoles = new Set(["super-admin", "owner_platform", "platform"]); // treat these as super-admin UI

  // Decide final nav
  const navItems: NavItem[] = navItemsProp
    ? navItemsProp
    : platformRoles.has(user?.role ?? "")
    ? superAdminNav
    : gymAdminNav;

  if (!user) return null;

  // Decide branch picker visibility: prop overrides, otherwise role-based
  const shouldShowBranchPicker =
    typeof showBranchPicker === "boolean"
      ? showBranchPicker
      : !platformRoles.has(user.role);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card">
        <div className="flex h-16 items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
            <h1 className="text-xl font-sans font-semibold">{title}</h1>
          </div>
          <div className="flex items-center gap-4">
            {shouldShowBranchPicker && (
              <div className="hidden md:flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <Select
                  value={selectedBranch}
                  onValueChange={setSelectedBranch}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {defaultBranches.map((branch) => (
                      <SelectItem key={branch.id} value={branch.id}>
                        {branch.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium text-foreground">
                {user.name || user.email}
              </span>
              <span className="text-xs text-muted-foreground capitalize">
                {user.role}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Optional banner to redirect if role mismatches current area */}
      {platformRoles.has(user.role) &&
        pathname?.startsWith("/dashboard") &&
        navItems === gymAdminNav && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-sm">
            You are logged in as a Super Admin. Go to the{" "}
            <Link href="/super-admin" className="underline font-medium">
              Super Admin panel
            </Link>
            .
          </div>
        )}

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 w-64 transform border-r border-border bg-card transition-transform duration-200 ease-in-out lg:static lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
            "top-16"
          )}
        >
          <nav className="flex flex-col gap-2 p-4">
            {shouldShowBranchPicker && (
              <div className="md:hidden mb-4 pb-4 border-b">
                <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Current Branch</span>
                </div>
                <Select
                  value={selectedBranch}
                  onValueChange={setSelectedBranch}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {defaultBranches.map((branch) => (
                      <SelectItem key={branch.id} value={branch.id}>
                        {branch.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
