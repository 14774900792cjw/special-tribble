<template>
  <div class="frontend-tools">
    <a-page-header
      title="前端 AI 工具与技术框架指南"
      sub-title="收集整理的前端开发工具和框架资源"
    >
      <template #extra>
        <a-button type="primary" @click="toggleExpand">
          <template #icon>
            <DownOutlined v-if="!isAllExpanded" />
            <UpOutlined v-else />
          </template>
          {{ isAllExpanded ? '收起全部' : '展开全部' }}
        </a-button>
      </template>
    </a-page-header>

    <a-divider />

    <a-collapse v-model:activeKey="activeKeys" :bordered="false">
      <a-collapse-panel
        v-for="(category, index) in categories"
        :key="index"
        :header="category.title"
      >
        <template #extra>
          <a-badge :count="category.items.length" :number-style="{ backgroundColor: '#52c41a' }" />
        </template>

        <a-list
          item-layout="horizontal"
          :data-source="category.items"
          :grid="{ gutter: 16, column: 2 }"
        >
          <template #renderItem="{ item }">
            <a-list-item>
              <a-card hoverable class="tool-card">
                <template #title>
                  <div class="card-title">
                    <a :href="item.link" target="_blank" rel="noopener noreferrer" class="tool-link">
                      {{ item.name }}
                      <ExportOutlined class="link-icon" />
                    </a>
                  </div>
                </template>
                <p class="tool-description">{{ item.description }}</p>
                <div class="card-footer">
                  <a-tag v-if="item.tag" :color="getTagColor(item.tag)">
                    {{ item.tag }}
                  </a-tag>
                </div>
              </a-card>
            </a-list-item>
          </template>
        </a-list>
      </a-collapse-panel>
    </a-collapse>

    <a-divider />

    <div class="footer-info">
      <a-alert
        message="提示"
        description="点击卡片标题即可跳转到对应官方网站或文档。建议收藏此页面作为日常开发的参考手册。"
        type="info"
        show-icon
      />
      <p class="update-time">最后更新: 2026-05-03</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { DownOutlined, UpOutlined, ExportOutlined } from '@ant-design/icons-vue'

const activeKeys = ref([0])

// 计算是否全部展开
const isAllExpanded = computed(() => {
  return activeKeys.value.length === categories.value.length
})

