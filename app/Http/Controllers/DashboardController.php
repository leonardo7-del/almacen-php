<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use App\Models\Sale;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the inventory dashboard.
     */
    public function index(): Response
    {
        $bestSellers = Sale::query()
            ->select('product_id')
            ->selectRaw('SUM(quantity) as total_quantity')
            ->selectRaw('SUM(total) as total_amount')
            ->with('product:id,name')
            ->groupBy('product_id')
            ->orderByDesc('total_quantity')
            ->limit(5)
            ->get()
            ->map(fn (Sale $sale) => [
                'product' => $sale->product?->name ?? 'Producto eliminado',
                'quantity' => (int) $sale->total_quantity,
                'amount' => (float) $sale->total_amount,
            ]);

        $latestSales = Sale::query()
            ->with(['product:id,name', 'user:id,name'])
            ->latest('sold_at')
            ->limit(5)
            ->get()
            ->map(fn (Sale $sale) => [
                'id' => $sale->id,
                'product' => $sale->product?->name ?? 'Producto eliminado',
                'seller' => $sale->user?->name ?? 'Usuario eliminado',
                'date' => $sale->sold_at->format('Y-m-d H:i'),
                'total' => (float) $sale->total,
            ]);

        $latestProducts = Product::query()
            ->with('category:id,name')
            ->latest()
            ->limit(5)
            ->get()
            ->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'category' => $product->category?->name ?? 'Sin categoria',
                'price' => (float) $product->price,
                'stock' => $product->stock,
            ]);

        $salesSummary = Sale::query()
            ->selectRaw('COUNT(*) as total_sales')
            ->selectRaw('COALESCE(SUM(total), 0) as total_revenue')
            ->first();

        return Inertia::render('dashboard', [
            'stats' => [
                'users' => User::count(),
                'categories' => Category::count(),
                'products' => Product::count(),
                'sales' => (int) ($salesSummary?->total_sales ?? 0),
                'revenue' => (float) ($salesSummary?->total_revenue ?? 0),
            ],
            'bestSellers' => $bestSellers,
            'latestSales' => $latestSales,
            'latestProducts' => $latestProducts,
            'lowStockProducts' => Product::query()
                ->where('stock', '<=', 5)
                ->orderBy('stock')
                ->limit(5)
                ->get(['id', 'name', 'stock'])
                ->map(fn (Product $product) => [
                    'id' => $product->id,
                    'name' => $product->name,
                    'stock' => $product->stock,
                ]),
        ]);
    }
}
