<template>
  <div class="min-h-screen w-full flex items-center justify-center bg-background-light p-6">
    <div class="flex w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden border border-[#f0f1f4]">

      <!-- Left Side: Image -->
      <div class="relative hidden w-2/5 flex-col justify-between bg-zinc-900 p-8 text-white lg:flex overflow-hidden">
        <div class="absolute inset-0 z-0">
          <div class="absolute inset-0 bg-black/40 z-10"></div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH9WJCmaQ-B0moCMbrkZYeXkL4XOIXWao_T5NI927rq7RRqn1VsMvIBjNAPeEahq-xVMFjEg-tGRIy2k6XCPkELf0VbrpjSxebcdN75IMtJMZ23PhxAgB7EP-ER70jwdRaz7cpzWeXmXdycky77-P21PtgWjT689uVToYFEVIlrcbjIw4aSJ5n60SvvzSxw9c6NtukXphBmxqTUqgHx5ifBvDt5TZDiuB0VlP6X5rpjRyfDCYq8vGa81sWwjZ070QxaXVB7nQmTng"
            alt="Luxury interior"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="relative z-20 flex items-center gap-2">
          <span class="material-symbols-outlined text-2xl">diamond</span>
          <span class="text-xl font-bold tracking-tight">LuxeMarket</span>
        </div>
        <div class="relative z-20">
          <blockquote class="space-y-3">
            <p class="text-xl font-light leading-snug tracking-tight">
              "L'élégance n'est pas de se faire remarquer, mais de se faire retenir."
            </p>
            <footer class="text-xs font-medium uppercase tracking-widest opacity-80">— Giorgio Armani</footer>
          </blockquote>
        </div>
      </div>

      <!-- Right Side: Form -->
      <div class="flex w-full flex-col justify-center bg-white px-7 py-7 lg:w-3/5">

        <!-- Mobile Logo -->
        <div class="mb-4 flex items-center gap-2 lg:hidden">
          <span class="material-symbols-outlined text-primary text-2xl">diamond</span>
          <span class="text-lg font-bold tracking-tight">LuxeMarket</span>
        </div>

        <div class="mx-auto w-full max-w-[320px]">

          <!-- Title -->
          <div class="mb-4 text-center lg:text-left">
            <h1 class="text-xl font-bold tracking-tight text-[#111217]">
              {{ activeTab === 'login' ? 'Bienvenue chez LuxeMarket' : 'Créer votre compte' }}
            </h1>
            <p class="mt-1 text-xs text-[#646887]">
              {{ activeTab === 'login'
                ? 'Accédez à votre compte exclusif.'
                : "Rejoignez notre communauté exclusive." }}
            </p>
          </div>

          <!-- Tabs -->
          <div class="mb-4 border-b border-[#dcdde5]">
            <nav class="flex gap-6">
              <button
                class="pb-2.5 text-sm font-bold border-b-2 transition-all"
                :class="activeTab === 'login' ? 'border-primary text-[#111217]' : 'border-transparent text-[#646887] hover:text-[#111217]'"
                @click="activeTab = 'login'"
              >Connexion</button>
              <button
                class="pb-2.5 text-sm font-medium border-b-2 transition-all"
                :class="activeTab === 'register' ? 'border-primary text-[#111217] font-bold' : 'border-transparent text-[#646887] hover:text-[#111217]'"
                @click="activeTab = 'register'"
              >Inscription</button>
            </nav>
          </div>

          <!-- LOGIN FORM -->
          <div v-if="activeTab === 'login'" class="space-y-3">
            <div class="space-y-1">
              <label class="text-xs font-medium text-[#111217]" for="email">E-mail</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-base">mail</span>
                <input v-model="loginForm.email" id="email" type="email" placeholder="votre@email.com"
                  class="flex h-9 w-full rounded-lg border border-[#dcdde5] bg-white pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1" />
              </div>
            </div>

            <div class="space-y-1">
              <div class="flex items-center justify-between">
                <label class="text-xs font-medium text-[#111217]" for="password">Mot de passe</label>
                <a href="#" class="text-xs font-medium text-primary hover:underline">Oublié ?</a>
              </div>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-base">lock</span>
                <input v-model="loginForm.password" id="password" :type="showPassword ? 'text' : 'password'" placeholder="••••••••"
                  class="flex h-9 w-full rounded-lg border border-[#dcdde5] bg-white pl-9 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1" />
                <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-zinc-400 text-base"
                  @click="showPassword = !showPassword">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
              </div>
            </div>

            <div class="flex items-center space-x-2">
              <input v-model="loginForm.remember" id="remember" type="checkbox" class="h-3.5 w-3.5 rounded border-[#dcdde5] text-primary focus:ring-primary" />
              <label for="remember" class="text-xs text-[#646887] cursor-pointer">Se souvenir de moi</label>
            </div>

            <button class="flex w-full items-center justify-center rounded-lg bg-primary h-9 text-sm font-bold text-white hover:opacity-90 transition-opacity"
              @click.prevent="handleLogin">Se connecter</button>
          </div>

          <!-- REGISTER FORM -->
          <div v-if="activeTab === 'register'" class="space-y-3">
            <div class="grid grid-cols-2 gap-2">
              <div class="space-y-1">
                <label class="text-xs font-medium text-[#111217]">Prénom</label>
                <input v-model="registerForm.firstName" type="text" placeholder="Jean"
                  class="flex h-9 w-full rounded-lg border border-[#dcdde5] bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1" />
              </div>
              <div class="space-y-1">
                <label class="text-xs font-medium text-[#111217]">Nom</label>
                <input v-model="registerForm.lastName" type="text" placeholder="Dupont"
                  class="flex h-9 w-full rounded-lg border border-[#dcdde5] bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1" />
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-xs font-medium text-[#111217]">E-mail</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-base">mail</span>
                <input v-model="registerForm.email" type="email" placeholder="votre@email.com"
                  class="flex h-9 w-full rounded-lg border border-[#dcdde5] bg-white pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1" />
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-xs font-medium text-[#111217]">Mot de passe</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-base">lock</span>
                <input v-model="registerForm.password" :type="showRegisterPassword ? 'text' : 'password'" placeholder="••••••••"
                  class="flex h-9 w-full rounded-lg border border-[#dcdde5] bg-white pl-9 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1" />
                <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-zinc-400 text-base"
                  @click="showRegisterPassword = !showRegisterPassword">{{ showRegisterPassword ? 'visibility_off' : 'visibility' }}</span>
              </div>
            </div>

            <div class="flex items-start space-x-2">
              <input v-model="registerForm.terms" id="terms" type="checkbox" class="h-3.5 w-3.5 mt-0.5 rounded border-[#dcdde5] text-primary focus:ring-primary" />
              <label for="terms" class="text-xs text-[#646887] cursor-pointer leading-relaxed">
                J'accepte les <a href="#" class="text-primary font-medium hover:underline">conditions</a> et la <a href="#" class="text-primary font-medium hover:underline">politique de confidentialité</a>
              </label>
            </div>

            <button class="flex w-full items-center justify-center rounded-lg bg-primary h-9 text-sm font-bold text-white hover:opacity-90 transition-opacity"
              @click.prevent="handleRegister">Créer un compte</button>
          </div>

          <!-- Divider -->
          <div class="relative my-4">
            <div class="absolute inset-0 flex items-center">
              <span class="w-full border-t border-[#dcdde5]"></span>
            </div>
            <div class="relative flex justify-center text-xs uppercase">
              <span class="bg-white px-2 text-[#646887]">Ou continuer avec</span>
            </div>
          </div>

          <!-- Social -->
          <div class="grid grid-cols-2 gap-2">
            <button class="flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-[#dcdde5] bg-white text-xs font-medium text-[#111217] hover:bg-zinc-50 transition-colors">
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button class="flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-[#dcdde5] bg-white text-xs font-medium text-[#111217] hover:bg-zinc-50 transition-colors">
              <svg class="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.51 12.09 1.011 1.454 2.208 3.091 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z"/>
              </svg>
              Apple
            </button>
          </div>

          <p class="mt-4 text-center text-xs text-[#646887]">
            <template v-if="activeTab === 'login'">
              Pas de compte ?
              <button class="font-bold text-primary hover:underline" @click="activeTab = 'register'">S'inscrire</button>
            </template>
            <template v-else>
              Déjà un compte ?
              <button class="font-bold text-primary hover:underline" @click="activeTab = 'login'">Se connecter</button>
            </template>
          </p>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeTab = ref<'login' | 'register'>('login')
const showPassword = ref(false)
const showRegisterPassword = ref(false)

const loginForm = reactive({ email: '', password: '', remember: false })
const registerForm = reactive({ firstName: '', lastName: '', email: '', password: '', terms: false })

const handleLogin = () => {
  if (loginForm.email && loginForm.password) router.push('/account')
}

const handleRegister = () => {
  if (registerForm.firstName && registerForm.email && registerForm.password && registerForm.terms) router.push('/account')
}
</script>