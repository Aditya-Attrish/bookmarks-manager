<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Tag;
use App\Traits\ApiResponse;

class TagController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    use ApiResponse;
    public function index(Request $request)
    {
        $tags = Tag::where('user_id', $request->user()->id)->orderBy("created_at","desc")->paginate(10);
        return $this->successResponse($tags, 'Tags retrieved successfully');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $tag = Tag::create([
            'name' => $request->name,
            'user_id' => $request->user()->id,
        ]);

        return $this->successResponse($tag, 'Tag created successfully', 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $tag = Tag::find($id);
        if (!$tag) {
            return $this->errorResponse('Tag not found', 404);
        }

        return $this->successResponse($tag,'Tag Retrive success');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $tag = Tag::find($id);
        if (!$tag) {
            return $this->errorResponse('Tag not found', 404);
        }

        $request->validate([
            'name' => 'sometimes|required|string|max:255',
        ]);

        if ($request->has('name')) {
            $tag->name = $request->name;
        }
        $tag->save();

        return $this->successResponse($tag, 'Tag updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $tag = Tag::find($id);
        if (!$tag) {
            return $this->errorResponse('Tag not found', 404);
        }

        $tag->delete();
        return $this->successResponse(null, 'Tag deleted successfully');
    }
}
