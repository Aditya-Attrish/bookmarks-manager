<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Traits\ApiResponse;

class HealthController extends Controller
{
    use ApiResponse;
    public function index() {
        return $this->successResponse(null, 'API is working');
    }

    
}
