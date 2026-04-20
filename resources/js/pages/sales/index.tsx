import { router, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type ProductOption = {
    id: number;
    name: string;
    sku: string;
    stock: number;
    price: number;
};

type SaleItem = {
    id: number;
    product: string;
    product_sku: string;
    seller: string;
    quantity: number;
    unit_price: number;
    total: number;
    sold_at: string;
    notes: string | null;
};

type Props = {
    sales: SaleItem[];
    products: ProductOption[];
};

const currency = new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'USD',
});

export default function SalesIndex({ sales, products }: Props) {
    const today = new Date().toISOString().slice(0, 16);
    const { data, setData, post, processing, errors, reset } = useForm({
        product_id: '',
        quantity: '1',
        sold_at: today,
        notes: '',
    });

    const selectedProduct = products.find((product) => String(product.id) === data.product_id);
    const previewTotal = selectedProduct
        ? selectedProduct.price * Number(data.quantity || 0)
        : 0;

    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        post('/sales', {
            preserveScroll: true,
            onSuccess: () => reset('product_id', 'quantity', 'notes'),
        });
    };

    const remove = (sale: SaleItem) => {
        if (! window.confirm(`¿Eliminar la venta #${sale.id}? Se restaurara el stock.`)) {
            return;
        }

        router.delete(`/sales/${sale.id}`, { preserveScroll: true });
    };

    return (
        <div className="space-y-6 p-4 md:p-6">
            <section className="rounded-sm border border-border bg-card p-5 shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                <div className="mb-5">
                    <h1 className="text-lg font-semibold text-foreground">
                        Registro de ventas
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Cada venta descuenta stock automaticamente del producto.
                    </p>
                </div>

                <form onSubmit={submit} className="grid gap-4 md:grid-cols-4">
                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="product_id">Producto</Label>
                        <select
                            id="product_id"
                            value={data.product_id}
                            onChange={(event) => setData('product_id', event.target.value)}
                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 h-9 rounded-md border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-[3px]"
                        >
                            <option value="">Selecciona un producto</option>
                            {products.map((product) => (
                                <option key={product.id} value={product.id}>
                                    {product.name} · {product.sku} · Stock {product.stock}
                                </option>
                            ))}
                        </select>
                        <InputError message={errors.product_id} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="quantity">Cantidad</Label>
                        <Input
                            id="quantity"
                            type="number"
                            min="1"
                            value={data.quantity}
                            onChange={(event) => setData('quantity', event.target.value)}
                        />
                        <InputError message={errors.quantity} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="sold_at">Fecha y hora</Label>
                        <Input
                            id="sold_at"
                            type="datetime-local"
                            value={data.sold_at}
                            onChange={(event) => setData('sold_at', event.target.value)}
                        />
                        <InputError message={errors.sold_at} />
                    </div>

                    <div className="grid gap-2 md:col-span-3">
                        <Label htmlFor="notes">Notas</Label>
                        <Input
                            id="notes"
                            value={data.notes}
                            onChange={(event) => setData('notes', event.target.value)}
                            placeholder="Observaciones de la venta"
                        />
                        <InputError message={errors.notes} />
                    </div>

                    <div className="flex items-end">
                        <Button type="submit" disabled={processing} className="w-full rounded-sm">
                            Registrar venta
                        </Button>
                    </div>

                    <div className="md:col-span-4 rounded-sm bg-muted/55 px-4 py-3 text-sm text-muted-foreground">
                        {selectedProduct ? (
                            <span>
                                Precio unitario {currency.format(selectedProduct.price)} ·
                                Stock disponible {selectedProduct.stock} · Total estimado{' '}
                                <strong className="text-foreground">
                                    {currency.format(previewTotal)}
                                </strong>
                            </span>
                        ) : (
                            'Selecciona un producto para ver precio, stock y total estimado.'
                        )}
                    </div>
                </form>
            </section>

            <section className="overflow-hidden rounded-sm border border-border bg-card shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                <div className="border-b-2 border-primary px-4 py-3">
                    <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
                        Historial de ventas
                    </h2>
                </div>
                <div className="overflow-x-auto p-2">
                    <table>
                        <thead className="bg-muted/80 text-xs uppercase text-muted-foreground dark:bg-muted">
                            <tr>
                                <th>#</th>
                                <th>Producto</th>
                                <th>SKU</th>
                                <th>Vendedor</th>
                                <th>Cantidad</th>
                                <th>Precio</th>
                                <th>Total</th>
                                <th>Fecha</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sales.map((sale) => (
                                <tr key={sale.id} className="transition-colors hover:bg-muted/35">
                                    <td>{sale.id}</td>
                                    <td>{sale.product}</td>
                                    <td>{sale.product_sku}</td>
                                    <td>{sale.seller}</td>
                                    <td>{sale.quantity}</td>
                                    <td>{currency.format(sale.unit_price)}</td>
                                    <td>{currency.format(sale.total)}</td>
                                    <td>{sale.sold_at}</td>
                                    <td>
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => remove(sale)}
                                            className="rounded-sm"
                                        >
                                            Eliminar
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

SalesIndex.layout = {
    breadcrumbs: [
        {
            title: 'Ventas',
            href: '/sales',
        },
    ],
};
