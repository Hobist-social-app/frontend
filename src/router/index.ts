import {createRouter,createWebHistory} from 'vue-router'
import {useAuthStore} from '@/stores/auth'



export const router = createRouter({
    history: createWebHistory(),
    routes:[
        {path: '/login',component:() => import ('@/pages/AuthenticationPage.vue')},
        {path: '/password-recovery',component:() => import ('@/pages/PasswordRecovery.vue')},
        {path: '/password-reset',component:() => import ('@/pages/PasswordReset.vue')},
        {path: '/email-verification',component:() => import ('@/pages/EmailVerification.vue')},
        {path: '/signup',component:()=> import ('@/pages/SignupPage.vue')},
        {path: '/', component:() => import  ('@/pages/HomePage.vue'), meta: {requiresAuth: true}}
    ]
})


router.beforeEach((to,from)=> {
    const auth = useAuthStore()
    if (to.meta.requiresAuth && (auth.isNotAuhtenticated || auth.isTokenExpired)){
        auth.logout()
        return '/login'
    }
})
