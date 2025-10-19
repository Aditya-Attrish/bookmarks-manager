<?php

namespace Database\Factories;

use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class TagFactory extends Factory
{
    protected $model = Tag::class;

    public function definition()
    {
        $tags = [
            'laravel', 'react', 'vue', 'javascript', 'php', 'python', 'css', 
            'html', 'nodejs', 'docker', 'git', 'api', 'database', 'mysql',
            'mongodb', 'tailwind', 'bootstrap', 'testing', 'deployment',
            'performance', 'security', 'authentication', 'middleware',
            'components', 'hooks', 'state-management', 'responsive-design',
            'webpack', 'vite', 'typescript', 'graphql', 'rest-api'
        ];

        $colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', 
                  '#00f2fe', '#43e97b', '#38f9d7', '#fa709a', '#fee140',
                  '#a8edea', '#fed6e3', '#c2e9fb', '#f6d5f7'];

        return [
            'user_id' => User::factory(),
            'name' => $this->faker->unique()->randomElement($tags),
            'color' => $this->faker->randomElement($colors),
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

    public function popular(): Factory
    {
        return $this->state(function (array $attributes) {
            $popularTags = ['laravel', 'react', 'javascript', 'php', 'vue', 'css', 'html'];
            return [
                'name' => $this->faker->unique()->randomElement($popularTags),
            ];
        });
    }
}