import { createRouter, createWebHistory } from 'vue-router'
import APost from "../views/APost.vue";
import AddPost from "../views/AddPost.vue";
import SignUp from "../views/SignUp.vue";
import LogIn from "../views/LogIn.vue";
import Contacts from "../views/Contacts.vue";
import auth from "../auth";

// Sends the user to the login page if they are not logged in
const requireLogin = async () => {
    if (!(await auth.authenticated())) return '/api/login';
};

const routes = [{
        path: '/',
        name: 'AllPosts',
        alias: '/api/allposts',
        component: () =>
            import ("../views/AllPosts.vue"),
        beforeEnter: requireLogin
    },
    {
        path: "/api/apost/:id",
        name: "APost",
        component: APost,
        beforeEnter: requireLogin
    },
    {
        path: "/api/addpost",
        name: "AddPost",
        component: AddPost,
        beforeEnter: requireLogin
    },
    {
        path: "/api/signup",
        name: "SignUp",
        component: SignUp
    },
    {
        path: "/api/login",
        name: "LogIn",
        component: LogIn,
    },
    {
        path: "/contacts",
        name: "Contacts",
        component: Contacts
    },
    { // Sends any unknown URL to the home page (or to login if not logged in)
        path: "/:catchAll(.*)",
        redirect: "/"
    }
]

const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    routes
})


export default router
