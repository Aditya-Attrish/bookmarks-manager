<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Tag;
use App\Models\Bookmark;
use App\Models\Category;


class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // \App\Models\User::factory(10)->create();

        // \App\Models\User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        // crate users
        $users = User::factory(5)->create()->each(function ($user) {
            // create categories for each user
            Category::factory(5)->create(['user_id' => $user->id]);
            Tag::factory(10)->create(['user_id' => $user->id]);
            Bookmark::factory(20)->create(['user_id' => $user->id]);
        });
    }
}
