<?php

namespace Database\Factories;

use App\Models\Bookmark;
use App\Models\User;
use App\Models\Category;
use App\Models\Tag;
use Illuminate\Database\Eloquent\Factories\Factory;

class BookmarkFactory extends Factory
{
    protected $model = Bookmark::class;

    public function definition()
    {
        // Popular websites for realistic bookmark data
        $websites = [
            'https://github.com',
            'https://stackoverflow.com',
            'https://laravel.com',
            'https://reactjs.org',
            'https://vuejs.org',
            'https://tailwindcss.com',
            'https://developer.mozilla.org',
            'https://css-tricks.com',
            'https://dev.to',
            'https://medium.com',
            'https://freecodecamp.org',
            'https://codepen.io',
            'https://npmjs.com',
            'https://webpack.js.org',
            'https://jestjs.io',
            'https://php.net',
            'https://python.org',
            'https://nodejs.org',
            'https://mongodb.com',
            'https://mysql.com'
        ];

        $url = $this->faker->randomElement($websites);
        $domain = parse_url($url, PHP_URL_HOST);

        return [
            'user_id' => User::factory(),
            'title' => $this->generateRealisticTitle($url),
            'url' => $url,
            'description' => $this->faker->boolean(70) ? $this->generateDescription($url) : null,
            'favicon' => "https://www.google.com/s2/favicons?domain={$domain}&sz=32",
            'category_id' => $this->faker->boolean(60) ? Category::factory() : null,
            'is_favorite' => $this->faker->boolean(20),
            'created_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
            'updated_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }

    public function configure()
    {
        return $this->afterCreating(function (Bookmark $bookmark) {
            // Attach random tags to bookmarks
            if ($this->faker->boolean(70)) {
                $tags = Tag::inRandomOrder()
                    ->where('user_id', $bookmark->user_id)
                    ->limit($this->faker->numberBetween(1, 5))
                    ->get();
                
                $bookmark->tags()->attach($tags);
            }
        });
    }

    /**
     * Generate realistic titles based on URLs
     */
    private function generateRealisticTitle(string $url): string
    {
        $titles = [
            'https://github.com' => [
                'GitHub: Where the world builds software',
                'Awesome GitHub Repository',
                'Useful GitHub Tools and Resources'
            ],
            'https://stackoverflow.com' => [
                'Stack Overflow - Developer Questions',
                'Programming Solutions on Stack Overflow',
                'Helpful Stack Overflow Thread'
            ],
            'https://laravel.com' => [
                'Laravel - The PHP Framework',
                'Laravel Documentation and Guides',
                'Laravel Best Practices'
            ],
            'https://reactjs.org' => [
                'React - A JavaScript Library',
                'React Documentation and Tutorials',
                'React Hooks and Components Guide'
            ],
            'https://tailwindcss.com' => [
                'Tailwind CSS - Utility First CSS',
                'Tailwind CSS Documentation',
                'Beautiful UI with Tailwind CSS'
            ],
            'https://developer.mozilla.org' => [
                'MDN Web Docs - Web Technologies',
                'JavaScript Reference - MDN',
                'CSS Guide - Mozilla Developer Network'
            ],
        ];

        $domain = parse_url($url, PHP_URL_HOST);
        
        if (isset($titles[$url])) {
            return $this->faker->randomElement($titles[$url]);
        }

        // Fallback titles based on domain
        $fallbackTitles = [
            'Documentation and Guides',
            'Useful Tools and Resources',
            'Learning Materials',
            'Reference Documentation',
            'Tutorials and Examples',
            'Best Practices Guide',
            'API Reference',
            'Getting Started Guide'
        ];

        return "{$domain} - " . $this->faker->randomElement($fallbackTitles);
    }

    /**
     * Generate realistic descriptions
     */
    private function generateDescription(string $url): string
    {
        $descriptions = [
            'https://github.com' => [
                'GitHub is where over 100 million developers shape the future of software together.',
                'Platform for version control and collaboration with powerful collaboration, code review, and code management.',
                'The world\'s leading software development platform with the largest open source community.'
            ],
            'https://stackoverflow.com' => [
                'Stack Overflow is the largest, most trusted online community for developers to learn, share their programming knowledge.',
                'Public platform building the definitive collection of coding questions & answers for professional and enthusiast programmers.',
                'Community-driven question and answer site for professional and enthusiast programmers.'
            ],
            'https://laravel.com' => [
                'Laravel is a web application framework with expressive, elegant syntax making development a creative experience.',
                'PHP web application framework with robust set of tools and application architecture for building modern web applications.',
                'Framework for web artisans with expressive syntax and powerful features for rapid application development.'
            ],
            'https://reactjs.org' => [
                'React is a JavaScript library for building user interfaces with component-based architecture and virtual DOM.',
                'Declarative, efficient, and flexible JavaScript library for building reusable UI components and complex applications.',
                'Popular frontend library maintained by Facebook for building interactive user interfaces with components.'
            ],
        ];

        if (isset($descriptions[$url])) {
            return $this->faker->randomElement($descriptions[$url]);
        }

        // Fallback descriptions
        $fallbacks = [
            'A comprehensive resource for developers with tutorials, documentation, and community support.',
            'Essential tool for modern web development with extensive documentation and active community.',
            'Platform offering valuable resources, tools, and community for software development.',
            'Collection of best practices, tutorials, and reference materials for developers.',
            'Resource hub with documentation, examples, and guides for various technologies.',
            'Developer community sharing knowledge, code snippets, and solutions to common problems.',
        ];

        return $this->faker->randomElement($fallbacks);
    }

    /**
     * State for favorite bookmarks
     */
    public function favorite(): Factory
    {
        return $this->state(function (array $attributes) {
            return [
                'is_favorite' => true,
            ];
        });
    }

    /**
     * State for bookmarks with specific user
     */
    public function forUser(User $user): Factory
    {
        return $this->state(function (array $attributes) use ($user) {
            return [
                'user_id' => $user->id,
            ];
        });
    }

    /**
     * State for bookmarks with specific category
     */
    public function withCategory(Category $category): Factory
    {
        return $this->state(function (array $attributes) use ($category) {
            return [
                'category_id' => $category->id,
            ];
        });
    }

    /**
     * State for bookmarks with specific tags
     */
    public function withTags(array $tags): Factory
    {
        return $this->afterCreating(function (Bookmark $bookmark) use ($tags) {
            $bookmark->tags()->attach($tags);
        });
    }

    /**
     * State for recent bookmarks (last 7 days)
     */
    public function recent(): Factory
    {
        return $this->state(function (array $attributes) {
            return [
                'created_at' => $this->faker->dateTimeBetween('-7 days', 'now'),
                'updated_at' => $this->faker->dateTimeBetween('-7 days', 'now'),
            ];
        });
    }

    /**
     * State for old bookmarks (more than 6 months)
     */
    public function old(): Factory
    {
        return $this->state(function (array $attributes) {
            return [
                'created_at' => $this->faker->dateTimeBetween('-2 years', '-6 months'),
                'updated_at' => $this->faker->dateTimeBetween('-2 years', '-6 months'),
            ];
        });
    }
}