const categories = ref([
  {
    title: '📦 Vue 3 生态系统',
    items: [
      {
        name: 'Vue 3 官方文档',
        link: 'https://cn.vuejs.org/',
        description: 'Vue 3 官方中文文档，包含组合式 API、响应式系统、组件系统等核心概念。',
        tag: '官方'
      },
      {
        name: 'Vue Router 4',
        link: 'https://router.vuejs.org/zh/',
        description: 'Vue.js 官方的路由管理器，支持动态路由、嵌套路由、路由守卫等功能。',
        tag: '路由'
      },
      {
        name: 'Pinia',
        link: 'https://pinia.vuejs.org/zh/',
        description: 'Vue 3 推荐的轻量级状态管理库，替代 Vuex，提供更简洁的 API。',
        tag: '状态管理'
      },
      {
        name: 'Vite',
        link: 'https://cn.vitejs.dev/',
        description: '下一代前端构建工具，提供极速的开发服务器启动和热更新。',
        tag: '构建工具'
      }
    ]
  },
  {
    title: '🎨 Ant Design Vue',
    items: [
      {
        name: 'Ant Design Vue 官方文档',
        link: 'https://antdv.com/docs/vue/introduce-cn',
        description: '基于 Ant Design 设计体系的 Vue 3 UI 组件库，提供丰富的企业级 UI 组件。',
        tag: 'UI库'
      },
      {
        name: 'Ant Design Icons Vue',
        link: 'https://github.com/vueComponent/ant-design-icons-vue',
        description: 'Ant Design 的 SVG 图标库，提供 700+ 高质量图标。',
        tag: '图标'
      },
      {
        name: 'Ant Design Pro Vue',
        link: 'https://pro.antdv.com/',
        description: '开箱即用的中台前端解决方案，包含布局、权限、数据流等完整功能。',
        tag: '脚手架'
      }
    ]
  },
  {
    title: '🔧 构建工具',
    items: [
      {
        name: 'Vite',
        link: 'https://cn.vitejs.dev/',
        description: '极速的前端构建工具，支持 Vue、React、Svelte 等多种框架。',
        tag: '推荐'
      },
      {
        name: 'Webpack',
        link: 'https://webpack.docschina.org/',
        description: '强大的模块打包工具，适合大型复杂项目的构建需求。',
        tag: '经典'
      },
      {
        name: 'Rollup',
        link: 'https://rollupjs.org/',
        description: 'JavaScript 模块打包器，特别适合打包库和组件。',
        tag: '库打包'
      },
      {
        name: 'esbuild',
        link: 'https://esbuild.github.io/',
        description: '超快的 JavaScript 打包器和压缩器，用 Go 语言编写。',
        tag: '高性能'
      }
    ]
  },
  {
    title: '💾 状态管理',
    items: [
      {
        name: 'Pinia',
        link: 'https://pinia.vuejs.org/zh/',
        description: 'Vue 3 官方推荐的状态管理方案，简洁、类型安全、模块化。',
        tag: '推荐'
      },
      {
        name: 'Vuex 4',
        link: 'https://vuex.vuejs.org/zh/',
        description: 'Vue 2/3 的状态管理模式和库，适合大型应用的状态管理。',
        tag: '经典'
      },
      {
        name: 'Zustand',
        link: 'https://docs.pmnd.rs/zustand/getting-started/introduction',
        description: '轻量级、灵活的状态管理库，也可用于 Vue 项目。',
        tag: '轻量'
      }
    ]
  },
  {
    title: '🤖 AI 辅助开发工具',
    items: [
      {
        name: 'GitHub Copilot',
        link: 'https://github.com/features/copilot',
        description: 'GitHub 推出的 AI 编程助手，提供智能代码补全、代码生成等功能。',
        tag: '付费'
      },
      {
        name: 'Cursor',
        link: 'https://www.cursor.com/',
        description: 'AI 优先的代码编辑器，内置 ChatGPT，支持代码生成、重构、调试。',
        tag: '编辑器'
      },
      {
        name: 'Tabnine',
        link: 'https://www.tabnine.com/',
        description: 'AI 代码补全工具，支持多种编程语言和 IDE。',
        tag: '补全'
      },
      {
        name: 'Codeium',
        link: 'https://codeium.com/',
        description: '免费的 AI 代码加速工具，提供智能补全和聊天功能。',
        tag: '免费'
      },
      {
        name: 'Amazon CodeWhisperer',
        link: 'https://aws.amazon.com/codewhisperer/',
        description: 'AWS 推出的 AI 编程助手，提供实时代码建议和安全扫描。',
        tag: 'AWS'
      },
      {
        name: 'v0 by Vercel',
        link: 'https://v0.dev/',
        description: 'AI 驱动的 UI 生成工具，通过自然语言描述生成 React 组件。',
        tag: 'UI生成'
      },
      {
        name: 'Locofy',
        link: 'https://www.locofy.ai/',
        description: 'AI 驱动的设计转代码工具，将 Figma 设计转换为前端代码。',
        tag: '设计转代码'
      },
      {
        name: 'Warp Terminal',
        link: 'https://www.warp.dev/',
        description: 'AI 增强的终端工具，提供智能命令建议和错误诊断。',
        tag: '终端'
      }
    ]
  },
  {
    title: '🎯 UI 组件库',
    items: [
      {
        name: 'Element Plus',
        link: 'https://element-plus.org/zh-CN/',
        description: '基于 Vue 3 的组件库，适合后台管理系统开发。',
        tag: 'Vue3'
      },
      {
        name: 'Naive UI',
        link: 'https://www.naiveui.com/zh-CN/os-theme',
        description: '一个 Vue 3 组件库，主题可调，使用 TypeScript，比较完整。',
        tag: 'Vue3'
      },
      {
        name: 'Vuetify',
        link: 'https://vuetifyjs.com/',
        description: '基于 Material Design 的 Vue 组件库。',
        tag: 'Material'
      },
      {
        name: 'PrimeVue',
        link: 'https://primevue.org/',
        description: '功能丰富的 Vue UI 组件库，提供 90+ 组件。',
        tag: '丰富'
      },
      {
        name: 'Quasar Framework',
        link: 'https://quasar.dev/',
        description: '基于 Vue 的全功能框架，可构建 SPA、SSR、PWA、移动应用等。',
        tag: '全栈'
      }
    ]
  },
  {
    title: '🎨 CSS 框架',
    items: [
      {
        name: 'Tailwind CSS',
        link: 'https://tailwindcss.com/',
        description: '实用优先的 CSS 框架，通过类名快速构建自定义设计。',
        tag: '原子化'
      },
      {
        name: 'UnoCSS',
        link: 'https://unocss.dev/',
        description: '即时按需的原子化 CSS 引擎，兼容 Tailwind CSS 语法。',
        tag: '高性能'
      },
      {
        name: 'Bootstrap 5',
        link: 'https://getbootstrap.com/',
        description: '全球最流行的前端组件库和 CSS 框架。',
        tag: '经典'
      },
      {
        name: 'Chakra UI',
        link: 'https://chakra-ui.com/',
        description: '简单、模块化且可访问的 React 组件库。',
        tag: 'React'
      }
    ]
  },
  {
    title: '🧪 测试工具',
    items: [
      {
        name: 'Vitest',
        link: 'https://vitest.dev/',
        description: '由 Vite 提供支持的极速单元测试框架，兼容 Jest API。',
        tag: '推荐'
      },
      {
        name: 'Jest',
        link: 'https://jestjs.io/',
        description: 'Facebook 出品的 JavaScript 测试框架，功能强大。',
        tag: '经典'
      },
      {
        name: 'Cypress',
        link: 'https://www.cypress.io/',
        description: '端到端测试工具，提供真实的浏览器测试体验。',
        tag: 'E2E'
      },
      {
        name: 'Playwright',
        link: 'https://playwright.dev/',
        description: 'Microsoft 开发的端到端测试框架，支持多浏览器。',
        tag: '微软'
      },
      {
        name: 'Testing Library',
        link: 'https://testing-library.com/',
        description: '简单且完整的测试工具集，鼓励良好的测试实践。',
        tag: '最佳实践'
      }
    ]
  },
  {
    title: '⚡ 性能优化',
    items: [
      {
        name: 'Lighthouse',
        link: 'https://developer.chrome.com/docs/lighthouse/',
        description: 'Google 提供的自动化工具，用于改进网页质量。',
        tag: 'Google'
      },
      {
        name: 'Web Vitals',
        link: 'https://web.dev/vitals/',
        description: 'Google 提出的核心网页指标，包括 LCP、FID、CLS 等。',
        tag: '指标'
      },
      {
        name: 'Bundle Analyzer',
        link: 'https://github.com/webpack-contrib/webpack-bundle-analyzer',
        description: '可视化分析打包后的文件体积，帮助优化构建。',
        tag: '分析'
      },
      {
        name: 'Image Optimization',
        link: 'https://web.dev/fast/#optimize-your-images',
        description: '图片优化最佳实践，提升页面加载速度。',
        tag: '图片'
      }
    ]
  },
  {
    title: '📚 学习资源',
    items: [
      {
        name: 'MDN Web Docs',
        link: 'https://developer.mozilla.org/zh-CN/',
        description: 'Mozilla 提供的 Web 技术权威文档，涵盖 HTML、CSS、JavaScript。',
        tag: '权威'
      },
      {
        name: 'JavaScript.info',
        link: 'https://zh.javascript.info/',
        description: '现代 JavaScript 教程，从基础到高级主题。',
        tag: '教程'
      },
      {
        name: 'Frontend Masters',
        link: 'https://frontendmasters.com/',
        description: '高质量的前端开发课程平台。',
        tag: '课程'
      },
      {
        name: 'Dev.to',
        link: 'https://dev.to/',
        description: '开发者社区，分享技术文章和经验。',
        tag: '社区'
      },
      {
        name: 'Stack Overflow',
        link: 'https://stackoverflow.com/',
        description: '全球最大的程序员问答社区。',
        tag: '问答'
      },
      {
        name: 'GitHub Trending',
        link: 'https://github.com/trending',
        description: '发现 GitHub 上最热门的开源项目。',
        tag: '趋势'
      },
      {
        name: 'Can I Use',
        link: 'https://caniuse.com/',
        description: '查询浏览器对 HTML5、CSS3、SVG 等特性的支持情况。',
        tag: '兼容性'
      }
    ]
  }
])

