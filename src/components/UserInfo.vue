<template>
  <a-dropdown :trigger="['click']" placement="bottomRight">
    <div class="user-info-trigger">
      <a-avatar :size="32" style="background-color: #1890ff; margin-right: 8px;">
        <template #icon><UserOutlined /></template>
      </a-avatar>
      <span class="username">{{ userInfo.name }}</span>
      <DownOutlined style="margin-left: 4px; font-size: 12px;" />
    </div>
    
    <template #overlay>
      <a-menu @click="handleMenuClick">
        <a-menu-item key="profile" disabled>
          <div class="user-profile">
            <p class="profile-name"><strong>{{ userInfo.name }}</strong></p>
            <p class="profile-account">账号: {{ userInfo.account }}</p>
          </div>
        </a-menu-item>
        
        <a-menu-divider />
        
        <a-menu-item key="changePassword">
          <LockOutlined />
          <span>修改密码</span>
        </a-menu-item>
        
        <a-menu-divider />
        
        <a-menu-item key="logout" class="logout-item">
          <LogoutOutlined />
          <span>退出登录</span>
        </a-menu-item>
      </a-menu>
    </template>
  </a-dropdown>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { message, Modal } from 'ant-design-vue'
import { 
  UserOutlined, 
  DownOutlined, 
  LockOutlined, 
  LogoutOutlined 
} from '@ant-design/icons-vue'
import { getUserInfo, clearAuthInfo } from '@/utils/auth'

const router = useRouter()

// 从 auth 工具获取用户信息
const userInfo = ref({
  name: '',
  account: '',
  avatar: null
})

// 页面加载时获取用户信息
onMounted(() => {
  const storedUserInfo = getUserInfo()
  if (storedUserInfo) {
    userInfo.value = storedUserInfo
  }
})

const handleMenuClick = ({ key }) => {
  switch (key) {
    case 'changePassword':
      handleChangePassword()
      break
    case 'logout':
      handleLogout()
      break
  }
}

const handleChangePassword = () => {
  Modal.info({
    title: '修改密码',
    content: '点击确定跳转到修改密码页面',
    onOk() {
      message.info('跳转到修改密码页面')
    }
  })
}

const handleLogout = () => {
  Modal.confirm({
    title: '确认退出',
    content: '确定要退出登录吗？',
    okText: '确定',
    cancelText: '取消',
    onOk() {
      // 清除所有认证信息（包括 token）
      clearAuthInfo()
      
      message.success('已退出登录')
      
      // 跳转到登录页
      router.push('/login')
    }
  })
}
</script>

<style scoped>
.user-info-trigger {
  display: flex;
  align-items: center;
  padding: 4px 12px;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s;
}

.user-info-trigger:hover {
  background-color: #f5f5f5;
}

.username {
  font-size: 14px;
  color: #333;
}

.user-profile {
  padding: 8px 0;
  min-width: 200px;
}

.profile-name {
  margin: 0 0 4px 0;
  font-size: 14px;
  color: #333;
}

.profile-account {
  margin: 0;
  font-size: 12px;
  color: #999;
}

.logout-item {
  color: #ff4d4f;
}

.logout-item:hover {
  background-color: #fff1f0 !important;
}

:deep(.ant-menu-item[disabled]) {
  cursor: default;
  background: transparent !important;
}

:deep(.ant-menu-item[disabled]:hover) {
  background: transparent !important;
}
</style>