<template>
  <div class="novel-editing-tools">
    <a-page-header
      title="小说编辑工具指南"
      sub-title="网络文学创作与编辑专业工具集合"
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
        description="点击卡片标题即可跳转到对应官方网站或文档。建议收藏此页面作为小说创作和编辑工作的参考手册。"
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
    title: '✍️ 写作软件',
    items: [
      {
        name: 'Scrivener',
        link: 'https://www.literatureandlatte.com/scrivener/overview',
        description: '专业长篇写作软件，支持大纲管理、章节重组、研究资料整理，适合小说创作。',
        tag: '专业写作'
      },
      {
        name: 'Ulysses',
        link: 'https://ulysses.app/',
        description: 'Mac/iOS 平台的专业写作应用，Markdown 支持，云端同步，界面简洁。',
        tag: 'Mac专属'
      },
      {
        name: '纯纯写作',
        link: 'https://www.chunchunwriter.com/',
        description: '国产手机写作 APP，防丢失功能强大，适合移动端随时随地创作。',
        tag: '移动端'
      },
      {
        name: ' Effie',
        link: 'https://www.effie.co/',
        description: '沉浸式写作工具，极简设计，支持思维导图和文章混排。',
        tag: '极简主义'
      },
      {
        name: 'Typora',
        link: 'https://typora.io/',
        description: '所见即所得的 Markdown 编辑器，轻量级，适合快速记录灵感。',
        tag: 'Markdown'
      },
      {
        name: 'Notion',
        link: 'https://www.notion.so/',
        description: '全能工作空间，可搭建人物档案、世界观设定、剧情大纲数据库。',
        tag: '知识库'
      }
    ]
  },
  {
    title: '📚 网文平台',
    items: [
      {
        name: '起点中文网作家后台',
        link: 'https://writer.qidian.com/',
        description: '国内最大网文平台，提供作品管理、数据分析和读者互动功能。',
        tag: '主流平台'
      },
      {
        name: '晋江文学城',
        link: 'https://www.jjwxc.net/',
        description: '女性向小说主要阵地，言情、纯爱、衍生作品聚集地。',
        tag: '女频'
      },
      {
        name: '番茄小说作家版',
        link: 'https://fanqienovel.com/',
        description: '字节旗下免费小说平台，流量大，算法推荐机制独特。',
        tag: '免费阅读'
      },
      {
        name: '七猫中文网',
        link: 'https://www.qimao.com/',
        description: '主打免费阅读模式，适合新媒体风、快节奏爽文。',
        tag: '新媒体'
      },
      {
        name: '纵横中文网',
        link: 'http://book.zongheng.com/',
        description: '老牌玄幻奇幻平台，大神云集，适合传统玄幻创作。',
        tag: '玄幻'
      }
    ]
  },
  {
    title: '🧠 灵感与素材',
    items: [
      {
        name: 'Pinterest',
        link: 'https://www.pinterest.com/',
        description: '图片灵感收集平台，建立角色形象、场景氛围、服装道具 moodboard。',
        tag: '视觉灵感'
      },
      {
        name: '知乎',
        link: 'https://www.zhihu.com/',
        description: '专业知识问答社区，查询行业细节、职业背景、历史考据等素材。',
        tag: '知识查询'
      },
      {
        name: '国家地理',
        link: 'https://www.nationalgeographic.com/',
        description: '地理、生物、文化素材库，为异世界设定和冒险故事提供科学依据。',
        tag: '科普素材'
      },
      {
        name: 'WikiHow',
        link: 'https://zh.wikihow.com/',
        description: '生活技能指南，学习如何描写具体动作、工艺流程、日常操作。',
        tag: '细节描写'
      },
      {
        name: '名言通',
        link: 'https://www.mingyantong.com/',
        description: '名言警句数据库，用于章节引言、角色台词点缀。',
        tag: '金句库'
      }
    ]
  },
  {
    title: '🗺️ 世界观构建',
    items: [
      {
        name: 'World Anvil',
        link: 'https://www.worldanvil.com/',
        description: '专业的世界构建平台，管理地图、历史、种族、魔法系统等设定。',
        tag: '世界构建'
      },
      {
        name: 'Campfire Blaze',
        link: 'https://campfireblaze.com/',
        description: '故事规划工具，包含地图制作、时间线、角色关系图等功能。',
        tag: '故事规划'
      },
      {
        name: 'Inkarnate',
        link: 'https://inkarnate.com/',
        description: '在线奇幻地图制作工具，绘制大陆、城市、地下城地图。',
        tag: '地图制作'
      },
      {
        name: 'Artbreeder',
        link: 'https://www.artbreeder.com/',
        description: 'AI 图像生成工具，辅助设计角色外貌、怪物形象、场景概念图。',
        tag: 'AI绘图'
      },
      {
        name: 'Obsidian',
        link: 'https://obsidian.md/',
        description: '双向链接笔记软件，构建复杂的设定维基，关联人物、地点、事件。',
        tag: '知识图谱'
      }
    ]
  },
  {
    title: '🔍 校对与润色',
    items: [
      {
        name: 'Grammarly',
        link: 'https://www.grammarly.com/',
        description: '英文语法检查工具，适合翻译作品或英文写作。',
        tag: '英文校对'
      },
      {
        name: '秘塔写作猫',
        link: 'https://xiezuocat.com/',
        description: '中文 AI 写作助手，检查错别字、语病，提供改写建议。',
        tag: '中文校对'
      },
      {
        name: '汉典',
        link: 'https://www.zdic.net/',
        description: '权威汉字字典，查询生僻字读音、释义、典故，避免用词错误。',
        tag: '字典'
      },
      {
        name: '成语大全',
        link: 'http://chengyu.t086.com/',
        description: '成语查询工具，丰富文笔，提升语言表现力。',
        tag: '成语'
      },
      {
        name: '押韵助手',
        link: 'https://www.yayun.org/',
        description: '诗词押韵查询，适合古风小说中的诗词歌赋创作。',
        tag: '诗词'
      }
    ]
  },
  {
    title: '📊 数据分析',
    items: [
      {
        name: '龙空论坛',
        link: 'https://www.lkong.com/',
        description: '网文作者交流社区，了解市场风向、签约行情、避坑指南。',
        tag: '行业交流'
      },
      {
        name: '优书',
        link: 'https://www.yousuu.com/',
        description: '小说评分推荐平台，分析热门作品特点、读者喜好、毒点雷点。',
        tag: '市场分析'
      },
      {
        name: '百度指数',
        link: 'https://index.baidu.com/',
        description: '关键词搜索趋势分析，判断题材热度、角色名吸引力。',
        tag: '热度分析'
      },
      {
        name: '新榜',
        link: 'https://www.newrank.cn/',
        description: '新媒体内容数据平台，分析爆款文章结构和标题技巧。',
        tag: '新媒体'
      }
    ]
  },
  {
    title: '🎨 封面与设计',
    items: [
      {
        name: 'Canva 可画',
        link: 'https://www.canva.cn/',
        description: '在线平面设计工具，提供大量小说封面模板，操作简单。',
        tag: '封面设计'
      },
      {
        name: 'Photoshop',
        link: 'https://www.adobe.com/products/photoshop.html',
        description: '专业图像处理软件，精细制作封面、宣传海报。',
        tag: '专业设计'
      },
      {
        name: 'Midjourney',
        link: 'https://www.midjourney.com/',
        description: 'AI 绘画工具，生成高质量封面插图、角色立绘。',
        tag: 'AI绘画'
      },
      {
        name: '创客贴',
        link: 'https://www.chuangkit.com/',
        description: '国产在线设计平台，本土化素材多，适合快速出图。',
        tag: '快速设计'
      }
    ]
  },
  {
    title: '👥 读者互动',
    items: [
      {
        name: '微博',
        link: 'https://weibo.com/',
        description: '作者个人品牌建设，发布番外、日常、抽奖活动，维持粉丝粘性。',
        tag: '社交媒体'
      },
      {
        name: 'Lofter',
        link: 'https://www.lofter.com/',
        description: '轻博客社区，适合发布同人作品、短篇故事、图文混排。',
        tag: '同人社区'
      },
      {
        name: ' Discord',
        link: 'https://discord.com/',
        description: '社群聊天工具，建立读者群，进行实时互动和反馈收集。',
        tag: '社群运营'
      },
      {
        name: '知识星球',
        link: 'https://zsxq.com/',
        description: '付费社群平台，提供VIP章节、独家番外、写作指导。',
        tag: '付费社群'
      }
    ]
  },
  {
    title: '🎓 学习与提升',
    items: [
      {
        name: '《故事》罗伯特·麦基',
        link: 'https://book.douban.com/subject/1434667/',
        description: '编剧圣经，深入讲解故事原理、结构、冲突，适用于小说创作。',
        tag: '经典理论'
      },
      {
        name: '《救猫咪》',
        link: 'https://book.douban.com/subject/3343957/',
        description: '好莱坞电影编剧法则，提供实用的情节节奏和套路模板。',
        tag: '编剧技巧'
      },
      {
        name: '《创意写作系列》',
        link: 'https://book.douban.com/series/2253',
        description: '中国人民大学出版社系列书籍，系统学习小说各要素写法。',
        tag: '系统教材'
      },
      {
        name: 'B站写作教程',
        link: 'https://www.bilibili.com/',
        description: '大量 UP 主分享网文写作技巧、黄金三章写法、爽点设置。',
        tag: '视频教程'
      },
      {
        name: '豆瓣读书',
        link: 'https://book.douban.com/',
        description: '高分书单推荐，分析经典作品结构和叙事手法。',
        tag: '阅读积累'
      }
    ]
  },
  {
    title: '⚖️ 版权与法律',
    items: [
      {
        name: '中国版权保护中心',
        link: 'http://www.ccopyright.com.cn/',
        description: '官方版权登记机构，保护作品知识产权。',
        tag: '版权登记'
      },
      {
        name: '可信时间戳',
        link: 'https://www.tsa.cn/',
        description: '电子证据固化服务，证明作品创作时间和内容完整性。',
        tag: '电子存证'
      },
      {
        name: '合同法范本',
        link: 'https://www.gov.cn/',
        description: '了解标准出版合同、授权合同条款，避免签约陷阱。',
        tag: '法律咨询'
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
    '专业写作': 'blue',
    '推荐': 'green',
    '免费': 'cyan',
    '付费': 'orange',
    '经典': 'purple',
    'AI绘画': 'magenta',
    '教程': 'geekblue',
    '主流平台': 'red',
    '市场分析': 'volcano'
  }
  return colorMap[tag] || 'default'
}
</script>

<style scoped>
.novel-editing-tools {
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