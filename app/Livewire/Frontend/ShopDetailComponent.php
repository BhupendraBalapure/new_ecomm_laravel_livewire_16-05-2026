<?php

namespace App\Livewire\Frontend;

use Livewire\Component;

class ShopDetailComponent extends Component
{
    public function render()
    {
        return view('livewire.frontend.shop-detail-component')->layout("layouts.app");
    }
}
