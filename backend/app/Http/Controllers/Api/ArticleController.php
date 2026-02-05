<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Comment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ArticleController extends Controller
{
    public function index(): JsonResponse
    {
        $articles = Article::orderByDesc('created_at')->get();

        return response()->json($articles->map(fn (Article $a) => [
            'id' => $a->id,
            'title' => $a->title,
            'content' => $a->content,
            'excerpt' => \Str::limit(strip_tags($a->content), 200),
            'created_at' => $a->created_at->toIso8601String(),
        ]));
    }

    public function show(int $id): JsonResponse
    {
        $article = Article::with(['comments' => fn ($q) => $q->orderBy('created_at')])->find($id);

        if (!$article) {
            return response()->json(['message' => 'Article not found'], 404);
        }

        return response()->json([
            'id' => $article->id,
            'title' => $article->title,
            'content' => $article->content,
            'created_at' => $article->created_at->toIso8601String(),
            'comments' => $article->comments->map(fn (Comment $c) => [
                'id' => $c->id,
                'article_id' => $c->article_id,
                'author_name' => $c->author_name,
                'content' => $c->content,
                'created_at' => $c->created_at->toIso8601String(),
            ])->values()->all(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'content' => 'required|string',
            ]);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 422);
        }

        $article = Article::create($validated);

        return response()->json([
            'id' => $article->id,
            'title' => $article->title,
            'content' => $article->content,
            'created_at' => $article->created_at->toIso8601String(),
        ], 201);
    }

    public function storeComment(Request $request, int $id): JsonResponse
    {
        $article = Article::find($id);

        if (!$article) {
            return response()->json(['message' => 'Article not found'], 404);
        }

        try {
            $validated = $request->validate([
                'author_name' => 'required|string|max:255',
                'content' => 'required|string',
            ]);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 422);
        }

        $comment = $article->comments()->create($validated);

        return response()->json([
            'id' => $comment->id,
            'article_id' => $comment->article_id,
            'author_name' => $comment->author_name,
            'content' => $comment->content,
            'created_at' => $comment->created_at->toIso8601String(),
        ], 201);
    }
}
