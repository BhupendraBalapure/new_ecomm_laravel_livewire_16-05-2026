<?php

namespace App\Livewire\Frontend;

use Livewire\Component;

class ShopComponent extends Component
{
    public function render()
    {
        return view('livewire.frontend.shop-component')->layout("layouts.app");
    }
}
