import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/HomeView.vue'
import ProductsView from '../pages/ProductsView.vue'
import ProductDetailView from '../pages/ProductDetailView.vue'
import CartView from '../pages/CartView.vue'
import LoginView from '../pages/LoginView.vue'
import AccountView from '../pages/AccountView.vue'
import AccountOrdersView from '../pages/AccountOrdersView.vue'
import AccountWishlistView from '../pages/AccountWishlistView.vue'
import AccountAddressesView from '../pages/AccountAddressesView.vue'
import AccountSettingsView from '../pages/AccountSettingsView.vue'
import OrderConfirmationView from '../pages/OrderConfirmationView.vue'




const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },

    { path: '/products',
      name: 'products', 
      component: ProductsView 
    },

    { path: '/products/:id', 
      name: 'product-detail', 
      component: ProductDetailView 
    },

    { path: '/cart', 
      name: 'cart', 
      component: CartView 
    },

    { path: '/login',
        name: 'login',
        component: LoginView 
    },

    {
      path: '/account',
      name: 'account',
      component: AccountView
    },

    { path: '/account/orders',    name: 'account-orders',    component: AccountOrdersView },
    { path: '/account/wishlist',  name: 'account-wishlist',  component: AccountWishlistView },
    { path: '/account/addresses', name: 'account-addresses', component: AccountAddressesView },
    { path: '/account/settings',  name: 'account-settings',  component: AccountSettingsView },
    { path: '/order-confirmation', name: 'order-confirmation', component: OrderConfirmationView }

  ]

})

export default router