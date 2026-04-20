import { Link, router } from '@inertiajs/react';
import { LogOut, Moon, Settings, Sun } from 'lucide-react';
import {
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { useAppearance } from '@/hooks/use-appearance';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { cn } from '@/lib/utils';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';
import type { User } from '@/types';

type Props = {
    user: User;
};

export function UserMenuContent({ user }: Props) {
    const cleanup = useMobileNavigation();
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const isDarkMode = resolvedAppearance === 'dark';

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    const handleAppearanceToggle = () => {
        updateAppearance(isDarkMode ? 'light' : 'dark');
    };

    return (
        <>
            <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <UserInfo user={user} showEmail={true} />
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem
                    className="cursor-pointer rounded-md px-2 py-2 focus:bg-accent"
                    onSelect={(event) => {
                        event.preventDefault();
                        handleAppearanceToggle();
                    }}
                >
                    <div className="flex w-full items-center justify-between gap-3 rounded-md border border-border/70 bg-muted/35 px-2.5 py-2">
                        <div className="flex items-center gap-2">
                            <span className="flex size-8 items-center justify-center rounded-full bg-background shadow-sm">
                                {isDarkMode ? (
                                    <Moon className="size-4" />
                                ) : (
                                    <Sun className="size-4" />
                                )}
                            </span>
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">
                                    Tema oscuro
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    Cambia el panel entre claro y oscuro
                                </span>
                            </div>
                        </div>
                        <span
                            aria-hidden="true"
                            className={cn(
                                'relative inline-flex h-6 w-10 shrink-0 rounded-full transition-colors',
                                isDarkMode ? 'bg-primary' : 'bg-border',
                            )}
                        >
                            <span
                                className={cn(
                                    'absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform dark:bg-card',
                                    isDarkMode && 'translate-x-4',
                                )}
                            />
                        </span>
                    </div>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link
                        className="block w-full cursor-pointer"
                        href={edit()}
                        prefetch
                        onClick={cleanup}
                    >
                        <Settings className="mr-2" />
                        Settings
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link
                    className="block w-full cursor-pointer"
                    href={logout()}
                    as="button"
                    onClick={handleLogout}
                    data-test="logout-button"
                >
                    <LogOut className="mr-2" />
                    Log out
                </Link>
            </DropdownMenuItem>
        </>
    );
}
