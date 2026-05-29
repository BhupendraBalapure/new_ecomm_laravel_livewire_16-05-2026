<?php

namespace App\Livewire\Auth;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Livewire\Component;

class Register extends Component
{
    public $name;
    public $email;
    public $password;
    public $password_confirmation;

    public function register()
    {
        // dd('Register method called with:', [
        //     'name' => $this->name,
        //     'email' => $this->email,
        //     'password' => $this->password,
        //     'password_confirmation' => $this->password_confirmation,
        // ]);
        $this->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $users = User::create([
            'name' => $this->name,
            'email' => $this->email,
            'password' => Hash::make($this->password),
        ]);

        redirect()->route('login')->with('success', 'Registration successful! Please log in.');
        // Registration logic here (e.g., create user, log in, etc.)
    }
    public function render()
    {
        return view('livewire.auth.register');
    }
}
