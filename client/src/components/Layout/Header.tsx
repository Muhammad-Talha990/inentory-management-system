import { useAuth } from '@/context/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

export function Header({ toggleSidebar }: { toggleSidebar: () => void }) {
    const { user } = useAuth();

    return (
        <header className="h-16 border-b bg-card flex items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
                    <Menu className="w-5 h-5" />
                </Button>
                <h1 className="text-xl font-semibold text-foreground hidden md:block">
                    Dashboard
                </h1>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium hidden sm:block">{user?.name}</span>
                    <Avatar className="w-8 h-8">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-primary/10 text-primary">
                            {user?.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </header>
    );
}
