const Login = {
    template: `
        <div class="login-page flex items-center justify-center p-4">
            <!-- Background element -->
            <div style="position: absolute; top: -100px; left: -100px; width: 400px; height: 400px; background-color: rgba(200, 236, 193, 0.3); border-radius: 50%; filter: blur(60px); z-index: -1;"></div>
            <div style="position: absolute; bottom: -100px; right: -100px; width: 500px; height: 500px; background-color: rgba(141, 78, 45, 0.15); border-radius: 50%; filter: blur(80px); z-index: -1;"></div>

            <div class="card card-low" style="max-width: 400px; width: 100%; padding: 3rem; background: var(--surface-container-low); position: relative; overflow: hidden;">
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: linear-gradient(to right, var(--primary), var(--secondary));"></div>
                
                <div class="text-center mb-8 relative">
                    <div style="position: absolute; right: -16px; top: -16px;">
                        <button class="btn btn-surface" @click="$root.toggleLocale()" style="border-radius: 20px; padding: 0.3rem 0.8rem; font-size: 0.8rem;">
                            <span class="material-symbols-outlined icon-sm mr-1">translate</span> {{ $root.currentLangLabel }}
                        </button>
                    </div>

                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd-K7crc1M3aWGYZ_dfAJUJ6hM9x7mE1mply8mD8QPcI9_td2uUculePPgocwO65C5eRfvB3RFvJ2jL5Kg20UQuCueoIsl3_mGpro-HQlo17oARRBEFCdyX46jQDKZI3x3VMxicYaei-gyzJ9w0YWtMyGMtHuHadvuIqiA08eOQ_-N5XAC8CKSzhIWI4P9GeH33s7yDsDzZdZHV-7W5UbW-SakXZwgPc-FCOmTqegebudPGoK6AxZfx-sdg-dfscKWPRCM-ge7PqM" alt="Logo" style="height: 48px; border-radius: var(--radius-sm); margin-bottom: 1rem; display: inline-block;">
                    <h2 class="text-2xl font-bold font-headline mb-2" style="color: var(--on-surface);">{{ $t('login.welcome') }}</h2>
                    <p class="text-on-surface-variant text-sm">{{ $t('login.instruction') }}</p>
                </div>

                <form @submit.prevent="handleLogin" class="flex flex-col gap-4">
                    <div>
                        <label class="block text-xs font-bold font-label uppercase tracking-wider text-on-surface-variant mb-2">{{ $t('login.username') }}</label>
                        <input type="text" v-model="username" required class="flex h-12 w-full px-4 rounded-md text-sm" style="background: var(--surface); border: 1px solid var(--outline-variant); color: var(--on-surface);" :placeholder="$t('login.usernameHolder')">
                    </div>
                    <div>
                        <label class="block text-xs font-bold font-label uppercase tracking-wider text-on-surface-variant mb-2">{{ $t('login.password') }}</label>
                        <input type="password" v-model="password" required class="flex h-12 w-full px-4 rounded-md text-sm" style="background: var(--surface); border: 1px solid var(--outline-variant); color: var(--on-surface);" placeholder="••••••••">
                    </div>

                    <div v-if="errorMsg" class="text-sm font-bold mt-2" style="color: var(--tertiary);">
                        {{ errorMsg }}
                    </div>

                    <button type="submit" class="btn btn-primary-solid w-full h-12 mt-4 text-base shadow-sm">
                        {{ $t('login.signIn') }}
                    </button>
                </form>

                <div class="mt-8 text-center text-xs text-on-surface-variant opacity-70 border-t pt-4" style="border-color: var(--outline-variant);">
                    <p>{{ $t('login.mockHelper') }} <strong>admin</strong>, <strong>staff</strong>, <strong>volunteer</strong> {{ $t('login.mockHelperOr') }} <strong>guest</strong></p>
                    <p style="margin-top: 4px;">Password for all: <strong>123</strong></p>
                </div>
            </div>
        </div>
    `,
    data() {
        return {
            username: '',
            password: '',
            errorMsg: ''
        }
    },
    methods: {
        handleLogin() {
            this.errorMsg = '';
            if (this.password !== '123') {
                this.errorMsg = this.$t('login.errorPassword');
                return;
            }

            if (['admin', 'staff', 'volunteer', 'guest'].includes(this.username)) {
                // Call global login method
                this.$root.login(this.username);
            } else {
                this.errorMsg = this.$t('login.errorUser');
            }
        }
    }
};

export default Login;
