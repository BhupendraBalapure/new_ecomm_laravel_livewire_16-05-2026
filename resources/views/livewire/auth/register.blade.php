<div>
    {{-- ============ Register Page UI (markup only — no logic) ============ --}}

    <style>
        .auth-card {
            background: #ffffff;
            border: 1px solid #ebebeb;
            border-radius: 8px;
            padding: 45px 40px 40px;
            box-shadow: 0 14px 40px rgba(0, 0, 0, 0.06);
        }

        .auth-card__head {
            text-align: center;
            margin-bottom: 32px;
        }

        .auth-card__head img {
            height: 42px;
            margin-bottom: 20px;
        }

        .auth-card__head h3 {
            font-size: 26px;
            font-weight: 700;
            color: #1c1c1c;
            margin-bottom: 6px;
        }

        .auth-card__head p {
            font-size: 15px;
            color: #6f6f6f;
            margin-bottom: 0;
        }

        .auth-field {
            margin-bottom: 22px;
        }

        .auth-field label {
            display: block;
            font-size: 14px;
            font-weight: 600;
            color: #1c1c1c;
            margin-bottom: 8px;
        }

        .auth-input {
            position: relative;
        }

        .auth-input > i {
            position: absolute;
            left: 16px;
            top: 50%;
            transform: translateY(-50%);
            font-size: 15px;
            color: #9a9a9a;
        }

        .auth-input input {
            width: 100%;
            height: 50px;
            border: 1px solid #e1e1e1;
            border-radius: 6px;
            padding: 0 44px;
            font-size: 15px;
            color: #1c1c1c;
            background: #f7f8f6;
            transition: border-color 0.3s, background 0.3s;
        }

        .auth-input input:focus {
            outline: none;
            border-color: #7fad39;
            background: #ffffff;
        }

        .auth-input input::placeholder {
            color: #aaaaaa;
        }

        .auth-input .auth-toggle {
            position: absolute;
            right: 14px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            padding: 4px;
            cursor: pointer;
            color: #9a9a9a;
            font-size: 15px;
        }

        .auth-input .auth-toggle:hover {
            color: #7fad39;
        }

        .auth-card .site-btn {
            width: 100%;
            border-radius: 6px;
            padding: 15px 30px;
            cursor: pointer;
            transition: background 0.3s;
        }

        .auth-card .site-btn:hover {
            background: #6f9a30;
        }

        .auth-foot {
            text-align: center;
            margin-top: 26px;
            font-size: 15px;
            color: #6f6f6f;
        }

        .auth-foot a {
            color: #7fad39;
            font-weight: 700;
        }

        .auth-foot a:hover {
            text-decoration: underline;
        }
    </style>

    <!-- Breadcrumb Begin -->
    <section class="breadcrumb-section set-bg" data-setbg="{{ asset('asset/img/breadcrumb.jpg') }}">
        <div class="container">
            <div class="row">
                <div class="col-lg-12 text-center">
                    <div class="breadcrumb__text">
                        <h2>Register</h2>
                        <div class="breadcrumb__option">
                            <a href="{{ route('welcome') }}" wire:navigate>Home</a>
                            <span>Register</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- Breadcrumb End -->

    <!-- Register Section Begin -->
    <section class="register-section spad">
        <div class="container">
            <div class="row">
                <div class="col-lg-6 offset-lg-3 col-md-8 offset-md-2">
                    <div class="auth-card">

                        <div class="auth-card__head">
                            <img src="{{ asset('asset/img/logo.png') }}" alt="Ogani">
                            <h3>Create Account</h3>
                            <p>Sign up and start shopping fresh today</p>
                        </div>

                        <form wire:submit.prevent="register">
                            <div class="auth-field">
                                <label for="register-name">Full Name</label>
                                <div class="auth-input">
                                    <i class="fa fa-user-o"></i>
                                    <input type="text" id="register-name" name="name"
                                        placeholder="John Doe" autocomplete="name"  wire:model = "name" required>
                                </div>
                            </div>

                            <div class="auth-field">
                                <label for="register-email">Email Address</label>
                                <div class="auth-input">
                                    <i class="fa fa-envelope-o"></i>
                                    <input type="email" id="register-email" name="email"
                                        placeholder="you@example.com" autocomplete="email"  wire:model = "email" required>
                                </div>
                            </div>

                            <div class="auth-field" x-data="{ show: false }">
                                <label for="register-password">Password</label>
                                <div class="auth-input">
                                    <i class="fa fa-lock"></i>
                                    <input :type="show ? 'text' : 'password'" id="register-password"
                                        name="password" placeholder="Create a password"
                                        autocomplete="new-password"  wire:model = "password" required>
                                    <button type="button" class="auth-toggle"
                                        @click="show = !show"
                                        :aria-label="show ? 'Hide password' : 'Show password'">
                                        <i :class="show ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
                                    </button>
                                </div>
                            </div>

                            <div class="auth-field" x-data="{ show: false }">
                                <label for="register-password-confirm">Confirm Password</label>
                                <div class="auth-input">
                                    <i class="fa fa-lock"></i>
                                    <input :type="show ? 'text' : 'password'" id="register-password-confirm"
                                        name="password_confirmation" placeholder="Re-enter your password"
                                        autocomplete="new-password"  wire:model = "password_confirmation" required>
                                    <button type="button" class="auth-toggle"
                                        @click="show = !show"
                                        :aria-label="show ? 'Hide password' : 'Show password'">
                                        <i :class="show ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
                                    </button>
                                </div>
                            </div>

                            <button type="submit" class="site-btn">Create Account</button>
                        </form>

                        <div class="auth-foot">
                            Already have an account? <a href="{{ route('login') }}" wire:navigate>Login</a>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- Register Section End -->

</div>
