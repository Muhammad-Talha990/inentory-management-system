import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Package, ShoppingCart, Users, BarChart3, LogOut } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';

const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: Package, label: 'Inventory', href: '/inventory' },
    { icon: ShoppingCart, label: 'Sales & POS', href: '/pos' },
    { icon: BarChart3, label: 'Reports', href: '/reports' },
    { icon: Users, label: 'Users', href: '/users', role: 'admin' },
];

export function Sidebar() {
    const { pathname } = useLocation();
    const { logout, user } = useAuth();

    return (
        <aside className="w-64 bg-card text-card-foreground border-r h-screen hidden md:flex flex-col">
            <div className="p-4 border-b flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    F
                </div>
                <span className="font-bold text-lg tracking-tight">FreshMarket</span>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {sidebarItems.map((item) => {
                    if (item.role && user?.role !== item.role) return null;

                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t">
                <Button
                    variant="ghost"
                    className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={logout}
                >
                    <LogOut className="w-4 h-4 mr-3" />
                    Logout
                </Button>
            </div>
        </aside>
    );
}
