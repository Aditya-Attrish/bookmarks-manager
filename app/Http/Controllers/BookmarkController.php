<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Bookmark;
use App\Traits\ApiResponse;

class BookmarkController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    use ApiResponse;
    public function index(Request $request)
    {
        $bookmarks = Bookmark::where('user_id', $request->user()->id)->with(['category', 'tags'])->paginate(5);

        // Return the bookmarks as a JSON response
        return $this->paginatedResponse($bookmarks, 'Bookmarks retrieved successfully');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'url' => 'required|url|max:255',
            'description' => 'nullable|string',
            'category_id' => 'nullable|exists:categories,id',
            // 'tags' => 'nullable|array',
            // 'tags.*' => 'exists:tags,id',
        ]);

        // Extract favicon from URL
        $favicon = $this->extractFavicon($request->url);

        $bookmark = Bookmark::create([
            'title' => $validated['title'],
            'url' => $validated['url'],
            'description' => $validated['description'],
            'favicon' => $favicon,
            'category_id' => $validated['category_id'],
            'user_id' => $request->user()->id,
            'is_favorite' => $request->boolean('is_favorite', false)
        ]);

        // // Sync tags
        // if ($request->has('tags')) {
        //     $bookmark->tags()->sync($validated['tags']);
        // }

        return $this->successResponse($bookmark, 'Bookmark created successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $bookmark = Bookmark::find($id);

        if (!$bookmark) {
            return $this->errorResponse('Bookmark not found', 404);
        }

        return $this->successResponse($bookmark, 'Bookmark retrieved successfully');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $bookmark = Bookmark::find($id);
        if (!$bookmark) {
            return $this->errorResponse('Bookmark not found', 404);
        }

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'url' => 'sometimes|required|url|max:255',
            'description' => 'nullable|string',
            'category_id' => 'nullable|exists:categories,id',
            // 'tags' => 'nullable|array',
            // 'tags.*' => 'exists:tags,id',
        ]);

        // Update favicon if URL is changed
        if (isset($validated['url']) && $validated['url'] !== $bookmark->url) {
            $favicon = $this->extractFavicon($validated['url']);
            $bookmark->favicon = $favicon;
        }

        $bookmark->update($validated);

        // // Sync tags
        // if ($request->has('tags')) {
        //     $bookmark->tags()->sync($validated['tags']);
        // }

        return $this->successResponse($bookmark, 'Bookmark updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $bookmark = Bookmark::find($id);
        if (!$bookmark) {
            return $this->errorResponse('Bookmark not found', 404);
        }
        $bookmark->delete();
        return $this->successResponse(null, 'Bookmark deleted successfully', 204);
    }

    private function extractFavicon($url)
    {
        try {
            $domain = parse_url($url, PHP_URL_HOST);
            return "https://www.google.com/s2/favicons?domain={$domain}&sz=32";
        } catch (\Exception $e) {
            return null;
        }
    }
}
