<?php

use Illuminate\Support\Facades\Route;
use App\Livewire\WelcomeComponent;
use App\Livewire\Frontend\shopComponent;
use App\Livewire\Frontend\ShopDetailComponent;

// Route::get('/', function () {
//     return view('welcome');
// });


Route::get('/',WelcomeComponent::class)->name('welcome');
Route::get("/shop",shopComponent::class)->name("shop");
Route::get("/shop-detail",ShopDetailComponent::class)->name('shop-detail');