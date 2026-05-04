<template>
  <a-layout style="min-height: 100vh">
    <a-layout-sider v-model:collapsed="collapsed" collapsible>
      <div class="logo">
        <h2 v-if="!collapsed" style="color: white; text-align: center; margin: 16px 0;">
          Wed ChenJianWei
        </h2>
        <h2 v-else style="color: white; text-align: center; margin: 16px 0;">
          WC
        </h2>
      </div>
      <a-menu
        theme="dark"
        mode="inline"
        :selected-keys="[route.path]"
        @click="handleMenuClick"
      >
        <a-menu-item v-for="item in menuItems" :key="item.path">
          <component :is="item.icon" />
          <span>{{ item.label }}</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    
    <a-layout>
      <a-layout-header style="background: #fff; padding: 0 24px; display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center;">
          <a-button
            type="text"
            @click="toggleCollapsed"
            style="font-size: 18px; width: 64px; height: 64px;"
          >
            <MenuUnfoldOutlined v-if="collapsed" />
            <MenuFoldOutlined v-else />
          </a-button>
          <h2 style="margin: 0;">{{ route.meta.title || '首页' }}</h2>
        </div>
        
        <UserInfo />
      </a-layout-header>
      
      <div class="tabs-container">
        <a-tabs
          v-model:activeKey="activeTab"
          type="editable-card"
          hide-add
          @change="handleTabChange"
          @edit="handleTabRemove"
        >
          <a-tab-pane
            v-for="tab in tabList"
            :key="tab.key"
            :tab="tab.title"
            :closable="tab.closable"
          >
            <template #tab>
              <span class="tab-label">
                {{ tab.title }}
                <CloseOutlined 
                  v-if="tab.closable" 
                  class="close-icon"
                  @click.stop="handleTabRemove(tab.key)"
                />
              </span>
            </template>
          </a-tab-pane>
        </a-tabs>
      </div>
      
      <a-layout-content style="margin: 0 16px; padding: 24px; background: #fff; min-height: 280px;">
        <router-view />
      </a-layout-content>
      
      <a-layout-footer style="text-align: center;">
        wed-chenjianwei ©2026 Created by Your Name
      </a-layout-footer>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  MenuFoldOutlined, 
  MenuUnfoldOutlined,
  CloseOutlined
} from '@ant-design/icons-vue'
import { generateMenuItems } from '@/utils/menu'
import router from '@/router'
import UserInfo from '@/components/UserInfo.vue'

const routerInstance = useRouter()
const route = useRoute()
const collapsed = ref(false)

// 从路由配置中提取子路由生成菜单项
const menuItems = computed(() => {
  // 找到根路由 '/' 的配置
  const rootRoute = router.options.routes.find(r => r.path === '/')
  
  if (rootRoute && rootRoute.children) {
    return generateMenuItems(rootRoute.children)
  }
  
  return []
})

const activeTab = ref('/')
const tabList = ref([
  {
    key: '/',
    title: '首页',
    path: '/',
    closable: false
  }
])

watch(
  () => route.path,
  (newPath) => {
    const existingTab = tabList.value.find(tab => tab.path === newPath)
    
    if (!existingTab) {
      const menuItem = menuItems.value.find(item => item.path === newPath)
      const title = menuItem ? menuItem.label : (route.meta.title || '未命名')
      
      tabList.value.push({
        key: newPath,
        title: title,
        path: newPath,
        closable: newPath !== '/'
      })
    }
    
    activeTab.value = newPath
  },
  { immediate: true }
)

const handleMenuClick = ({ key }) => {
  routerInstance.push(key)
}

const toggleCollapsed = () => {
  collapsed.value = !collapsed.value
}

const handleTabChange = (key) => {
  routerInstance.push(key)
}

const handleTabRemove = (targetKey) => {
  const index = tabList.value.findIndex(tab => tab.key === targetKey)
  
  if (index === -1 || !tabList.value[index].closable) {
    return
  }
  
  tabList.value.splice(index, 1)
  
  if (activeTab.value === targetKey) {
    const prevTab = tabList.value[Math.max(0, index - 1)]
    if (prevTab) {
      routerInstance.push(prevTab.path)
    }
  }
}
</script>

<style scoped>
.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  margin: 16px;
  border-radius: 6px;
}

.tabs-container {
  background: #fff;
  padding: 8px 16px 0;
  border-bottom: 1px solid #f0f0f0;
}

.tab-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.close-icon {
  font-size: 12px;
  color: #999;
  transition: all 0.3s;
}

.close-icon:hover {
  color: #ff4d4f;
}

:deep(.ant-layout) {
  min-height: 100vh;
}

:deep(.ant-layout-sider) {
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

:deep(.ant-layout-content) {
  margin: 16px;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  min-height: calc(100vh - 64px - 48px - 60px); /* 减去 header、tabs、footer 的高度 */
  overflow-y: auto;
}

:deep(.ant-tabs-nav) {
  margin: 0;
}

:deep(.ant-tabs-tab) {
  padding: 8px 16px;
}

:deep(.ant-tabs-tab-btn) {
  display: flex;
  align-items: center;
}

/* 响应式调整 */
@media (max-width: 768px) {
  :deep(.ant-layout-content) {
    margin: 8px;
    padding: 16px;
  }
  
  .tabs-container {
    padding: 4px 8px 0;
  }
}

@media (max-width: 576px) {
  :deep(.ant-layout-content) {
    margin: 4px;
    padding: 12px;
  }
}
</style>