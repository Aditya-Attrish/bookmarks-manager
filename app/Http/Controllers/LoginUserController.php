<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Traits\ApiResponse;

class LoginUserController extends Controller
{
    use ApiResponse;
    public function login(Request $request) 
    {
        // Validate the request data
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        $user = User::where('email', $credentials['email'])->first();
        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            // api response with error message
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        // login the user using api
        // Auth::login($user);

        // Generate and return the access token
        $token = $user->createToken('authToken')->plainTextToken;

        // api response with success message and access token
        return $this->successResponse(['access_token' => $token], 'User login successful', 200);
    }

    public function logout(Request $request)
    {
        // delete the user's access token and logout the user from the api
        $request->user()->tokens()->delete();

        // api response with success message
        return $this->successResponse([], 'User logged out successfully', 200);
    }
}