const toggleExpand = () => {
  if (isAllExpanded.value) {
    activeKeys.value = []
  } else {
    activeKeys.value = categories.value.map((_, index) => index)
  }
}

const getTagColor = (tag) => {
  const colorMap = {
    '官方': 'blue',
    '推荐': 'green',
    '免费': 'cyan',
    '付费': 'orange',
    '经典': 'purple',
    'Vue3': 'red',
    '高性能': 'volcano',
    '教程': 'geekblue'
  }
  return colorMap[tag] || 'default'
}
</script>

<style scoped>
.frontend-tools {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
}

.tool-card {
  height: 100%;
  transition: all 0.3s;
}

.tool-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.card-title {
  font-size: 16px;
  font-weight: 600;
}

.tool-link {
  color: #1890ff;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.tool-link:hover {
  color: #40a9ff;
  text-decoration: underline;
}

.link-icon {
  font-size: 12px;
}

.tool-description {
  color: #666;
  line-height: 1.6;
  margin: 12px 0;
  min-height: 60px;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.footer-info {
  margin-top: 24px;
}

.update-time {
  text-align: right;
  color: #999;
  font-size: 12px;
  margin-top: 12px;
}

:deep(.ant-collapse-header) {
  font-weight: 600;
  font-size: 16px;
}

:deep(.ant-list-grid .ant-col) {
  margin-bottom: 16px;
}
</style>