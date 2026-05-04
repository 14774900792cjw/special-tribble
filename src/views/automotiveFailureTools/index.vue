<template>
  <div class="automotive-failure-tools">
    <a-page-header
      title="车企失效分析师工具指南"
      sub-title="汽车失效分析专业工具和资源集合"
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
        description="点击卡片标题即可跳转到对应官方网站或文档。建议收藏此页面作为失效分析工作的参考手册。"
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
    title: '🔬 材料分析工具',
    items: [
      {
        name: '扫描电子显微镜 (SEM)',
        link: 'https://www.zeiss.com/microscopy/zh/products/sem.html',
        description: '用于观察材料微观形貌、断口分析、成分分布等，是失效分析的核心设备。',
        tag: '核心设备'
      },
      {
        name: '能谱仪 (EDS/EDX)',
        link: 'https://www.oxford-instruments.com/products/microanalysis/x-ray-microanalysis',
        description: '配合 SEM 使用，进行元素定性和定量分析，识别异物和腐蚀产物。',
        tag: '成分分析'
      },
      {
        name: 'X射线衍射仪 (XRD)',
        link: 'https://www.bruker.com/en/products-and-solutions/diffractometers-and-x-ray-microscopes/xrd-systems.html',
        description: '分析材料晶体结构、物相组成、残余应力等。',
        tag: '结构分析'
      },
      {
        name: '傅里叶变换红外光谱 (FTIR)',
        link: 'https://www.perkinelmer.com/category/ft-ir-spectrometers',
        description: '分析高分子材料、有机物、涂层、密封件等的化学结构。',
        tag: '有机分析'
      },
      {
        name: '金相显微镜',
        link: 'https://www.leica-microsystems.com/products/light-microscopes/industrial-materials/',
        description: '观察金属材料的显微组织、晶粒度、夹杂物、热处理效果等。',
        tag: '组织观察'
      }
    ]
  },
  {
    title: '🧪 力学性能测试',
    items: [
      {
        name: '万能材料试验机',
        link: 'https://www.instron.com/zh-cn/products/testing-systems/universal-testing-systems/',
        description: '测试材料的拉伸、压缩、弯曲、剪切等力学性能。',
        tag: '力学测试'
      },
      {
        name: '硬度计',
        link: 'https://www.wilsonhardness.com/',
        description: '测量材料硬度（布氏、洛氏、维氏），评估热处理效果和材料强度。',
        tag: '硬度测试'
      },
      {
        name: '冲击试验机',
        link: 'https://www.zwickroell.com/impact-testing/',
        description: '测试材料的冲击韧性，评估低温脆性和抗冲击能力。',
        tag: '韧性测试'
      },
      {
        name: '疲劳试验机',
        link: 'https://www.mts.com/systems/test/axial-torsion/',
        description: '模拟循环载荷，测试零部件的疲劳寿命和裂纹扩展行为。',
        tag: '疲劳测试'
      },
      {
        name: '断裂韧性测试仪',
        link: 'https://www.atslab.com/testing/fracture-toughness-testing/',
        description: '测量材料的断裂韧性 KIC，评估抗裂纹扩展能力。',
        tag: '断裂分析'
      }
    ]
  },
  {
    title: '🔍 无损检测技术',
    items: [
      {
        name: '超声波检测 (UT)',
        link: 'https://www.olympus-ims.com/zh/ndt/ultrasonic-testing/',
        description: '检测内部缺陷（裂纹、气孔、夹杂），适用于厚壁件和焊接接头。',
        tag: '内部检测'
      },
      {
        name: '射线检测 (RT)',
        link: 'https://www.geinspectiontechnologies.com/cn/products/radiography-and-ct/',
        description: 'X射线或γ射线检测内部缺陷，可生成二维或三维图像。',
        tag: '成像检测'
      },
      {
        name: '磁粉检测 (MT)',
        link: 'https://www.magnaflux.com/',
        description: '检测铁磁性材料表面和近表面缺陷，灵敏度高。',
        tag: '表面检测'
      },
      {
        name: '渗透检测 (PT)',
        link: 'https://www.chemetall.com/penetrant-testing',
        description: '检测非多孔性材料表面开口缺陷，操作简单成本低。',
        tag: '表面检测'
      },
      {
        name: '涡流检测 (ET)',
        link: 'https://www.zetec.com/eddy-current-testing/',
        description: '检测导电材料表面和近表面缺陷，适合管材和薄壁件。',
        tag: '导电材料'
      }
    ]
  },
  {
    title: '📊 数据分析软件',
    items: [
      {
        name: 'ANSYS',
        link: 'https://www.ansys.com/',
        description: '有限元分析软件，进行应力、热、流体等多物理场仿真。',
        tag: 'CAE仿真'
      },
      {
        name: 'Abaqus',
        link: 'https://www.3ds.com/products-services/simulia/products/abaqus/',
        description: '强大的非线性有限元分析软件，适合复杂接触和大变形问题。',
        tag: '非线性分析'
      },
      {
        name: 'MATLAB',
        link: 'https://www.mathworks.com/products/matlab.html',
        description: '数据处理、统计分析、信号处理、算法开发的专业工具。',
        tag: '数据分析'
      },
      {
        name: 'Minitab',
        link: 'https://www.minitab.com/',
        description: '统计过程控制 (SPC)、实验设计 (DOE)、质量分析工具。',
        tag: '统计分析'
      },
      {
        name: 'ImageJ',
        link: 'https://imagej.net/',
        description: '开源图像处理软件，用于金相组织定量分析、颗粒尺寸统计等。',
        tag: '图像处理'
      }
    ]
  },
  {
    title: '🚗 汽车零部件专用',
    items: [
      {
        name: '盐雾试验箱',
        link: 'https://www.q-lab.com/products/chambers/salt-spray-chambers',
        description: '模拟海洋环境，测试零部件的耐腐蚀性能和涂层质量。',
        tag: '腐蚀测试'
      },
      {
        name: '高低温试验箱',
        link: 'https://www.espec.com/products/environmental-test-chambers/',
        description: '测试零部件在极端温度下的性能和可靠性。',
        tag: '环境测试'
      },
      {
        name: '振动试验台',
        link: 'https://www.modalshop.com/rental/vibration-testing',
        description: '模拟车辆行驶中的振动环境，测试零部件的抗震性能。',
        tag: '振动测试'
      },
      {
        name: '三坐标测量机 (CMM)',
        link: 'https://www.hexagonmi.com/products/coordinate-measuring-machines',
        description: '高精度尺寸测量，检测零部件几何公差和装配精度。',
        tag: '尺寸测量'
      },
      {
        name: '光谱仪 (OES)',
        link: 'https://www.hitachi-hightech.com/global/en/products/analytical-systems/optical-emission-spectrometers/',
        description: '快速准确分析金属材料化学成分，用于材质鉴定。',
        tag: '成分分析'
      }
    ]
  },
  {
    title: '📋 标准与规范',
    items: [
      {
        name: 'ISO 标准库',
        link: 'https://www.iso.org/standards.html',
        description: '国际标准化组织发布的汽车行业相关标准，如 ISO 9001、IATF 16949。',
        tag: '国际标准'
      },
      {
        name: 'ASTM 标准',
        link: 'https://www.astm.org/',
        description: '美国材料与试验协会标准，涵盖材料测试方法和失效分析程序。',
        tag: '测试标准'
      },
      {
        name: 'SAE 标准',
        link: 'https://www.sae.org/standards/',
        description: '美国汽车工程师学会标准，专门针对汽车行业的技术规范。',
        tag: '汽车标准'
      },
      {
        name: 'GB 国家标准',
        link: 'http://www.gb688.cn/bzgk/gb/index',
        description: '中国国家标准，包括汽车强制性标准和推荐性标准。',
        tag: '国内标准'
      },
      {
        name: 'VDA 标准',
        link: 'https://www.vda-qmc.de/',
        description: '德国汽车工业协会标准，欧洲汽车行业广泛采用的质量体系标准。',
        tag: '德国标准'
      }
    ]
  },
  {
    title: '🎓 学习与认证',
    items: [
      {
        name: 'ASM 失效分析手册',
        link: 'https://www.asminternational.org/failure-analysis/',
        description: '美国金属学会出版的失效分析权威参考书，案例丰富。',
        tag: '专业书籍'
      },
      {
        name: 'CMSE 认证',
        link: 'https://www.tuv.com/automotive/certified-manufacturing-specialist.html',
        description: ' TÜV 认证的制造专家资格，提升失效分析专业能力。',
        tag: '专业认证'
      },
      {
        name: '六西格玛绿带/黑带',
        link: 'https://asq.org/cert/six-sigma-green-belt',
        description: '质量管理方法论，用于系统性解决失效问题和持续改进。',
        tag: '质量方法'
      },
      {
        name: 'IATF 16949 内审员',
        link: 'https://www.iatfglobaloversight.org/',
        description: '汽车行业质量管理体系标准，失效分析是核心要求之一。',
        tag: '体系认证'
      },
      {
        name: '失效分析案例库',
        link: 'https://www.failure-analysis.com/',
        description: '收集各类工业失效案例，提供分析思路和解决方案参考。',
        tag: '案例学习'
      }
    ]
  },
  {
    title: '🛠️ 现场调查工具',
    items: [
      {
        name: '便携式硬度计',
        link: 'https://www.proceq.com/hardness-testers/',
        description: '现场快速测量硬度，无需取样，适合大型零部件检测。',
        tag: '便携设备'
      },
      {
        name: '内窥镜',
        link: 'https://www.olympus-ims.com/zh/videoscopes-industrial/',
        description: '检查发动机内部、管道、空腔等难以触及部位的缺陷。',
        tag: '内部检查'
      },
      {
        name: '粗糙度仪',
        link: 'https://www.mitutoyo.com/products/section/3/17/',
        description: '测量表面粗糙度，评估加工质量和磨损程度。',
        tag: '表面质量'
      },
      {
        name: '涂层测厚仪',
        link: 'https://www.elcometer.com/coating-thickness-gauges',
        description: '测量油漆、电镀、阳极氧化等涂层厚度。',
        tag: '涂层检测'
      },
      {
        name: '红外热像仪',
        link: 'https://www.flir.com/products/professional-thermal-cameras/',
        description: '检测电气系统过热、摩擦发热、保温层缺陷等。',
        tag: '温度检测'
      }
    ]
  },
  {
    title: '📝 报告与文档',
    items: [
      {
        name: '8D 报告模板',
        link: 'https://asq.org/quality-resources/eight-disciplines-8d',
        description: '汽车行业标准的问题解决流程，系统化记录失效分析和纠正措施。',
        tag: '问题解决方法'
      },
      {
        name: 'FMEA 分析工具',
        link: 'https://www.reliabilityweb.com/fmea/',
        description: '失效模式与影响分析，预防性识别潜在失效风险。',
        tag: '风险分析'
      },
      {
        name: '鱼骨图工具',
        link: 'https://www.mindtools.com/aovzpbq/fishbone-diagram',
        description: '因果分析工具，系统化梳理失效原因的人、机、料、法、环因素。',
        tag: '原因分析'
      },
      {
        name: '5 Why 分析法',
        link: 'https://www.mindtools.com/a8wv2zp/5-whys',
        description: '通过连续追问找到根本原因，简单有效的根因分析工具。',
        tag: '根因分析'
      },
      {
        name: 'FTA 故障树分析',
        link: 'https://www.reliabilityweb.com/fault_tree_analysis/',
        description: '自上而下的逻辑分析方法，量化评估系统失效概率。',
        tag: '系统分析'
      }
    ]
  },
  {
    title: '🌐 行业资源',
    items: [
      {
        name: '中国汽车工程学会',
        link: 'https://www.sae-china.org/',
        description: '中国汽车行业权威学术组织，提供技术交流和标准制定平台。',
        tag: '行业协会'
      },
      {
        name: '汽车之家技术频道',
        link: 'https://www.autohome.com.cn/tech/',
        description: '汽车技术资讯和案例分析，了解行业最新动态。',
        tag: '行业资讯'
      },
      {
        name: 'Engineering Village',
        link: 'https://www.engineeringvillage.com/',
        description: '工程技术文献数据库，检索失效分析相关论文和技术报告。',
        tag: '文献检索'
      },
      {
        name: 'ResearchGate',
        link: 'https://www.researchgate.net/',
        description: '科研人员交流平台，获取最新失效分析研究成果。',
        tag: '学术交流'
      },
      {
        name: 'LinkedIn 失效分析群组',
        link: 'https://www.linkedin.com/groups/',
        description: '全球失效分析专业人士社区，分享经验和最佳实践。',
        tag: '专业社群'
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
    '核心设备': 'red',
    '推荐': 'green',
    '免费': 'cyan',
    '付费': 'orange',
    '经典': 'purple',
    '高性能': 'volcano',
    '教程': 'geekblue',
    '企业级': 'magenta',
    '国际标准': 'blue',
    '专业认证': 'gold'
  }
  return colorMap[tag] || 'default'
}
</script>

<style scoped>
.automotive-failure-tools {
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