<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bookmark_tag extends Model
{
    use HasFactory;
    protected $fillable = ['bookmark_id', 'tag_id'];

    public function bookmark()
    {
        return $this->belongsTo(Bookmark::class, 'bookmark_id');
    }
    public function tag()
    {
        return $this->belongsTo(Tag::class, 'tag_id');
    }
}
