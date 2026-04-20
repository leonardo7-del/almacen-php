import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card/96 px-4 shadow-[0_1px_0_rgba(18,38,63,0.04)] backdrop-blur-sm transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-6 dark:shadow-[0_1px_0_rgba(255,255,255,0.03)]">
            <div className="flex items-center gap-3">
                <SidebarTrigger className="-ml-1 rounded-sm border border-border bg-muted/60 hover:bg-accent" />
                <div className="hidden md:block">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                        Almacen PHP
                    </p>
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
            </div>
            <div className="text-right">
                <p className="text-xs text-muted-foreground">
                    Panel administrativo
                </p>
                <p className="text-sm font-semibold text-foreground">
                    Inventario y accesos
                </p>
            </div>
        </header>
    );
}
