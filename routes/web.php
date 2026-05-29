<?php

use Illuminate\Support\Facades\Route;
use App\Livewire\WelcomeComponent;
use App\Livewire\Frontend\shopComponent;
use App\Livewire\Frontend\ShopDetailComponent;
use App\Livewire\Auth\Login;
use App\Livewire\Auth\Register;

// Route::get('/', function () {
//     return view('welcome');
// });

Route::get('login',Login::class)->name('login');
Route::get('register',Register::class)->name('register');


Route::get('/',WelcomeComponent::class)->name('welcome');
Route::get("/shop",shopComponent::class)->name("shop");
Route::get("/shop-detail",ShopDetailComponent::class)->name('shop-detail');