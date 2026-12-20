window.ITEMS = [
  {
    id: "xiaoyu-music",
    title: "小宇音乐 v1.0（极光小宇宙桌面版）",
    category: "MEDIA",
    date: "2026.12",
    icon: "assets/xiaoyu-music/icon.png",
    coverImage: "assets/xiaoyu-music/home.jpg",
    summary: "基于开源洛雪音乐底座打造的极光美学桌面播放器纯净外壳，不内置任何第三方音源，纯个人学习与技术分享、零盈利。",
    what: "小宇音乐 v1.0 是一款面向 Windows 桌面端的开源界面学习项目：我们以开源的洛雪音乐助手桌面版（LX Music Desktop v2.12.7）为底层引擎，独立重构了极光小宇宙风格的纯白 / 深空双主题外壳与交互体验。需要明确说明的是，本项目本质上只是一个音乐播放器 UI 壳，不托管任何音频文件、不拥有也不运营任何音源接口；所有音源脚本均来自第三方开源社区公开分享。本项目完全免费、无任何盈利方式，如发现借此收费或商业牟利行为请直接举报。",
    audience: [
      { title: "追求纯净美感的桌面听歌用户", desc: "偏好极简纯白画布、深邃黑胶唱片沉浸页与克制丝滑的微动效，希望获得专注纯粹的桌面听歌体验。" },
      { title: "前端与 Electron 桌面交互学习者", desc: "希望参考如何在开源音乐引擎之上实现主题体系、Canvas 极光粒子磁场与无侵入式架构改造。" },
      { title: "注重效率与易用性的音乐爱好者", desc: "支持 Windows 免管理员一键安装、全站歌手聚合页、跨平台搜索自动兜底及实时音源同步清理。" }
    ],
    points: [
      "极光小宇宙视觉体系：默认纯白编辑风「极光白」与一键切换「深空黑」双主题，首页搭载 360° 极光粒子磁场与悬浮轨道入口。",
      "黑胶唱片沉浸播放页：深邃黑胶纹路底盘、高清锐利专辑封面、极光声波响应环与实时同步滚动歌词。",
      "全站歌手聚合页：在搜索、歌单、首页、队列、底栏与沉浸页中点击任意歌手名，均可直达歌手专属页面（热门歌曲 / 按专辑分组 / 全部歌曲）。",
      "跨平台搜索自动兜底与歌单秒开：单平台限流超时自动切换至其他可用平台；在线歌单首页秒开并在后台渐进补全。",
      "实时音源控制台与试听识别：一键同步社区公开维护的可用音源、一键清理失效老源；自动识别 1 分钟试听片段并支持一键匹配完整版。"
    ],
    usage: [
      "第 1 步 · 纯净壳一键安装：点击上方「前往 GitHub 仓库下载」获取 XiaoyuMusic_v1.0_Setup.exe（纯净空壳版，不内置任何第三方音源），免管理员权限双击一路「下一步」即可完成安装。",
      "第 2 步 · 自行导入音源或本地音乐：启动后可在「我的音乐」直接导入本地音频播放；如需使用第三方社区公开脚本，点击左下角「音源控制台」→「实时同步最新音源」或「导入本地脚本 / 在线地址导入」自行配置，过期源可点击「清理失效音源」一键移除。",
      "第 3 步 · 歌手主页与沉浸听歌：点击任意歌手名即可进入歌手聚合页并一键「播放全部」；点击底部封面或首页中心星球即可展开全屏黑胶沉浸页，支持点击歌词跳转进度。",
      "第 4 步 · 音源维护与试听切换：点左下角「音源控制台」→「实时同步最新音源」可随时获取社区最新可用源，点「清理失效音源」可自动移除过期源；遇到 1 分钟试听片段时，点击底栏「换完整版」即可跨平台匹配完整曲目。",
      "第 5 步 · 快捷操作：随时按 Ctrl + K 唤出全局快捷指令面板，顶栏右上角可一键切换「极光白 / 深空黑」主题。"
    ],
    gallery: [
      {
        src: "assets/xiaoyu-music/home.jpg",
        caption: "图 1 · 极光小宇宙首页：纯白编辑风画布、360° 极光粒子磁场、实时封面核心星球、轨道快捷入口与在线精选歌单。"
      },
      {
        src: "assets/xiaoyu-music/vinyl.jpg",
        caption: "图 2 · 黑胶唱片沉浸播放页：深邃黑胶纹路底盘、高清锐利专辑封面、多色极光声波响应环与同步滚动歌词。"
      },
      {
        src: "assets/xiaoyu-music/artist.png",
        caption: "图 3 · 歌手聚合页：全站歌手名均可点击直达，支持热门歌曲、按专辑分组、全部歌曲切换与一键播放全部。"
      },
      {
        src: "assets/xiaoyu-music/sources.png",
        caption: "图 4 · 实时音源控制台：一键同步社区公开可用音源清单、加速导入以及一键清理已失效老源。"
      }
    ],
    feedback: "小宇音乐目前仍处于持续开发与打磨阶段（当前为 v1.0 公开体验版），更多细节优化与后续功能正在陆续推进中。诚挚欢迎各位使用者提出宝贵的体验反馈、改进建议或问题报告，欢迎前往 GitHub Issues（https://github.com/Kakarotto7/Xiaoyu-Music/issues）提交反馈，我们将认真查阅每一条意见并持续迭代完善，感谢您的支持！",
    attribution: {
      title: "上游开源致谢、免责声明与合规提示",
      upstreamName: "lyswhut/lx-music-desktop (v2.12.7)",
      upstreamAuthor: "lyswhut（及早期 UI 壳思路参考：彪哥音乐）",
      upstreamUrl: "https://github.com/lyswhut/lx-music-desktop",
      license: "Apache-2.0 License（完整保留上游开源协议）",
      note: "【郑重声明】1. 本项目纯属个人技术学习与开源分享，完全免费、无任何盈利方式；如发现任何第三方借本项目或安装包收费、引流或商业牟利，请直接举报。2. 本项目仅为一个开源音乐播放器界面外壳，不托管、不存储、不破解任何受版权保护的音频文件，亦不自行运营音频解析服务。3. 软件涉及的音源脚本均非本项目所有，均由第三方开源社区独立维护，本项目仅整理公开导入入口且不对其长期可用性作任何担保。4. 请严格将本软件及第三方音源用于个人学习与交流，遵守版权协议与所在地法律法规，支持正版音乐。谨向核心上游项目 lyswhut/lx-music-desktop 及前人早期界面定制工作致以诚挚敬意。"
    },
    link: "https://github.com/Kakarotto7/Xiaoyu-Music/releases",
    tags: ["Windows 一键安装", "极光小宇宙 UI", "开源学习壳", "无盈利纯分享"],
    color: "#2F6BFF"
  },
  {
    id: "tribody",
    title: "TriBody 三体多 Agent 监工台（便携增强版）",
    category: "AI TOOLS",
    date: "2026.12",
    icon: "assets/tribody/icon.svg",
    coverImage: "assets/tribody/cockpit-dark.png",
    summary: "在前人开源基础上，面向研究生科研工作（实验、代码与论文）持续打磨的三体多 Agent 本地 3D 监工台。",
    what: "TriBody 是一套本地运行的三体多 Agent 协同中枢与 3D 星盘监工台，将日常工作拆分为中枢（Gemini）、执行（Codex）与高门槛把关（Claude Opus）三个角色。我们在原版基础上做了便携化与双窗口额度增强，未来的目标是围绕研究生的真实科研场景（做实验、写代码、改论文、严守实验设定与数据支撑红线），持续打磨成一个专属研究生工作流的三体版本。",
    audience: [
      { title: "研究生与科研人员", desc: "需要同时用 AI 写实验代码、跑数据脚本、打磨论文，并希望严守实验设定红线与高阶模型把关。" },
      { title: "独立开发者与程序员", desc: "多文件工程改动频繁，希望把重活交给 Codex 自动闭环，避免高配旗舰模型额度被杂活消耗。" },
      { title: "多模型订阅用户", desc: "同时使用 Antigravity（Gemini/Claude）与 Codex，想要一眼看清 5 小时与周额度余量及忙闲状态。" }
    ],
    points: [
      "三体分工护栏：常规编码与测试交由 Codex 执行，Opus 仅通过 ≤3KB 文字简报把关关键节点，大幅省额。",
      "双窗口自动额度同步（二次增强）：全部三张卡片同时自动展示 5h 额度与周额度（7d）及重置倒计时，无需手动校准。",
      "内置 Codex 本地额度解析（二次增强）：零凭证、只读解析 Codex 本地 rate_limits 字段，单进程自动刷新。",
      "零硬编码一键便携启动（二次增强）：自动探测本机 Python 3.10+、agy.exe 与 codex.exe，解压双击即可运行。"
    ],
    gallery: [
      {
        src: "assets/tribody/cockpit-dark.png",
        caption: "图 1 · 协同监工台主页：一屏掌握三体角色的 5h / 周双窗口额度、动态路由建议、任务看板与派单记录。"
      },
      {
        src: "assets/tribody/orbit-fullscreen.png",
        caption: "图 2 · 全屏 3D 协同星盘（/orbit）：适合放副屏或独立窗口，实时点亮活跃会话卫星与跨模型派单光弧。"
      },
      {
        src: "assets/tribody/menubar-dropdown.png",
        caption: "图 3 · 轻量快捷下拉面板：零系统权限网页形态，快速查看三体余量与待人工拍板事项。"
      }
    ],
    attribution: {
      title: "开源来源与版权声明（MIT License）",
      upstreamName: "AFangTeam/TriBody-Agents",
      upstreamAuthor: "阿方 EricFang / AFangTeam",
      upstreamUrl: "https://github.com/AFangTeam/TriBody-Agents",
      license: "MIT License © 2026 AFangTeam",
      note: "本项目基于开源项目 AFangTeam/TriBody-Agents（MIT 协议，原作者 AFangTeam）进行二次开发。上游源码与原版界面演示图版权归原作者所有，本衍生版本继续遵循 MIT 协议开源，未来将围绕研究生科研工作流持续打磨完善。"
    },
    link: "https://github.com/Kakarotto7/TriBody-Pro-Portable",
    tags: ["多 Agent", "3D 星盘", "双窗口额度", "MIT 开源衍生"],
    color: "#B84A32"
  }
];
