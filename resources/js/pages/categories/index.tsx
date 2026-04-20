import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type CategoryItem = {
    id: number;
    name: string;
    description: string | null;
    is_active: boolean;
    products_count: number;
    created_at: string | null;
};

type Props = {
    categories: CategoryItem[];
};

const initialData = {
    name: '',
    description: '',
    is_active: true,
};

export default function CategoriesIndex({ categories }: Props) {
    const [editing, setEditing] = useState<CategoryItem | null>(null);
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
            put(`/categories/${editing.id}`, options);
            return;
        }

        post('/categories', options);
    };

    const startEdit = (category: CategoryItem) => {
        setEditing(category);
        setData({
            name: category.name,
            description: category.description ?? '',
            is_active: category.is_active,
        });
    };

    const cancelEdit = () => {
        setEditing(null);
        reset();
    };

    const remove = (category: CategoryItem) => {
        if (! window.confirm(`¿Eliminar la categoria ${category.name}?`)) {
            return;
        }

        router.delete(`/categories/${category.id}`, { preserveScroll: true });
    };

    return (
        <div className="space-y-6 p-4 md:p-6">
            <section className="rounded-sm border border-border bg-card p-5 shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                <div className="mb-5">
                    <h1 className="text-lg font-semibold text-foreground">
                        Gestion de categorias
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Organiza tus productos por familias o tipos.
                    </p>
                </div>

                <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Nombre</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(event) => setData('name', event.target.value)}
                            placeholder="Nombre de la categoria"
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="description">Descripcion</Label>
                        <Input
                            id="description"
                            value={data.description}
                            onChange={(event) => setData('description', event.target.value)}
                            placeholder="Breve descripcion"
                        />
                        <InputError message={errors.description} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="is_active">Estado</Label>
                        <select
                            id="is_active"
                            value={data.is_active ? '1' : '0'}
                            onChange={(event) => setData('is_active', event.target.value === '1')}
                            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 h-9 rounded-md border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-[3px]"
                        >
                            <option value="1">Activa</option>
                            <option value="0">Inactiva</option>
                        </select>
                        <InputError message={errors.is_active} />
                    </div>

                    <div className="md:col-span-3 flex flex-wrap gap-3">
                        <Button type="submit" disabled={processing} className="rounded-sm">
                            {editing ? 'Actualizar categoria' : 'Crear categoria'}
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
                        Categorias del almacen
                    </h2>
                </div>
                <div className="overflow-x-auto p-2">
                    <table>
                        <thead className="bg-muted/80 text-xs uppercase text-muted-foreground dark:bg-muted">
                            <tr>
                                <th>Nombre</th>
                                <th>Descripcion</th>
                                <th>Productos</th>
                                <th>Estado</th>
                                <th>Creado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((category) => (
                                <tr key={category.id} className="transition-colors hover:bg-muted/35">
                                    <td>{category.name}</td>
                                    <td>{category.description || '-'}</td>
                                    <td>{category.products_count}</td>
                                    <td>{category.is_active ? 'Activa' : 'Inactiva'}</td>
                                    <td>{category.created_at ?? '-'}</td>
                                    <td>
                                        <div className="flex gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => startEdit(category)}
                                                className="rounded-sm"
                                            >
                                                Editar
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => remove(category)}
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

CategoriesIndex.layout = {
    breadcrumbs: [
        {
            title: 'Categorias',
            href: '/categories',
        },
    ],
};
