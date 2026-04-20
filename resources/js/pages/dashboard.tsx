import { Head, Link } from '@inertiajs/react';
import {
    AlertTriangle,
    CircleDollarSign,
    LayoutList,
    Package,
    ShoppingCart,
    Users,
} from 'lucide-react';
import { dashboard } from '@/routes';

type DashboardProps = {
    stats: {
        users: number;
        categories: number;
        products: number;
        sales: number;
        revenue: number;
    };
    bestSellers: Array<{
        product: string;
        quantity: number;
        amount: number;
    }>;
    latestSales: Array<{
        id: number;
        product: string;
        seller: string;
        date: string;
        total: number;
    }>;
    latestProducts: Array<{
        id: number;
        name: string;
        category: string;
        price: number;
        stock: number;
    }>;
    lowStockProducts: Array<{
        id: number;
        name: string;
        stock: number;
    }>;
};

const currency = new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'USD',
});

export default function Dashboard({
    stats,
    bestSellers,
    latestSales,
    latestProducts,
    lowStockProducts,
}: DashboardProps) {
    const metrics = [
        {
            title: 'Usuarios',
            value: stats.users,
            icon: Users,
            color: 'bg-[var(--color-chart-1)]',
            href: '/users',
        },
        {
            title: 'Categorias',
            value: stats.categories,
            icon: LayoutList,
            color: 'bg-[var(--color-chart-5)]',
            href: '/categories',
        },
        {
            title: 'Productos',
            value: stats.products,
            icon: Package,
            color: 'bg-[var(--color-chart-3)]',
            href: '/products',
        },
        {
            title: 'Ventas',
            value: stats.sales,
            icon: CircleDollarSign,
            color: 'bg-[var(--color-chart-4)]',
            href: '/sales',
        },
    ];

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {metrics.map((metric) => (
                        <Link
                            key={metric.title}
                            href={metric.href}
                            className="grid grid-cols-[88px_1fr] overflow-hidden rounded-sm border border-border bg-card shadow-[0_4px_12px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5 dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]"
                        >
                            <div className={`flex items-center justify-center ${metric.color} text-white`}>
                                <metric.icon className="size-7" />
                            </div>
                            <div className="flex items-center justify-between px-5 py-5">
                                <div>
                                    <p className="text-3xl font-semibold text-foreground">
                                        {metric.value}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {metric.title}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </section>

                <section className="grid gap-5 xl:grid-cols-[1.05fr_1.05fr_0.9fr]">
                    <article className="overflow-hidden rounded-sm border border-border bg-card shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                        <div className="border-b-2 border-primary px-4 py-3">
                            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
                                Productos mas vendidos
                            </h2>
                        </div>
                        <div className="p-2">
                            <table>
                                <thead className="bg-muted/80 text-xs uppercase text-muted-foreground dark:bg-muted">
                                    <tr>
                                        <th>Titulo</th>
                                        <th>Cantidad</th>
                                        <th>Monto</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bestSellers.length > 0 ? (
                                        bestSellers.map((item) => (
                                            <tr key={item.product} className="transition-colors hover:bg-muted/35">
                                                <td>{item.product}</td>
                                                <td>{item.quantity}</td>
                                                <td>{currency.format(item.amount)}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={3} className="text-muted-foreground">
                                                Aun no hay ventas registradas.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </article>

                    <article className="overflow-hidden rounded-sm border border-border bg-card shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                        <div className="border-b-2 border-primary px-4 py-3">
                            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
                                Ultimas ventas
                            </h2>
                        </div>
                        <div className="p-2">
                            <table>
                                <thead className="bg-muted/80 text-xs uppercase text-muted-foreground dark:bg-muted">
                                    <tr>
                                        <th>#</th>
                                        <th>Producto</th>
                                        <th>Fecha</th>
                                        <th>Venta total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {latestSales.length > 0 ? (
                                        latestSales.map((item, index) => (
                                            <tr key={item.id} className="transition-colors hover:bg-muted/35">
                                                <td>{index + 1}</td>
                                                <td>{item.product}</td>
                                                <td>{item.date}</td>
                                                <td>{currency.format(item.total)}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="text-muted-foreground">
                                                No hay ventas recientes.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </article>

                    <article className="overflow-hidden rounded-sm border border-border bg-card shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                        <div className="border-b-2 border-primary px-4 py-3">
                            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
                                Productos recientes
                            </h2>
                        </div>
                        <div className="divide-y divide-border">
                            {latestProducts.length > 0 ? (
                                latestProducts.map((product) => (
                                    <div key={product.id} className="flex items-center gap-3 px-4 py-4">
                                        <div className="flex size-12 items-center justify-center rounded-sm bg-muted text-muted-foreground">
                                            <ShoppingCart className="size-5" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-semibold text-foreground">
                                                {product.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {product.category} · Stock {product.stock}
                                            </p>
                                        </div>
                                        <span className="rounded-sm bg-[var(--color-chart-5)] px-2 py-1 text-xs font-semibold text-white">
                                            {currency.format(product.price)}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <div className="px-4 py-5 text-sm text-muted-foreground">
                                    No hay productos cargados.
                                </div>
                            )}
                        </div>
                    </article>
                </section>

                <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
                    <article className="rounded-sm border border-border bg-card px-4 py-5 shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
                                    Resumen general
                                </h2>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Ingresos acumulados del sistema: {currency.format(stats.revenue)}
                                </p>
                            </div>
                            <Link
                                href="/sales"
                                className="rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                            >
                                Registrar venta
                            </Link>
                        </div>
                    </article>

                    <article className="rounded-sm border border-border bg-card px-4 py-5 shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="size-4 text-[var(--color-chart-5)]" />
                            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
                                Stock bajo
                            </h2>
                        </div>
                        <div className="mt-4 space-y-3">
                            {lowStockProducts.length > 0 ? (
                                lowStockProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="flex items-center justify-between rounded-sm bg-muted/55 px-3 py-3 text-sm"
                                    >
                                        <span className="font-medium text-foreground">
                                            {product.name}
                                        </span>
                                        <span className="text-muted-foreground">
                                            {product.stock} unidades
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Todos los productos tienen stock saludable.
                                </p>
                            )}
                        </div>
                    </article>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
