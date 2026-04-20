<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\Sale;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $user = User::query()->firstOrCreate([
            'email' => 'test@example.com',
        ], [
            'name' => 'Test User',
            'password' => 'password',
        ]);

        $repuestos = Category::query()->firstOrCreate(
            ['name' => 'Repuestos'],
            ['description' => 'Categoria principal de repuestos', 'is_active' => true]
        );

        $lubricantes = Category::query()->firstOrCreate(
            ['name' => 'Lubricantes'],
            ['description' => 'Aceites y lubricantes', 'is_active' => true]
        );

        $products = [
            [
                'category_id' => $repuestos->id,
                'name' => 'Espada MS250',
                'sku' => 'REP-001',
                'stock' => 12,
                'price' => 100,
                'description' => 'Espada para motosierra',
                'is_active' => true,
            ],
            [
                'category_id' => $repuestos->id,
                'name' => 'Carburador',
                'sku' => 'REP-002',
                'stock' => 8,
                'price' => 80,
                'description' => 'Carburador universal',
                'is_active' => true,
            ],
            [
                'category_id' => $lubricantes->id,
                'name' => 'Aceite 2T',
                'sku' => 'LUB-001',
                'stock' => 20,
                'price' => 25,
                'description' => 'Aceite para motor 2 tiempos',
                'is_active' => true,
            ],
        ];

        foreach ($products as $data) {
            Product::query()->updateOrCreate(['sku' => $data['sku']], $data);
        }

        if (! Sale::query()->exists()) {
            $saleProduct = Product::query()->where('sku', 'REP-001')->first();

            if ($saleProduct) {
                Sale::query()->create([
                    'user_id' => $user->id,
                    'product_id' => $saleProduct->id,
                    'quantity' => 2,
                    'unit_price' => $saleProduct->price,
                    'total' => $saleProduct->price * 2,
                    'sold_at' => Carbon::now()->subDay(),
                    'notes' => 'Venta inicial de ejemplo',
                ]);
            }
        }
    }
}
