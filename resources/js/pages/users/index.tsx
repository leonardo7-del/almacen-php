import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type UserItem = {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string | null;
};

type Props = {
    users: UserItem[];
};

const initialData = {
    name: '',
    email: '',
    password: '',
};

export default function UsersIndex({ users }: Props) {
    const [editing, setEditing] = useState<UserItem | null>(null);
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
            put(`/users/${editing.id}`, options);
            return;
        }

        post('/users', options);
    };

    const startEdit = (user: UserItem) => {
        setEditing(user);
        setData({
            name: user.name,
            email: user.email,
            password: '',
        });
    };

    const cancelEdit = () => {
        setEditing(null);
        reset();
    };

    const remove = (user: UserItem) => {
        if (! window.confirm(`¿Eliminar al usuario ${user.name}?`)) {
            return;
        }

        router.delete(`/users/${user.id}`, { preserveScroll: true });
    };

    return (
        <div className="space-y-6 p-4 md:p-6">
            <section className="rounded-sm border border-border bg-card p-5 shadow-[0_4px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h1 className="text-lg font-semibold text-foreground">
                            Gestion de usuarios
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Crea, edita y elimina los accesos del sistema.
                        </p>
                    </div>
                </div>

                <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Nombre</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(event) => setData('name', event.target.value)}
                            placeholder="Nombre completo"
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email">Correo</Label>
                        <Input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(event) => setData('email', event.target.value)}
                            placeholder="correo@empresa.com"
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password">
                            {editing ? 'Nueva contraseña opcional' : 'Contraseña'}
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={(event) => setData('password', event.target.value)}
                            placeholder={editing ? 'Solo si quieres cambiarla' : 'Minimo 8 caracteres'}
                        />
                        <InputError message={errors.password} />
                    </div>

                    <div className="md:col-span-3 flex flex-wrap gap-3">
                        <Button type="submit" disabled={processing} className="rounded-sm">
                            {editing ? 'Actualizar usuario' : 'Crear usuario'}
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
                        Usuarios registrados
                    </h2>
                </div>
                <div className="overflow-x-auto p-2">
                    <table>
                        <thead className="bg-muted/80 text-xs uppercase text-muted-foreground dark:bg-muted">
                            <tr>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>Verificado</th>
                                <th>Creado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="transition-colors hover:bg-muted/35">
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.email_verified_at ? 'Si' : 'No'}</td>
                                    <td>{user.created_at ?? '-'}</td>
                                    <td>
                                        <div className="flex gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => startEdit(user)}
                                                className="rounded-sm"
                                            >
                                                Editar
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => remove(user)}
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

UsersIndex.layout = {
    breadcrumbs: [
        {
            title: 'Usuarios',
            href: '/users',
        },
    ],
};
