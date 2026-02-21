<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6|confirmed',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        $userData = $user->toArray();
        $userData['profile_photo_url'] = $user->photo ? asset($user->photo) : null;
        $userData['photo_url'] = $user->photo ? asset($user->photo) : null;

        return response()->json([
            'user' => $userData,
            'token' => $token,
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        $userData = $user->toArray();
        $userData['profile_photo_url'] = $user->photo ? asset($user->photo) : null;
        $userData['photo_url'] = $user->photo ? asset($user->photo) : null;

        return response()->json([
            'user' => $userData,
            'token' => $token,
        ]);
    }

    public function me(Request $request)
    {
        $user = $request->user();
        $userData = $user->toArray();
        $userData['profile_photo_url'] = $user->photo ? asset($user->photo) : null;
        $userData['photo_url'] = $user->photo ? asset($user->photo) : null;
        return response()->json($userData);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out'
        ]);
    }
public function getFeaturedUsers()
{
    // Fetch 10 users with their skills
    // We eager load 'skills' to keep the masterpiece performant
    $users = User::with('skills')->latest()->take(10)->get();

    $formattedUsers = $users->map(function ($user) {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'rating_avg' => $user->rating_avg ?? 0,
            'rating_count' => $user->rating_count ?? 0,
            // Asset() ensures the React frontend gets a full http://... link
            'profile_photo_url' => $user->photo ? asset('storage/' . $user->photo) : null,
            'skills' => $user->skills,
        ];
    });

    return response()->json($formattedUsers);
}
}
