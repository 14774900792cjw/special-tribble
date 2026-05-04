<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <h1>wed-chenjianwei</h1>
        <p>欢迎登录系统</p>
      </div>
      
      <a-form
        :model="loginForm"
        :rules="rules"
        @finish="handleLogin"
        class="login-form"
      >
        <a-form-item name="username">
          <a-input
            v-model:value="loginForm.username"
            placeholder="请输入用户名"
            size="large"
          >
            <template #prefix>
              <UserOutlined style="color: rgba(0, 0, 0, 0.25)" />
            </template>
          </a-input>
        </a-form-item>
        
        <a-form-item name="password">
          <a-input-password
            v-model:value="loginForm.password"
            placeholder="请输入密码"
            size="large"
          >
            <template #prefix>
              <LockOutlined style="color: rgba(0, 0, 0, 0.25)" />
            </template>
          </a-input-password>
        </a-form-item>
        
        <a-form-item>
          <a-checkbox v-model:checked="rememberMe">记住我</a-checkbox>
          <a class="forgot-password" href="#">忘记密码？</a>
        </a-form-item>
        
        <a-form-item>
          <a-button
            type="primary"
            html-type="submit"
            size="large"
            block
            :loading="loading"
          >
            登录
          </a-button>
        </a-form-item>
      </a-form>
      
           <div class="login-tips">
        <div class="tips-card">
          <div class="tips-header">
            <InfoCircleOutlined class="tips-icon" />
            <span class="tips-title">测试账号</span>
          </div>
          <div class="tips-content">
            <div class="account-item">
              <a-tag color="blue">管理员</a-tag>
              <code>admin / 123456</code>
            </div>
            <div class="account-item">
              <a-tag color="green">普通用户</a-tag>
              <code>chenjianwei / 123456</code>
            </div>
            <div class="account-item">
              <a-tag color="orange">测试用户</a-tag>
              <code>test / 123456</code>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="login-footer">
      <p>wed-chenjianwei ©2026 Created by Your Name</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { UserOutlined, LockOutlined, InfoCircleOutlined } from '@ant-design/icons-vue'
import { generateToken, saveAuthInfo, clearAuthInfo, getUserInfo } from '@/utils/auth'

const router = useRouter()
const loading = ref(false)
const rememberMe = ref(false)

// 登录表单数据
const loginForm = reactive({
  username: '',
  password: ''
})

// 表单验证规则
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于 6 位', trigger: 'blur' }
  ]
}

// 模拟用户数据库
const mockUsers = [
  {
    username: 'admin',
    password: '123456',
    name: '管理员',
    account: 'admin',
    role: 'admin'
  },
  {
    username: 'chenjianwei',
    password: '123456',
    name: '陈建威',
    account: 'chenjianwei',
    role: 'user'
  },
  {
    username: 'test',
    password: '123456',
    name: '测试用户',
    account: 'test',
    role: 'user'
  }
]

// 登录处理
const handleLogin = async () => {
  loading.value = true
  
  setTimeout(() => {
    const user = mockUsers.find(
      u => u.username === loginForm.username && u.password === loginForm.password
    )
    
    if (user) {
      // 生成 token
      const token = generateToken(user.account)
      
      // 准备用户信息（不包含密码）
      const userInfo = {
        name: user.name,
        account: user.account,
        role: user.role
      }
      
      // 保存用户信息和 token（有效期3天）
      saveAuthInfo(userInfo, token)
      
      message.success('登录成功！')
      
      // 如果勾选了记住我，保存用户名
      if (rememberMe.value) {
        localStorage.setItem('rememberedUsername', loginForm.username)
      } else {
        localStorage.removeItem('rememberedUsername')
      }
      
      // 跳转到首页
      router.push('/')
    } else {
      message.error('用户名或密码错误！')
    }
    
    loading.value = false
  }, 1000)
}

// 页面加载时，如果有记住的用户名，自动填充
onMounted(() => {
  // 进入登录页时，清除之前的认证信息
  clearAuthInfo()
  
  const rememberedUsername = localStorage.getItem('rememberedUsername')
  if (rememberedUsername) {
    loginForm.username = rememberedUsername
    rememberMe.value = true
  }
})
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-box {
  width: 100%;
  max-width: 420px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  padding: 48px 40px;
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-header h1 {
  font-size: 32px;
  color: #333;
  margin: 0 0 8px 0;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.login-header p {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.login-form {
  margin-top: 24px;
}

.forgot-password {
  float: right;
  color: #1890ff;
  font-size: 14px;
  transition: color 0.3s;
}

.forgot-password:hover {
  color: #40a9ff;
}

.login-tips {
  margin-top: 24px;
}

.tips-card {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e0e6ed;
}

.tips-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px dashed #d0d7de;
}

.tips-icon {
  font-size: 18px;
  color: #1890ff;
}

.tips-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.tips-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.account-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: white;
  border-radius: 6px;
  transition: all 0.3s;
}

.account-item:hover {
  background: #fafafa;
  transform: translateX(4px);
}

.account-item code {
  font-family: 'Courier New', monospace;
  font-size: 13px;
  color: #595959;
  background: #f5f5f5;
  padding: 4px 8px;
  border-radius: 4px;
}

.login-footer {
  margin-top: 32px;
  text-align: center;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

:deep(.ant-form-item) {
  margin-bottom: 20px;
}

:deep(.ant-input-affix-wrapper) {
  padding: 10px 11px;
  border-radius: 6px;
}

:deep(.ant-input-affix-wrapper:hover) {
  border-color: #667eea;
}

:deep(.ant-input-affix-wrapper-focused) {
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}

:deep(.ant-btn-lg) {
  height: 48px;
  font-size: 16px;
  border-radius: 6px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  transition: all 0.3s;
}

:deep(.ant-btn-lg:hover) {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

:deep(.ant-btn-lg:active) {
  transform: translateY(0);
}
</style>