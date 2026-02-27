# Planner - 习惯记录微信小程序

这是一个从React应用转换而来的微信小程序，用于记录和统计日常习惯的完成情况。

## 功能特性

- **习惯录入**: 添加、编辑、删除和管理个人习惯
- **习惯记录**: 记录每天的习惯完成情况，展示月度完成率
- **每月统计**: 查看习惯的月度完成率和趋势分析

## 项目结构

```
├── app.js                          # 小程序入口文件
├── app.json                        # 小程序配置文件
├── app.wxss                        # 全局样式文件
├── sitemap.json                    # 站点地图配置
├── project.config.json             # 项目配置文件
├── pages/                          # 页面目录
│   ├── index/                      # 习惯录入页面
│   │   ├── index.js
│   │   ├── index.wxml
│   │   ├── index.wxss
│   │   └── index.json
│   ├── record/                     # 习惯记录页面
│   │   ├── record.js
│   │   ├── record.wxml
│   │   ├── record.wxss
│   │   └── record.json
│   └── stats/                      # 每月统计页面
│       ├── stats.js
│       ├── stats.wxml
│       ├── stats.wxss
│       └── stats.json
├── components/                     # 自定义组件目录
│   ├── habit-form/                # 习惯表单组件
│   │   ├── habit-form.js
│   │   ├── habit-form.wxml
│   │   ├── habit-form.wxss
│   │   └── habit-form.json
│   └── habit-card/                # 习惯卡片组件
│       ├── habit-card.js
│       ├── habit-card.wxml
│       ├── habit-card.wxss
│       └── habit-card.json
└── utils/                          # 工具类目录
    ├── storage.js                  # 本地存储工具
    ├── date.js                     # 日期处理工具
    └── stats.js                    # 统计计算工具
```

## 页面说明

### 1. 习惯录入页面 (pages/index)
- 添加新习惯
- 编辑现有习惯
- 删除习惯
- 启用/暂停习惯
- 按分类和状态筛选习惯

### 2. 习惯记录页面 (pages/record)
- 日历视图选择日期
- 记录每日习惯完成情况
- 查看当日完成统计

### 3. 每月统计页面 (pages/stats)
- 查看每个习惯的月度完成率
- 显示连续完成天数
- 总体统计信息

## 自定义组件

### 1. habit-form 组件
习惯表单组件，支持添加和编辑习惯。

**属性:**
- `initial-data`: 初始数据对象
- `show-cancel`: 是否显示取消按钮

**事件:**
- `bindsubmit`: 表单提交事件
- `bindcancel`: 取消事件

### 2. habit-card 组件
习惯卡片组件，用于显示习惯信息。

**属性:**
- `habit`: 习惯数据对象
- `show-actions`: 是否显示操作按钮

**事件:**
- `bindedit`: 编辑事件
- `binddelete`: 删除事件
- `bindtoggleActive`: 切换激活状态事件

## 数据存储

使用微信小程序的本地存储API (`wx.setStorageSync` / `wx.getStorageSync`) 进行数据持久化。

**存储键:**
- `planner-habits`: 习惯数据
- `planner-records`: 记录数据

## 数据结构

### Habit (习惯)
```javascript
{
  id: string,              // 唯一标识
  name: string,            // 习惯名称
  description: string,     // 描述
  category: string,        // 分类
  targetFrequency: string, // 目标频率 ('daily' | 'weekly')
  createdAt: Date,         // 创建时间
  isActive: boolean        // 是否激活
}
```

### HabitRecord (习惯记录)
```javascript
{
  id: string,        // 唯一标识
  habitId: string,   // 关联的习惯ID
  date: string,      // 日期 (YYYY-MM-DD)
  completed: boolean,// 是否完成
  note: string       // 备注
}
```

## 开发说明

1. 使用微信开发者工具打开项目
2. 确保已配置正确的 AppID
3. 可以在模拟器中预览和调试

## 转换说明

本项目从React + TypeScript + Tailwind CSS应用转换而来，主要变更：

1. **框架转换**: React → 微信小程序
2. **路由系统**: React Router → 小程序页面栈 + TabBar
3. **状态管理**: React State → 小程序 data + setData
4. **样式系统**: Tailwind CSS → 原生 WXSS
5. **存储方式**: localStorage → wx.setStorageSync
6. **组件系统**: React组件 → 小程序自定义组件
7. **事件处理**: React事件 → 小程序事件绑定

转换后保持了原有的功能完整性和用户体验。