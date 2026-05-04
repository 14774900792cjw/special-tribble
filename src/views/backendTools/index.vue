<template>
  <div class="backend-tools">
    <a-page-header
      title="后端 AI 工具与技术框架指南"
      sub-title="收集整理的后端开发工具和框架资源"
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
    title: '🚀 Node.js 生态',
    items: [
      {
        name: 'Node.js 官方文档',
        link: 'https://nodejs.org/zh-cn/docs/',
        description: 'Node.js 官方中文文档，包含 API 参考、指南和最佳实践。',
        tag: '官方'
      },
      {
        name: 'npm',
        link: 'https://www.npmjs.com/',
        description: 'Node.js 的包管理器，全球最大的软件注册表。',
        tag: '包管理'
      },
      {
        name: 'Yarn',
        link: 'https://yarnpkg.com/',
        description: '快速、可靠、安全的依赖管理工具，npm 的替代品。',
        tag: '包管理'
      },
      {
        name: 'pnpm',
        link: 'https://pnpm.io/zh/',
        description: '速度快、节省磁盘空间的包管理器。',
        tag: '推荐'
      }
    ]
  },
  {
    title: '🌐 Web 框架',
    items: [
      {
        name: 'Express',
        link: 'https://expressjs.com/',
        description: '基于 Node.js 的最小化灵活 Web 应用框架。',
        tag: '经典'
      },
      {
        name: 'Koa',
        link: 'https://koajs.com/',
        description: '由 Express 原班人马打造的下一代 Web 框架。',
        tag: '轻量'
      },
      {
        name: 'NestJS',
        link: 'https://nestjs.com/',
        description: '用于构建高效、可扩展的 Node.js 服务器端应用程序的框架。',
        tag: '推荐'
      },
      {
        name: 'Fastify',
        link: 'https://fastify.dev/',
        description: '专注于提供最佳开发者体验的高性能 Web 框架。',
        tag: '高性能'
      },
      {
        name: 'Egg.js',
        link: 'https://eggjs.org/zh-CN/',
        description: '为企业级框架和应用而生，约定优于配置。',
        tag: '企业级'
      }
    ]
  },
  {
    title: '🗄️ 数据库',
    items: [
      {
        name: 'MongoDB',
        link: 'https://www.mongodb.com/zh-cn',
        description: '领先的现代通用数据库平台，NoSQL 文档数据库。',
        tag: 'NoSQL'
      },
      {
        name: 'MySQL',
        link: 'https://www.mysql.com/',
        description: '全球最流行的开源关系型数据库管理系统。',
        tag: '关系型'
      },
      {
        name: 'PostgreSQL',
        link: 'https://www.postgresql.org/',
        description: '世界上最先进的开源关系型数据库。',
        tag: '推荐'
      },
      {
        name: 'Redis',
        link: 'https://redis.io/',
        description: '开源的内存数据结构存储，用作数据库、缓存和消息代理。',
        tag: '缓存'
      },
      {
        name: 'Prisma',
        link: 'https://www.prisma.io/',
        description: '下一代 ORM，让数据库访问变得简单。',
        tag: 'ORM'
      },
      {
        name: 'TypeORM',
        link: 'https://typeorm.io/',
        description: '支持 TypeScript 和 JavaScript 的 ORM 框架。',
        tag: 'ORM'
      }
    ]
  },
  {
    title: '🔧 API 工具',
    items: [
      {
        name: 'Postman',
        link: 'https://www.postman.com/',
        description: 'API 开发协作平台，用于测试、文档化和监控 API。',
        tag: '推荐'
      },
      {
        name: 'Swagger',
        link: 'https://swagger.io/',
        description: '强大的 API 文档生成和测试工具。',
        tag: '文档'
      },
      {
        name: 'GraphQL',
        link: 'https://graphql.cn/',
        description: 'API 查询语言，为现有数据提供完整描述。',
        tag: '查询语言'
      },
      {
        name: 'tRPC',
        link: 'https://trpc.io/',
        description: '端到端类型安全的 API 开发工具。',
        tag: '类型安全'
      }
    ]
  },
  {
    title: '🤖 后端 AI 工具',
    items: [
      {
        name: 'GitHub Copilot',
        link: 'https://github.com/features/copilot',
        description: 'AI 编程助手，支持后端代码生成和补全。',
        tag: '付费'
      },
      {
        name: 'Cursor',
        link: 'https://www.cursor.com/',
        description: 'AI 优先的代码编辑器，支持后端开发。',
        tag: '编辑器'
      },
      {
        name: 'Amazon CodeWhisperer',
        link: 'https://aws.amazon.com/codewhisperer/',
        description: 'AWS AI 编程助手，支持多种后端语言。',
        tag: 'AWS'
      },
      {
        name: 'Tabnine',
        link: 'https://www.tabnine.com/',
        description: 'AI 代码补全工具，支持后端开发。',
        tag: '补全'
      }
    ]
  },
  {
    title: '📦 微服务与架构',
    items: [
      {
        name: 'Docker',
        link: 'https://www.docker.com/',
        description: '容器化平台，简化应用的部署和管理。',
        tag: '容器'
      },
      {
        name: 'Kubernetes',
        link: 'https://kubernetes.io/zh-cn/',
        description: '开源的容器编排系统，自动化部署、扩展和管理。',
        tag: '编排'
      },
      {
        name: 'gRPC',
        link: 'https://grpc.io/',
        description: '高性能、开源的通用 RPC 框架。',
        tag: 'RPC'
      },
      {
        name: 'RabbitMQ',
        link: 'https://www.rabbitmq.com/',
        description: '广泛使用的开源消息代理和队列服务器。',
        tag: '消息队列'
      },
      {
        name: 'Apache Kafka',
        link: 'https://kafka.apache.org/',
        description: '分布式流处理平台，高吞吐量消息系统。',
        tag: '流处理'
      }
    ]
  },
  {
    title: '🔐 认证与安全',
    items: [
      {
        name: 'JWT',
        link: 'https://jwt.io/',
        description: 'JSON Web Token，开放标准用于安全传输信息。',
        tag: '认证'
      },
      {
        name: 'OAuth 2.0',
        link: 'https://oauth.net/2/',
        description: '授权框架，允许第三方应用有限访问用户资源。',
        tag: '授权'
      },
      {
        name: 'Passport.js',
        link: 'http://www.passportjs.org/',
        description: 'Node.js 的身份验证中间件，支持多种策略。',
        tag: '中间件'
      },
      {
        name: 'Helmet',
        link: 'https://helmetjs.github.io/',
        description: '通过设置 HTTP 头来保护 Express 应用。',
        tag: '安全'
      }
    ]
  },
  {
    title: '🧪 测试工具',
    items: [
      {
        name: 'Jest',
        link: 'https://jestjs.io/',
        description: 'JavaScript 测试框架，专注于简洁性。',
        tag: '推荐'
      },
      {
        name: 'Mocha',
        link: 'https://mochajs.org/',
        description: '功能丰富的 JavaScript 测试框架。',
        tag: '经典'
      },
      {
        name: 'Supertest',
        link: 'https://github.com/ladjs/supertest',
        description: 'HTTP 断言库，用于测试 Node.js HTTP 服务器。',
        tag: 'HTTP测试'
      },
      {
        name: 'Artillery',
        link: 'https://www.artillery.io/',
        description: '现代化的负载测试工具，简单易用。',
        tag: '压力测试'
      }
    ]
  },
  {
    title: '📊 监控与日志',
    items: [
      {
        name: 'Prometheus',
        link: 'https://prometheus.io/',
        description: '开源的系统监控和警报工具包。',
        tag: '监控'
      },
      {
        name: 'Grafana',
        link: 'https://grafana.com/',
        description: '开源的可观测性平台，可视化指标数据。',
        tag: '可视化'
      },
      {
        name: 'Winston',
        link: 'https://github.com/winstonjs/winston',
        description: 'Node.js 的多传输异步日志库。',
        tag: '日志'
      },
      {
        name: 'Sentry',
        link: 'https://sentry.io/',
        description: '错误跟踪和性能监控平台。',
        tag: '错误追踪'
      }
    ]
  },
  {
    title: '📚 学习资源',
    items: [
      {
        name: 'Node.js Best Practices',
        link: 'https://github.com/goldbergyoni/nodebestpractices',
        description: 'Node.js 最佳实践集合，持续更新。',
        tag: '最佳实践'
      },
      {
        name: 'MDN Node.js',
        link: 'https://developer.mozilla.org/zh-CN/docs/Learn/Server-side/Express_Nodejs',
        description: 'MDN 提供的 Node.js 和 Express 教程。',
        tag: '教程'
      },
      {
        name: 'FreeCodeCamp',
        link: 'https://www.freecodecamp.org/',
        description: '免费的学习编程平台，包含后端课程。',
        tag: '免费'
      },
      {
        name: 'Stack Overflow',
        link: 'https://stackoverflow.com/',
        description: '程序员问答社区，解决后端问题。',
        tag: '问答'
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
    '高性能': 'volcano',
    '教程': 'geekblue',
    '企业级': 'red'
  }
  return colorMap[tag] || 'default'
}
</script>

<style scoped>
.backend-tools {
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