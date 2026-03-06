import { createRouter, createWebHistory } from 'vue-router'

/* ===== Users ===== */
import UserCreate from '../components/Users/CreateUser.vue'
import UserEdit from '../components/Users/EditUser.vue'
import UserShow from '../components/Users/ShowUser.vue'
import UserIndex from '../components/Users/Index.vue'

/* ===== Login ===== */
import Login from '../components/Login.vue'

/* ===== Blogs ===== */
import BlogIndex from '../components/Blogs/Index.vue'
import BlogCreate from '../components/Blogs/CreateBlog.vue'
import BlogEdit from '../components/Blogs/EditBlog.vue'
import BlogShow from '../components/Blogs/ShowBlog.vue'

/* ===== Tasks ===== */
import TaskIndex from '../components/Tasks/Index.vue'
import TaskCreate from '../components/Tasks/CreateTasks.vue'
import TaskEdit from '../components/Tasks/EditTasks.vue'
import TaskShow from '../components/Tasks/ShowTasks.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue')
    },

    /* ===== USERS ===== */
    {
      path: '/users',
      name: 'users',
      component: UserIndex
    },
    {
      path: '/user/create',
      name: 'users-create',
      component: UserCreate
    },
    {
      path: '/user/edit/:userId',
      name: 'user-edit',
      component: UserEdit
    },
    {
      path: '/user/:userId',
      name: 'user',
      component: UserShow
    },

    /* ===== LOGIN ===== */
    {
      path: '/login',
      name: 'login',
      component: Login
    },

    /* ===== BLOGS ===== */
    {
      path: '/blogs',
      name: 'blogs',
      component: BlogIndex
    },
    {
      path: '/blog/create',
      name: 'blogs-create',
      component: BlogCreate
    },
    {
      path: '/blog/edit/:blogId',
      name: 'blog-edit',
      component: BlogEdit
    },
    {
      path: '/blog/:blogId',
      name: 'blog',
      component: BlogShow
    },

    /* ===== TASKS ===== */
    {
      path: '/tasks',
      name: 'tasks',
      component: TaskIndex
    },
    {
      path: '/task/create',
      name: 'task-create',
      component: TaskCreate
    },
    {
      path: '/task/edit/:taskId',
      name: 'task-edit',
      component: TaskEdit
    },
    {
      path: '/task/:taskId',
      name: 'task',
      component: TaskShow
    }

  ]
})

export default router