import { 
  HomeOutlined, 
  ToolOutlined,
  ApiOutlined,
  CarOutlined,
  DatabaseOutlined,
  EditOutlined
} from '@ant-design/icons-vue'

// 图标映射
const iconMap = {
  HomeOutlined,
  ToolOutlined,
  ApiOutlined,
  CarOutlined,
  DatabaseOutlined,
  EditOutlined
}

/**
 * 从路由配置生成菜单项
 * @param {Array} routes - 路由配置数组
 * @returns {Array} 菜单项数组
 */
export function generateMenuItems(routes) {
  return routes
    .filter(route => route.meta?.showInMenu)
    .map(route => ({
      key: route.path,
      icon: iconMap[route.meta.icon] || null,
      label: route.meta.title || '未命名',
      path: route.path
    }))
}

/**
 * 获取所有需要显示在菜单中的路由
 * @param {Array} routes - 路由配置数组
 * @returns {Array} 过滤后的路由数组
 */
export function getMenuRoutes(routes) {
  return routes.filter(route => route.meta?.showInMenu)
}

export default {
  generateMenuItems,
  getMenuRoutes
}