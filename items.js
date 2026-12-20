window.ITEMS = [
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
