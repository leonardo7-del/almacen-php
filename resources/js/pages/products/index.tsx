import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type CategoryOption = {
    id: number;
    name: string;
};

type ProductItem = {
    id: number;
    category_id: number;
    category: string;
    name: string;
    sku: string;
    stock: number;
    price: number;
    description: string | null;
    is_active: boolean;
    created_at: string | null;
};

type Props = {
    products: ProductItem[];
    categories: CategoryOption[];
};

const initialData = {
    category_id: '',
    name: '',
    sku: '',
    stock: '0',
    price: '0.00',
    description: '',
    is_active: true,
};

const currency = new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'USD',
});

export default function ProductsIndex({ products, categories }: Props) {
    const [editing, setEditing] = useState<ProductItem | null>(null);
    const { data, setData, post, put, processing, errors, reset } = useForm(initialData);

    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setEditing(null);
            },
        };

        if (editing) {
            put(`/products/${editing.id}`, options);
            return;
        }

        post('/products', options);
    };

    const startEdit = (product: ProductItem) => {
        setEditing(product);
        setData({
            category_id: String(product.category_id),
            name: product.name,
            sku: product.sku,
            stock: String(product.stock),
            price: String(product.price),
            description: product.description ?? '',
            is_active: product.is_active,
        });
    };

    const cancelEdit = () => {
        setEditing(null);
        reset();
    };

    const remove = (product: ProductItem) => {
        if (! window.confirm(`¿Eliminar el producto ${product.name}?`)) {
            return;
        }

        router.delete(`/products/${product.id}`, { preserveScroll: true });
    };

    return (
        <div className="space-y-6 p-4 md:p-6">
            <section className="rounded-sm border border-border bg-card p-5 shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                <div className="mb-5">
                    <h1 className="text-lg font-semibold text-foreground">
                        Gestion de productos
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Mantiene inventario, precio, stock y categoria de cada producto.
                    </p>
                </div>

                <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
                    <div className="grid gap-2">
                        <Label htmlFor="category_id">Categoria</Label>
                        <select
                            id="category_id"
                            value={data.category_id}
                            onChange={(event) => setData('category_id', event.target.value)}
                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 h-9 rounded-md border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-[3px]"
                        >
                            <option value="">Selecciona una categoria</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <InputError message={errors.category_id} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="name">Nombre</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(event) => setData('name', event.target.value)}
                            placeholder="Nombre del producto"
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="sku">SKU</Label>
                        <Input
                            id="sku"
                            value={data.sku}
                            onChange={(event) => setData('sku', event.target.value)}
                            placeholder="Codigo unico"
                        />
                        <InputError message={errors.sku} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="stock">Stock</Label>
                        <Input
                            id="stock"
                            type="number"
                            min="0"
                            value={data.stock}
                            onChange={(event) => setData('stock', event.target.value)}
                        />
                        <InputError message={errors.stock} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="price">Precio</Label>
                        <Input
                            id="price"
                            type="number"
                            min="0"
                            step="0.01"
                            value={data.price}
                            onChange={(event) => setData('price', event.target.value)}
                        />
                        <InputError message={errors.price} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="is_active">Estado</Label>
                        <select
                            id="is_active"
                            value={data.is_active ? '1' : '0'}
                            onChange={(event) => setData('is_active', event.target.value === '1')}
                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 h-9 rounded-md border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-[3px]"
                        >
                            <option value="1">Activo</option>
                            <option value="0">Inactivo</option>
                        </select>
                        <InputError message={errors.is_active} />
                    </div>

                    <div className="grid gap-2 md:col-span-3">
                        <Label htmlFor="description">Descripcion</Label>
                        <textarea
                            id="description"
                            value={data.description}
                            onChange={(event) => setData('description', event.target.value)}
                            rows={3}
                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 rounded-md border bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-[3px]"
                            placeholder="Detalle opcional del producto"
                        />
                        <InputError message={errors.description} />
                    </div>

                    <div className="md:col-span-3 flex flex-wrap gap-3">
                        <Button type="submit" disabled={processing} className="rounded-sm">
                            {editing ? 'Actualizar producto' : 'Crear producto'}
                        </Button>
                        {editing && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={cancelEdit}
                                className="rounded-sm"
                            >
                                Cancelar
                            </Button>
                        )}
                    </div>
                </form>
            </section>

            <section className="overflow-hidden rounded-sm border border-border bg-card shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                <div className="border-b-2 border-primary px-4 py-3">
                    <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
                        Inventario actual
                    </h2>
                </div>
                <div className="overflow-x-auto p-2">
                    <table>
                        <thead className="bg-muted/80 text-xs uppercase text-muted-foreground dark:bg-muted">
                            <tr>
                                <th>Producto</th>
                                <th>Categoria</th>
                                <th>SKU</th>
                                <th>Stock</th>
                                <th>Precio</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id} className="transition-colors hover:bg-muted/35">
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>{product.sku}</td>
                                    <td>{product.stock}</td>
                                    <td>{currency.format(product.price)}</td>
                                    <td>{product.is_active ? 'Activo' : 'Inactivo'}</td>
                                    <td>
                                        <div className="flex gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => startEdit(product)}
                                                className="rounded-sm"
                                            >
                                                Editar
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => remove(product)}
                                                className="rounded-sm"
                                            >
                                                Eliminar
                                            </Button>
                                        </div>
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

ProductsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Productos',
            href: '/products',
        },
    ],
};
