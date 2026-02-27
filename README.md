# Planner - 习惯记录微信小程序

一个功能完整的微信小程序，用于记录和统计日常习惯的完成情况。支持习惯管理、每日记录、数据统计等核心功能，帮助用户养成良好的生活习惯。

## ✨ 功能特性

### 🎯 习惯管理
- **习惯录入**: 添加、编辑、删除个人习惯
- **分类管理**: 支持健康、学习、工作、运动等8个预设分类
- **状态控制**: 启用/暂停习惯，灵活管理
- **智能筛选**: 按分类和状态筛选习惯列表

### 📅 习惯记录
- **日历视图**: 直观的月历界面，支持月份切换
- **一键记录**: 快速标记每日习惯完成情况
- **实时统计**: 显示当日完成率和进度
- **历史查看**: 查看任意日期的习惯记录

### 📊 数据统计
- **月度分析**: 查看每个习惯的月度完成率
- **连续天数**: 统计习惯的连续完成天数
- **整体概览**: 平均完成率、优秀习惯数量等总体数据
- **趋势分析**: 完成率等级标识（优秀/良好/一般/需改进）

## 🏗️ 项目架构

### 目录结构
```
├── app.js                          # 小程序入口文件
├── app.json                        # 小程序全局配置
├── app.wxss                        # 全局样式文件
├── sitemap.json                    # 站点地图配置
├── project.config.json             # 项目配置文件
├── pages/                          # 页面目录
│   ├── index/                      # 习惯录入页面
│   │   ├── index.js               # 页面逻辑
│   │   ├── index.wxml             # 页面结构
│   │   ├── index.wxss             # 页面样式
│   │   └── index.json             # 页面配置
│   ├── record/                     # 习惯记录页面
│   │   ├── record.js              # 日历记录逻辑
│   │   ├── record.wxml            # 日历界面
│   │   ├── record.wxss            # 记录页样式
│   │   └── record.json            # 页面配置
│   └── stats/                      # 统计分析页面
│       ├── stats.js               # 统计计算逻辑
│       ├── stats.wxml             # 统计界面
│       ├── stats.wxss             # 统计页样式
│       └── stats.json             # 页面配置
├── components/                     # 自定义组件
│   ├── habit-form/                # 习惯表单组件
│   │   ├── habit-form.js          # 表单逻辑
│   │   ├── habit-form.wxml        # 表单结构
│   │   ├── habit-form.wxss        # 表单样式
│   │   └── habit-form.json        # 组件配置
│   └── habit-card/                # 习惯卡片组件
│       ├── habit-card.js          # 卡片逻辑
│       ├── habit-card.wxml        # 卡片结构
│       ├── habit-card.wxss        # 卡片样式
│       └── habit-card.json        # 组件配置
├── utils/                          # 工具类库
│   ├── storage.js                 # 本地存储管理
│   ├── date.js                    # 日期处理工具
│   └── stats.js                   # 统计计算工具
├── package.json                    # 项目依赖配置
├── webpack.config.js               # Webpack配置
├── tailwind.config.js              # Tailwind CSS配置
└── tsconfig.json                   # TypeScript配置
```

### 技术栈
- **框架**: 微信小程序原生框架
- **语言**: JavaScript ES6+
- **存储**: 微信小程序本地存储API
- **UI**: 原生WXSS + 自定义组件
- **构建**: Webpack + Babel (用于开发环境)

## 📱 页面详解

### 1. 习惯录入页面 (`pages/index`)
**核心功能:**
- 习惯CRUD操作（增删改查）
- 多维度筛选（状态、分类）
- 批量管理操作

**主要特性:**
- 支持8个预设分类：健康、学习、工作、运动、阅读、社交、兴趣、其他
- 实时统计活跃/非活跃习惯数量
- 表单验证和错误提示
- 分类图标和颜色标识

### 2. 习惯记录页面 (`pages/record`)
**核心功能:**
- 月历视图日期选择
- 习惯完成状态切换
- 实时完成率统计

**主要特性:**
- 周一为起始的日历布局
- 当前日期高亮显示
- 一键切换到当前月份
- 当日完成进度可视化

### 3. 统计分析页面 (`pages/stats`)
**核心功能:**
- 月度完成率分析
- 连续完成天数统计
- 整体数据概览

**主要特性:**
- 完成率等级标识（优秀≥90%，良好≥70%，一般≥50%）
- 月份导航和数据切换
- 平均完成率计算
- 优秀习惯数量统计

## 🧩 核心组件

### habit-form 组件
**功能**: 习惯表单的添加和编辑

