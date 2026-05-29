<?php

namespace App\Livewire\Auth;

use Livewire\Component;

class Login extends Component
{

public $email;
public $password;

public function login()
{

    $this->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

        if (auth()->attempt(['email' => $this->email, 'password' => $this->password])) {
            // Authentication passed...
            redirect()->intended('/dashboard');
        } else {
            dd('Login failed with:', [
                'email' => $this->email,
                'password' => $this->password,
            ]);
            session()->flash('error', 'Invalid email or password.');
        }
    // Attempt to log the user in
}
    public function render()
    {
        return view('livewire.auth.login');
    }
}
