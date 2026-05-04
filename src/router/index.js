import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/login/index.vue'
import Layout from '@/layout/index.vue'
import Home from '@/views/home/index.vue'
import FrontendTools from '@/views/frontendTools/index.vue'
import BackendTools from '@/views/backendTools/index.vue'
import AutomotiveFailureTools from '@/views/automotiveFailureTools/index.vue'
import WmsImplementationTools from '@/views/wmsImplementationTools/index.vue'
import NovelEditingTools from '@/views/novelEditingTools/index.vue'
import { isAuthenticated } from '@/utils/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: '登录',
      requiresAuth: false
    }
  },
  {
    path: '/',
    component: Layout,
    meta: {
      requiresAuth: true
    },
    children: [
      {
        path: '',
        name: 'Home',
        component: Home,
        meta: {
          title: '首页',
          icon: 'HomeOutlined',
          showInMenu: true
        }
      },
      {
        path: 'frontend-tools',
        name: 'FrontendTools',
        component: FrontendTools,
        meta: {
          title: '前端工具指南',
          icon: 'ToolOutlined',
          showInMenu: true
        }
      },
      {
        path: 'backend-tools',
        name: 'BackendTools',
        component: BackendTools,
        meta: {
          title: '后端工具指南',
          icon: 'ApiOutlined',
          showInMenu: true
        }
      },
      {
        path: 'automotive-failure-tools',
        name: 'AutomotiveFailureTools',
        component: AutomotiveFailureTools,
        meta: {
          title: '车企失效分析工具',
          icon: 'CarOutlined',
          showInMenu: true
        }
      },
      {
        path: 'wms-implementation-tools',
        name: 'WmsImplementationTools',
        component: WmsImplementationTools,
        meta: {
          title: 'WMS实施工具',
          icon: 'DatabaseOutlined',
          showInMenu: true
        }
      },
      {
        path: 'novel-editing-tools',
        name: 'NovelEditingTools',
        component: NovelEditingTools,
        meta: {
          title: '小说编辑工具',
          icon: 'EditOutlined',
          showInMenu: true
        }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - wed-chenjianwei` : 'wed-chenjianwei'
  
  const loggedIn = isAuthenticated()
  
  if (to.meta.requiresAuth && !loggedIn) {
    next('/login')
  } else if (to.path === '/login' && loggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router