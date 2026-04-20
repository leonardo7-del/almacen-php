import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-10 items-center justify-center rounded-sm bg-sidebar-primary text-sidebar-primary-foreground shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)]">
                <AppLogoIcon className="size-5 fill-current text-white" />
            </div>
            <div className="ml-2 grid flex-1 text-left leading-tight">
                <span className="truncate text-[11px] font-bold tracking-[0.18em] text-sidebar-primary uppercase">
                    Almacen
                </span>
                <span className="truncate text-sm font-semibold text-sidebar-foreground">
                    Panel de inventario
                </span>
            </div>
        </>
    );
}
