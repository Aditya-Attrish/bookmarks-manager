<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;
use App\Traits\ApiResponse;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    use ApiResponse;
    public function index(Request $request)
    {
        // fetch all categories with count of bookmarks
        $categories = Category::where('user_id', $request->user()->id)
        ->withCount('bookmarks')->get();
        return $this->successResponse($categories, 'categories retrieved successfully');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:100',
        ]);
        $category = new Category();
        $category->name = $request->name;
        $category->color = $request->color ?? '#ff5722'; // Default color if none provided
        $category->user_id = $request->user()->id;
        $category->save();

        return $this->successResponse($category, 'Category created successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $category = Category::find($id);
        if (!$category) {
            return $this->errorResponse('Category not found', 404); // Return 404 Not Found
        }

        return $this->successResponse($category, 'Category retrieved successfully');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $category = Category::find($id);
        if (!$category) {
            return $this->errorResponse('Category not found', 404); // Return 404 Not Found
        }

        $request->validate([
            'name' => 'required|string|max:100',
        ]);

        $category->name = $request->name;
        $category->color = $request->color?? '#ff5722'; // Default color if none provided
        $category->save();

        return $this->successResponse($category, 'Category updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $category = Category::find($id);
        if (!$category) {
            return $this->errorResponse('Category not found', 404); // Return 404 Not Found
        }

        $category->delete();

        return $this->successResponse([], 'Category deleted successfully');
    }
}
