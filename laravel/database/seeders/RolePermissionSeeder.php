<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // ============================================================
        // Create Permissions
        // ============================================================
        $permissions = [
            [
                'name' => 'View Product',
                'slug' => 'view_product',
                'description' => 'Can view product list and details',
            ],
            [
                'name' => 'Create Product',
                'slug' => 'create_product',
                'description' => 'Can create new products',
            ],
            [
                'name' => 'Update Product',
                'slug' => 'update_product',
                'description' => 'Can edit existing products',
            ],
            [
                'name' => 'Delete Product',
                'slug' => 'delete_product',
                'description' => 'Can delete products',
            ],
        ];

        foreach ($permissions as $permission) {
            Permission::create($permission);
        }

        // ============================================================
        // Create Roles
        // ============================================================
        $adminRole = Role::create([
            'name' => 'Administrator',
            'slug' => 'admin',
            'description' => 'Full access to all features',
        ]);

        $staffRole = Role::create([
            'name' => 'Staff Member',
            'slug' => 'staff',
            'description' => 'Can view and create products',
        ]);

        $userRole = Role::create([
            'name' => 'User',
            'slug' => 'user',
            'description' => 'View-only access',
        ]);

        // ============================================================
        // Assign Permissions to Roles
        // ============================================================
        // Admin gets all permissions
        $allPermissions = Permission::all();
        $adminRole->permissions()->attach($allPermissions->pluck('id'));

        // Staff gets view and create permissions
        $staffPermissions = Permission::whereIn('slug', ['view_product', 'create_product'])->get();
        $staffRole->permissions()->attach($staffPermissions->pluck('id'));

        // User gets view permission only
        $userPermissions = Permission::where('slug', 'view_product')->get();
        $userRole->permissions()->attach($userPermissions->pluck('id'));

        // ============================================================
        // Create Demo Users
        // ============================================================
        // Admin User
        $adminUser = User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => Hash::make('password123'),
            'phone' => '081234567890',
            'is_active' => true,
            'email_verified_at' => now(),
        ]);
        $adminUser->roles()->attach($adminRole->id);

        // Staff User
        $staffUser = User::create([
            'name' => 'Staff User',
            'email' => 'staff@example.com',
            'password' => Hash::make('password123'),
            'phone' => '081234567891',
            'is_active' => true,
            'email_verified_at' => now(),
        ]);
        $staffUser->roles()->attach($staffRole->id);

        // Regular User
        $regularUser = User::create([
            'name' => 'Regular User',
            'email' => 'user@example.com',
            'password' => Hash::make('password123'),
            'phone' => '081234567892',
            'is_active' => true,
            'email_verified_at' => now(),
        ]);
        $regularUser->roles()->attach($userRole->id);

        // ============================================================
        // Create Sample Products
        // ============================================================
        $products = [
            [
                'name' => 'Wireless Mouse',
                'description' => 'Ergonomic wireless mouse with silent click',
                'price' => 150000,
                'stock' => 50,
            ],
            [
                'name' => 'Mechanical Keyboard',
                'description' => 'RGB mechanical keyboard with blue switches',
                'price' => 450000,
                'stock' => 30,
            ],
            [
                'name' => 'USB-C Hub',
                'description' => '7-in-1 USB-C hub with HDMI and card reader',
                'price' => 250000,
                'stock' => 25,
            ],
            [
                'name' => 'Laptop Stand',
                'description' => 'Adjustable aluminum laptop stand',
                'price' => 180000,
                'stock' => 40,
            ],
            [
                'name' => 'Webcam HD',
                'description' => '1080p HD webcam with auto light correction',
                'price' => 350000,
                'stock' => 15,
            ],
            [
                'name' => 'Monitor 24 Inch',
                'description' => 'IPS panel monitor with 75Hz refresh rate',
                'price' => 1500000,
                'stock' => 10,
            ],
            [
                'name' => 'Desk Lamp LED',
                'description' => 'LED desk lamp with touch control and 5 brightness levels',
                'price' => 120000,
                'stock' => 60,
            ],
            [
                'name' => 'Cable Organizer',
                'description' => 'Neoprene cable management sleeve',
                'price' => 35000,
                'stock' => 100,
            ],
        ];

        foreach ($products as $product) {
            \App\Models\Product::create($product);
        }
    }
}
