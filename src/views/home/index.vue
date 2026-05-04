<template>
  <div class="home">
    <a-row :gutter="[24, 24]">
      <a-col :xs="24" :sm="12" :md="8">
        <a-card hoverable class="welcome-card">
          <template #cover>
            <div class="card-cover">
              <RocketOutlined style="font-size: 64px; color: #1890ff;" />
            </div>
          </template>
          <a-card-meta title="欢迎使用" description="Vue 3 + Ant Design Vue 项目模板">
            <template #avatar>
              <a-avatar style="background-color: #1890ff">
                <template #icon><UserOutlined /></template>
              </a-avatar>
            </template>
          </a-card-meta>
          <div class="ai-prediction">
            <p class="prediction-text">
              🚀 基于当前技术趋势，AI 预测未来 3 年前端开发将更加智能化、低代码化，
              WebAssembly 和边缘计算将成为主流，开发者需持续学习以保持竞争力。
            </p>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :md="8">
        <a-card hoverable class="info-card">
          <template #title>
            <span><InfoCircleOutlined /> 项目信息</span>
          </template>
          <a-descriptions bordered :column="1" size="small">
            <a-descriptions-item label="框架">Vue 3</a-descriptions-item>
            <a-descriptions-item label="UI库">Ant Design Vue</a-descriptions-item>
            <a-descriptions-item label="构建工具">Vite</a-descriptions-item>
            <a-descriptions-item label="语言">JavaScript</a-descriptions-item>
          </a-descriptions>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :md="8">
        <a-card hoverable class="quick-card">
          <template #title>
            <span><ThunderboltOutlined /> 快速开始</span>
          </template>
          <a-timeline>
            <a-timeline-item color="green">
              <p>安装依赖：<code>npm install</code></p>
            </a-timeline-item>
            <a-timeline-item color="blue">
              <p>启动开发：<code>npm run dev</code></p>
            </a-timeline-item>
            <a-timeline-item color="red">
              <p>构建生产：<code>npm run build</code></p>
            </a-timeline-item>
          </a-timeline>
        </a-card>
      </a-col>
    </a-row>

    <a-divider />

    <a-alert
      message="提示"
      description="这是一个 Vue 3 + Ant Design Vue 项目模板。点击左侧菜单可以导航到不同页面。"
      type="info"
      show-icon
      closable
    />
  </div>
</template>

<script setup>
import { 
  RocketOutlined, 
  UserOutlined,
  InfoCircleOutlined,
  ThunderboltOutlined
} from '@ant-design/icons-vue'
</script>

<style scoped>
.home {
  padding: 20px 0;
}

.welcome-card,
.info-card,
.quick-card {
  height: 100%;
  transition: all 0.3s;
}

.welcome-card:hover,
.info-card:hover,
.quick-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.card-cover {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.ai-prediction {
  margin-top: 16px;
  padding: 12px;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-radius: 8px;
  border-left: 4px solid #1890ff;
}

.prediction-text {
  margin: 0;
  font-size: 13px;
  line-height: 1.8;
  color: #595959;
  text-align: justify;
}

:deep(.ant-card-meta-title) {
  font-size: 18px;
  font-weight: 600;
}

code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  color: #ff4d4f;
}
</style>