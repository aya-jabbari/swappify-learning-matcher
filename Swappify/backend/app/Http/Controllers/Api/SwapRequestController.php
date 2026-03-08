<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SwapRequest;
use Illuminate\Http\Request;

class SwapRequestController extends Controller
{
    public function send(Request $request)
    {
        $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'teach_skill' => 'required|string',
            'learn_skill' => 'required|string',
        ]);

        $swap = SwapRequest::create([
            'sender_id' => $request->user()->id,
            'receiver_id' => $request->receiver_id,
            'teach_skill' => $request->teach_skill,
            'learn_skill' => $request->learn_skill,
        ]);

        return response()->json($swap, 201);
    }

    public function incoming(Request $request){
    return response()->json(
        $request->user()->receivedRequests()
            ->whereIn('status', ['pending', 'accepted'])  
            ->with('sender')
            ->get()
    );
   }

    public function sent(Request $request)
{
    return response()->json(
        $request->user()->sentRequests()
            ->whereIn('status', ['pending', 'accepted']) 
            ->with('receiver')
            ->get()
    );
}


    public function accept(Request $request, $id)
    {
        $swap = SwapRequest::where('id', $id)
            ->where('receiver_id', $request->user()->id)
            ->firstOrFail();

        $swap->update(['status' => 'accepted']);

        return response()->json(
    $swap->load('sender', 'receiver')
);

    }

    public function reject(Request $request, $id)
    {
        $swap = SwapRequest::where('id', $id)
            ->where('receiver_id', $request->user()->id)
            ->firstOrFail();

        $swap->update(['status' => 'rejected']);

        return response()->json($swap);
    }

    public function delete(Request $request, $id)
    {
        $swap = SwapRequest::where('id', $id)
            ->where('sender_id', $request->user()->id)
            ->firstOrFail();

        if ($swap->status !== 'pending') {
            return response()->json(['message' => 'You can only delete pending swap requests'], 400);
        }

        $swap->delete();

        return response()->json(['message' => 'Swap request deleted successfully']);
    }
}

