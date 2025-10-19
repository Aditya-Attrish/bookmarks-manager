<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class CategoryFactory extends Factory
{
    protected $model = Category::class;

    public function definition()
    {
        $categories = [
            'Programming', 'Web Development', 'Design', 'Productivity', 
            'Learning', 'Tools', 'Resources', 'Inspiration', 'Tutorials',
            'Documentation', 'APIs', 'Frameworks', 'Libraries', 'Database',
            'DevOps', 'Mobile', 'Security', 'Performance', 'Testing'
        ];

        $colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', 
                  '#00f2fe', '#43e97b', '#38f9d7', '#fa709a', '#fee140'];

        $icons = ['code', 'globe', 'palette', 'zap', 'book', 'tool', 
                 'archive', 'heart', 'film', 'file-text', 'database', 
                 'server', 'smartphone', 'shield', 'bar-chart', 'check-circle'];

        return [
            'user_id' => User::factory(),
            'name' => $this->faker->unique()->randomElement($categories),
            'color' => $this->faker->randomElement($colors),
            'icon' => $this->faker->randomElement($icons),
            'created_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
            'updated_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }

    public function forUser(User $user): Factory
    {
        return $this->state(function (array $attributes) use ($user) {
            return [
                'user_id' => $user->id,
            ];
        });
    }

    public function withColor(string $color): Factory
    {
        return $this->state(function (array $attributes) use ($color) {
            return [
                'color' => $color,
            ];
        });
    }

    public function withIcon(string $icon): Factory
    {
        return $this->state(function (array $attributes) use ($icon) {
            return [
                'icon' => $icon,
            ];
        });
    }
}