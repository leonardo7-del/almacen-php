<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Sale;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class SaleController extends Controller
{
    /**
     * Display the sales page.
     */
    public function index(): Response
    {
        return Inertia::render('sales/index', [
            'sales' => Sale::query()
                ->with(['product:id,name,sku', 'user:id,name'])
                ->latest('sold_at')
                ->get()
                ->map(fn (Sale $sale) => [
                    'id' => $sale->id,
                    'product' => $sale->product?->name ?? 'Producto eliminado',
                    'product_sku' => $sale->product?->sku ?? '-',
                    'seller' => $sale->user?->name ?? 'Usuario eliminado',
                    'quantity' => $sale->quantity,
                    'unit_price' => (float) $sale->unit_price,
                    'total' => (float) $sale->total,
                    'sold_at' => $sale->sold_at->format('Y-m-d H:i'),
                    'notes' => $sale->notes,
                ]),
            'products' => Product::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'sku', 'stock', 'price'])
                ->map(fn (Product $product) => [
                    'id' => $product->id,
                    'name' => $product->name,
                    'sku' => $product->sku,
                    'stock' => $product->stock,
                    'price' => (float) $product->price,
                ]),
            'users' => User::query()
                ->orderBy('name')
                ->get(['id', 'name'])
                ->map(fn (User $user) => [
                    'id' => $user->id,
                    'name' => $user->name,
                ]),
        ]);
    }

    /**
     * Store a newly created sale.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1'],
            'sold_at' => ['required', 'date'],
            'notes' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($request, $validated): void {
            $product = Product::query()->lockForUpdate()->findOrFail($validated['product_id']);

            if (! $product->is_active) {
                throw ValidationException::withMessages([
                    'product_id' => 'El producto seleccionado no esta activo.',
                ]);
            }

            if ($product->stock < $validated['quantity']) {
                throw ValidationException::withMessages([
                    'quantity' => 'No hay stock suficiente para registrar la venta.',
                ]);
            }

            $total = $product->price * $validated['quantity'];

            Sale::create([
                'user_id' => $request->user()->id,
                'product_id' => $product->id,
                'quantity' => $validated['quantity'],
                'unit_price' => $product->price,
                'total' => $total,
                'sold_at' => $validated['sold_at'],
                'notes' => $validated['notes'] ?? null,
            ]);

            $product->decrement('stock', $validated['quantity']);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Venta registrada correctamente.']);

        return to_route('sales.index');
    }

    /**
     * Remove the specified sale.
     */
    public function destroy(Sale $sale): RedirectResponse
    {
        DB::transaction(function () use ($sale): void {
            $product = Product::query()->lockForUpdate()->find($sale->product_id);

            if ($product) {
                $product->increment('stock', $sale->quantity);
            }

            $sale->delete();
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Venta eliminada correctamente y stock restaurado.']);

        return to_route('sales.index');
    }
}
