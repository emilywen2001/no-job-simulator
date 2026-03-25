# 家里蹲模拟器

一个基于网页的生活模拟游戏，模拟失业在家的日常生活。

## 游戏特色

- **多元结局系统**：正面、中性、负面多种结局
- **复杂数值系统**：9个核心数值相互影响
- **AI轻度集成**：使用GLM-4.6生成动态事件
- **像素视觉风格**：Canvas渲染的复古像素风格
- **存档系统**：支持手动保存和自动存档

## 如何运行

1. 直接用浏览器打开 `index.html` 文件
2. 或者使用本地服务器：
   ```bash
   # 使用 Python
   python -m http.server 8000

   # 使用 Node.js
   npx serve
   ```
3. 在浏览器中访问 `http://localhost:8000`

## 游戏玩法

### 数值系统

| 数值 | 说明 |
|------|------|
| 健康 | 身体健康状况 |
| 心情 | 心理健康状况 |
| 存款 | 经济状况 |
| 社交 | 人际网络 |
| 技能 | 能力成长 |
| 家庭 | 父母支持度 |
| 声誉 | 网络社交媒体状态 |
| 自律 | 生活习惯 |
| 压力 | 压力水平 |

### 失败条件

- 健康归零：健康崩溃
- 心情归零：抑郁崩溃
- 存款低于-50000：经济危机
- 家庭关系归零：家庭决裂

### 胜利条件

- 经济独立：存款≥50万且技能≥70且自律≥60
- 找到方向：技能≥80且心情≥70且坚持≥365天
- 接受平衡：心情≥60且家庭≥60

### 操作说明

- 点击选项按钮做出选择
- 每天有2次行动机会
- 用完行动点后自动进入下一天
- 快捷键：1/2/3 选择选项，Ctrl+S 保存

## AI功能

游戏集成了GLM-4.6 API，可以生成动态随机事件。

- 每日最多100次API调用
- 可通过界面开关控制AI功能
- API调用失败时自动降级到预设事件

## 项目结构

```
job-simulator/
├── index.html              # 主页面
├── css/
│   └── main.css           # 主样式
├── js/
│   ├── core/              # 核心系统
│   │   ├── config.js      # 配置
│   │   ├── state.js       # 状态管理
│   │   └── game.js        # 游戏控制器
│   ├── systems/           # 游戏系统
│   │   ├── stats.js       # 数值系统
│   │   ├── time.js        # 时间系统
│   │   ├── events.js      # 事件系统
│   │   └── endings.js     # 结局系统
│   ├── ui/                # UI组件
│   │   ├── renderer.js    # Canvas渲染器
│   │   └── components.js  # UI组件
│   ├── data/              # 游戏数据
│   │   ├── events.js      # 预设事件
│   │   └── endings.js     # 结局数据
│   ├── ai/                # AI集成
│   │   ├── glm-client.js  # GLM客户端
│   │   └── prompts.js     # 提示词
│   └── utils/             # 工具
│       └── save.js        # 存档系统
└── assets/                # 资源文件
    ├── sprites/           # 精灵图
    └── audio/             # 音频文件
```

## 技术栈

- HTML5/CSS3/JavaScript (ES6+)
- Canvas API
- Web Audio API
- LocalStorage
- GLM-4.6 API

## 开发说明

### 添加新事件

在 `js/data/events.js` 中添加事件对象：

```javascript
{
    id: 'event_id',
    title: '事件标题',
    description: '事件描述',
    options: [
        { text: '选项1', effects: { health: 5, mood: -2 } },
        { text: '选项2', effects: { skills: 3, stress: 2 } }
    ]
}
```

### 修改数值配置

在 `js/core/config.js` 中修改数值的初始值、范围等配置。

## 版本

v1.0.0

## 作者

Created with Claude Code
