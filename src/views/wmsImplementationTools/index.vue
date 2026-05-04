<template>
  <div class="wms-implementation-tools">
    <a-page-header
      title="WMS 实施工具指南"
      sub-title="仓库管理系统实施专业工具和资源集合"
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
        description="点击卡片标题即可跳转到对应官方网站或文档。建议收藏此页面作为 WMS 实施工作的参考手册。"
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
    title: '📦 WMS 系统平台',
    items: [
      {
        name: 'SAP EWM',
        link: 'https://www.sap.com/products/supply-chain-management/extended-warehouse-management.html',
        description: 'SAP 扩展仓库管理模块，功能强大，适合大型企业和复杂仓储场景。',
        tag: '企业级'
      },
      {
        name: 'Oracle WMS',
        link: 'https://www.oracle.com/scm/logistics/warehouse-management/',
        description: 'Oracle 仓库管理系统，集成度高，支持自动化和智能化仓储。',
        tag: '企业级'
      },
      {
        name: 'Blue Yonder WMS',
        link: 'https://blueyonder.com/solutions/supply-chain-planning/warehouse-management',
        description: '前 JDA WMS，行业领先，支持 AI 驱动的仓储优化。',
        tag: '行业领先'
      },
      {
        name: 'Manhattan WMS',
        link: 'https://www.manhattan.com/products/warehouse-management',
        description: '曼哈顿联合仓库管理系统，灵活性强，适合多行业应用。',
        tag: '灵活性高'
      },
      {
        name: 'Infor WMS',
        link: 'https://www.infor.com/products/supply-chain/warehouse-management',
        description: 'Infor 仓库管理解决方案，云端部署，易于实施和维护。',
        tag: '云端'
      },
      {
        name: '富勒 WMS',
        link: 'http://www.fluxware.cn/',
        description: '国内领先的 WMS 厂商，本土化服务好，性价比高。',
        tag: '国产'
      }
    ]
  },
  {
    title: '🔧 项目实施工具',
    items: [
      {
        name: 'Microsoft Project',
        link: 'https://www.microsoft.com/zh-cn/microsoft-365/project-management-software',
        description: '项目管理工具，制定 WMS 实施计划、跟踪进度、管理资源。',
        tag: '项目管理'
      },
      {
        name: 'Jira',
        link: 'https://www.atlassian.com/software/jira',
        description: '敏捷项目管理工具，跟踪实施任务、问题和需求。',
        tag: '敏捷管理'
      },
      {
        name: 'Visio',
        link: 'https://www.microsoft.com/zh-cn/microsoft-365/visio/flowchart-software',
        description: '流程图绘制工具，设计仓库布局、作业流程、系统集成架构。',
        tag: '流程设计'
      },
      {
        name: 'Lucidchart',
        link: 'https://www.lucidchart.com/',
        description: '在线图表工具，协作绘制业务流程图和数据流图。',
        tag: '在线协作'
      },
      {
        name: 'Confluence',
        link: 'https://www.atlassian.com/software/confluence',
        description: '知识库和文档协作工具，记录实施文档、会议纪要、操作手册。',
        tag: '文档管理'
      }
    ]
  },
  {
    title: '📊 数据分析与报表',
    items: [
      {
        name: 'Power BI',
        link: 'https://powerbi.microsoft.com/zh-cn/',
        description: '微软商业智能工具，制作 WMS 运营仪表板和 KPI 报表。',
        tag: 'BI工具'
      },
      {
        name: 'Tableau',
        link: 'https://www.tableau.com/zh-cn',
        description: '数据可视化平台，分析库存周转、作业效率、订单履行等指标。',
        tag: '数据可视化'
      },
      {
        name: 'Excel',
        link: 'https://www.microsoft.com/zh-cn/microsoft-365/excel',
        description: '电子表格工具，进行数据清洗、统计分析、模板设计。',
        tag: '基础工具'
      },
      {
        name: 'SQL Server',
        link: 'https://www.microsoft.com/zh-cn/sql-server/',
        description: '数据库管理系统，存储和查询 WMS 业务数据。',
        tag: '数据库'
      },
      {
        name: 'Python',
        link: 'https://www.python.org/',
        description: '编程语言，用于数据清洗、自动化脚本、自定义分析模型。',
        tag: '编程'
      }
    ]
  },
  {
    title: '🤖 自动化设备集成',
    items: [
      {
        name: 'RFID 技术',
        link: 'https://www.impinj.com/',
        description: '射频识别技术，实现货物自动识别和追踪，提高作业效率。',
        tag: '自动识别'
      },
      {
        name: '条码扫描器',
        link: 'https://www.zebra.com/us/en/products/scanners.html',
        description: '条码数据采集设备，WMS 最基础的输入工具。',
        tag: '数据采集'
      },
      {
        name: 'AGV 系统',
        link: 'https://www.kuka.com/zh-cn/products/mobile-robots',
        description: '自动导引车，实现仓库内物料自动搬运和配送。',
        tag: '自动化'
      },
      {
        name: '立体仓库 (AS/RS)',
        link: 'https://www.dematic.com/zh/solutions/automated-storage-and-retrieval-systems/',
        description: '自动化立体仓库系统，高密度存储，自动存取。',
        tag: '自动化存储'
      },
      {
        name: '输送线系统',
        link: 'https://www.honeywellintelligrated.com/products/conveyors',
        description: '自动化输送设备，连接各个作业区域，提高物流效率。',
        tag: '输送系统'
      },
      {
        name: 'WCS 仓库控制系统',
        link: 'https://www.swisslog.com/en-us/solutions/software/warehouse-control-system',
        description: '仓库控制系统，协调 WMS 与自动化设备的通信和控制。',
        tag: '控制系统'
      }
    ]
  },
  {
    title: '📋 流程与方法论',
    items: [
      {
        name: '精益仓储',
        link: 'https://www.lean.org/',
        description: '精益思想在仓储管理中的应用，消除浪费，提高效率。',
        tag: '方法论'
      },
      {
        name: '六西格玛',
        link: 'https://asq.org/six-sigma',
        description: '质量管理方法，减少仓储作业变异，提升服务质量。',
        tag: '质量改进'
      },
      {
        name: 'ABC 分类法',
        link: 'https://www.investopedia.com/terms/a/abc-analysis.asp',
        description: '库存分类管理方法，根据价值和周转率优化库存策略。',
        tag: '库存管理'
      },
      {
        name: '先进先出 (FIFO)',
        link: 'https://www.investopedia.com/terms/f/fifo.asp',
        description: '库存出库策略，确保先入库的货物先出库，适用于保质期商品。',
        tag: '出库策略'
      },
      {
        name: '波次拣选',
        link: 'https://www.mhi.org/resources/definitions/warehouse-operations/wave-picking',
        description: '将多个订单合并为一个波次进行拣选，提高拣货效率。',
        tag: '拣选策略'
      }
    ]
  },
  {
    title: '🔌 系统集成',
    items: [
      {
        name: 'ERP 系统接口',
        link: 'https://www.sap.com/products/erp.html',
        description: '与企业资源计划系统集成，同步采购、销售、生产数据。',
        tag: 'ERP集成'
      },
      {
        name: 'TMS 运输管理',
        link: 'https://www.oracle.com/scm/logistics/transportation-management/',
        description: '与运输管理系统集成，实现仓配一体化管理。',
        tag: 'TMS集成'
      },
      {
        name: 'OMS 订单管理',
        link: 'https://www.salesforce.com/products/commerce-cloud/order-management/',
        description: '与订单管理系统集成，实时接收和处理客户订单。',
        tag: 'OMS集成'
      },
      {
        name: 'API 网关',
        link: 'https://aws.amazon.com/api-gateway/',
        description: 'API 管理平台，实现 WMS 与其他系统的标准化接口对接。',
        tag: '接口管理'
      },
      {
        name: 'EDI 电子数据交换',
        link: 'https://www.edifecs.com/',
        description: '电子数据交换标准，与供应商和客户进行结构化数据交换。',
        tag: '数据交换'
      }
    ]
  },
  {
    title: '📱 移动终端应用',
    items: [
      {
        name: 'PDA 手持终端',
        link: 'https://www.zebra.com/us/en/products/mobile-computers/handheld.html',
        description: '工业级手持数据采集设备，支持收货、上架、拣选、盘点等作业。',
        tag: '移动设备'
      },
      {
        name: 'Android WMS APP',
        link: 'https://developer.android.com/',
        description: '基于 Android 开发的 WMS 移动应用，灵活定制功能。',
        tag: '移动应用'
      },
      {
        name: '微信小程序',
        link: 'https://developers.weixin.qq.com/miniprogram/',
        description: '轻量级移动应用，适合简单的仓库查询和审批功能。',
        tag: '小程序'
      },
      {
        name: '语音拣选系统',
        link: 'https://www.vocollect.com/',
        description: '语音引导拣选，解放双手，提高拣货准确性和效率。',
        tag: '语音技术'
      }
    ]
  },
  {
    title: '🎓 培训与认证',
    items: [
      {
        name: 'APICS CPIM',
        link: 'https://www.ascm.org/cpim/',
        description: '生产和库存管理认证，涵盖仓储管理的核心知识体系。',
        tag: '专业认证'
      },
      {
        name: 'CSCP 供应链专业人士',
        link: 'https://www.ascm.org/cscp/',
        description: '注册供应链专业人士认证，全面了解供应链管理。',
        tag: '供应链认证'
      },
      {
        name: 'WMS 厂商认证',
        link: 'https://training.sap.com/',
        description: '各 WMS 厂商提供的产品认证课程，如 SAP EWM 认证。',
        tag: '产品认证'
      },
      {
        name: '仓储管理师',
        link: 'https://www.chinawms.cn/',
        description: '国内仓储管理职业资格认证，提升专业能力。',
        tag: '国内认证'
      },
      {
        name: '在线学习平台',
        link: 'https://www.coursera.org/',
        description: 'Coursera、Udemy 等平台提供仓储管理和物流课程。',
        tag: '在线学习'
      }
    ]
  },
  {
    title: '📝 文档与模板',
    items: [
      {
        name: '需求调研表',
        link: 'https://www.smartsheet.com/requirements-gathering-template',
        description: 'WMS 实施前的业务需求收集模板，确保全面理解客户需求。',
        tag: '需求分析'
      },
      {
        name: '蓝图设计文档',
        link: 'https://www.template.net/business/project-templates/blueprint-template/',
        description: 'WMS 系统设计方案，包括流程、功能、接口等技术规格。',
        tag: '方案设计'
      },
      {
        name: '测试用例模板',
        link: 'https://www.qasymphony.com/test-case-template/',
        description: '系统测试用例设计模板，覆盖功能测试、性能测试、集成测试。',
        tag: '测试管理'
      },
      {
        name: '用户操作手册',
        link: 'https://www.helpjuice.com/blog/user-manual-template',
        description: '最终用户操作指南模板，图文并茂，便于培训和使用。',
        tag: '用户文档'
      },
      {
        name: '上线检查清单',
        link: 'https://www.projectmanager.com/templates/go-live-checklist',
        description: '系统上线前的检查项目清单，确保各项准备工作就绪。',
        tag: '上线管理'
      }
    ]
  },
  {
    title: '🌐 行业资源',
    items: [
      {
        name: 'MHI 美国物料搬运协会',
        link: 'https://www.mhi.org/',
        description: '全球领先的物流和供应链行业协会，提供行业标准和最佳实践。',
        tag: '行业协会'
      },
      {
        name: '中国物流与采购联合会',
        link: 'http://www.chinawuliu.com.cn/',
        description: '中国物流行业权威组织，发布行业报告和政策解读。',
        tag: '国内协会'
      },
      {
        name: 'Gartner 供应链研究',
        link: 'https://www.gartner.com/en/supply-chain',
        description: '权威 IT 咨询公司，提供 WMS 市场分析和选型建议。',
        tag: '市场研究'
      },
      {
        name: 'Logistics Management',
        link: 'https://www.logisticsmgmt.com/',
        description: '物流管理杂志，分享仓储技术和行业趋势。',
        tag: '行业资讯'
      },
      {
        name: 'Warehouse Education and Research Council',
        link: 'https://www.werc.org/',
        description: '仓库教育与研究委员会，推动仓储管理学术研究和教育。',
        tag: '学术研究'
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
    '企业级': 'red',
    '推荐': 'green',
    '免费': 'cyan',
    '付费': 'orange',
    '经典': 'purple',
    '高性能': 'volcano',
    '教程': 'geekblue',
    '国产': 'gold',
    '自动化': 'magenta',
    '专业认证': 'blue'
  }
  return colorMap[tag] || 'default'
}
</script>

<style scoped>
.wms-implementation-tools {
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