**属性配置:**
```javascript
properties: {
  initialData: Object,    // 初始数据（编辑模式）
  showCancel: Boolean     // 是否显示取消按钮
}
```

**事件接口:**
- `submit`: 表单提交事件
- `cancel`: 取消操作事件

**表单字段:**
- `name`: 习惯名称（必填）
- `description`: 习惯描述
- `category`: 分类选择
- `targetFrequency`: 目标频率（daily/weekly）
- `isActive`: 激活状态

### habit-card 组件
**功能**: 习惯信息展示和操作

**属性配置:**
```javascript
properties: {
  habit: Object,          // 习惯数据对象
  showActions: Boolean    // 是否显示操作按钮
}
```

**事件接口:**
- `edit`: 编辑习惯事件
- `delete`: 删除习惯事件（带确认弹窗）
- `toggleActive`: 切换激活状态事件

**视觉特性:**
- 分类图标和颜色标识
- 创建时间格式化显示
- 激活状态视觉反馈

## 💾 数据管理

### 存储架构
使用微信小程序本地存储API实现数据持久化：

**存储键值:**
- `planner-habits`: 习惯数据集合
- `planner-records`: 记录数据集合

### 数据模型

#### Habit (习惯实体)
```javascript
{
  id: string,              // 唯一标识符
  name: string,            // 习惯名称
  description: string,     // 习惯描述
  category: string,        // 分类标签
  targetFrequency: string, // 目标频率 ('daily' | 'weekly')
  createdAt: Date,         // 创建时间戳
  isActive: boolean        // 激活状态
}
```

#### HabitRecord (记录实体)
```javascript
{
  id: string,        // 唯一标识符
  habitId: string,   // 关联习惯ID
  date: string,      // 记录日期 (YYYY-MM-DD)
  completed: boolean,// 完成状态
  note: string       // 备注信息
}
```

### 存储API封装
`utils/storage.js` 提供完整的数据操作接口：

**习惯操作:**
- `getHabits()`: 获取所有习惯
- `addHabit(habit)`: 添加新习惯
- `updateHabit(id, updates)`: 更新习惯信息
- `deleteHabit(id)`: 删除习惯（级联删除记录）

**记录操作:**
- `getRecords()`: 获取所有记录
- `addRecord(record)`: 添加/更新记录
- `getRecordsByDateRange(start, end)`: 按日期范围查询
- `getRecordsByHabit(habitId)`: 按习惯查询记录

## 🛠️ 工具类库

### 日期处理 (`utils/date.js`)
**核心功能:**
- 日期格式化 (`formatDate`)
- 周/月范围计算 (`getWeekRange`, `getMonthRange`)
- 日期范围生成 (`getDateRange`)
- 天数差计算 (`getDaysDiff`)
- 中文日期显示 (`getMonthName`, `getWeekdayName`)

### 统计计算 (`utils/stats.js`)
**核心功能:**
- 完成率计算 (`calculateCompletionRate`)
- 连续天数统计 (`calculateStreak`)
- 周/月统计数据 (`getWeeklyStats`, `getMonthlyStats`)
- 日历数据生成 (`getHabitCalendarData`)

## 🚀 开发指南

### 环境准备
1. 安装微信开发者工具
2. 导入项目到开发者工具
3. 配置小程序AppID
4. 启动本地开发服务器

### 开发流程
1. **页面开发**: 在`pages/`目录下创建新页面
2. **组件开发**: 在`components/`目录下创建可复用组件
3. **工具开发**: 在`utils/`目录下添加工具函数
4. **样式开发**: 使用WXSS编写页面和组件样式

### 调试测试
- 使用开发者工具的调试面板
- 查看Storage面板验证数据存储
- 使用模拟器测试不同场景
- 真机预览验证用户体验

## 📋 项目特色

### 🎨 用户体验
- **直观界面**: 清晰的视觉层次和信息架构
- **流畅交互**: 响应式操作反馈和状态提示
- **数据可视化**: 完成率进度条和统计图表
- **智能提醒**: 操作确认和错误提示

### ⚡ 性能优化
- **本地存储**: 快速数据读写，离线可用
- **组件复用**: 模块化设计，减少代码重复
- **懒加载**: 按需加载页面和组件
- **数据缓存**: 智能缓存策略，减少重复计算

### 🔧 可扩展性
- **模块化架构**: 清晰的代码组织和职责分离
- **配置化设计**: 分类、频率等可配置选项
- **事件驱动**: 组件间松耦合的事件通信
- **工具类封装**: 可复用的业务逻辑抽象

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

**开发团队**: Planner Team  
**版本**: v1.0.0  
**更新时间**: 2024年
