import { BlogArticle } from "./articles";

export const BLOG_BATCH_2: BlogArticle[] = [
  {
    slug: "coupon-first-order-vs-recurring",
    category: "成本分析",
    seoTitle: "机场优惠码常见误区：首单折扣与循环续费折扣有什么区别？ - TiziNet.club",
    metaDescription:
      "下单使用优惠码时需要注意的「一次性首单立减」与「永久循环折扣」差异，帮你准确计算长期续费成本。",
    h1: "使用机场优惠码前需看清：首单立减 vs 循环续费折扣",
    directAnswer:
      "很多新用户只看到首月用了优惠码（如 weifeng90、yxr888 等）便宜了几元，但第二个月续费时发现恢复了原价。结算时一定要看清面板提示的是「一次性折扣」还是「循环折扣」，按原价评估自己能否长期接受。",
    sections: [
      {
        id: "eval-original",
        heading: "一、按原价评估长期性价比",
        paragraphs: [
          "无论优惠力度如何，都建议直接以表格里的官方标价去计算长期每 GB 成本，把优惠码当作首月试错的额外补贴，心态和预算规划会更稳健。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "beginner"],
    relatedGuideSlugs: ["windows"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["商业订阅平台优惠券通用规则"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "airport-shutdown-warning-signs",
    category: "风险控制",
    seoTitle: "机场停服前常见的 4 个预警信号与提前止损做法 - TiziNet.club",
    metaDescription:
      "识别高风险小机场异常信号：超长周期大额打折促销、工单长期无人回复、大量节点长久离线且不补全，及时停用并切换备用。",
    h1: "警惕 4 个异常预警信号：远离高风险预付套路",
    directAnswer:
      "值得高度警惕的信号包括：① 突然推出“买一年送三年/永久会员”等极不合理的低价大额圈钱活动；② 大面积节点长期红字超时且公告长期停更；③ 工单与官方渠道彻底失联；④ 突然取消月付只保留高价年付。遇到此类情况应停止续费并迁移重要业务。",
    sections: [
      {
        id: "why-monthly-wins",
        heading: "一、月付就是最好的防线",
        paragraphs: [
          "只要始终把单次充值控制在 1 个月或几十元以内，就算某家服务商出现突发变动，你的最大损失也极为有限，随时切到备用节点即可。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "budget"],
    relatedGuideSlugs: ["sub-failed-troubleshooting"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["TiziNet.club 用户风险控制指引"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "backup-client-configs-guide",
    category: "使用技巧",
    seoTitle: "如何备份客户端配置文件与自定义分流规则，重装系统不丢失？ - TiziNet.club",
    metaDescription:
      "重装 Windows 或换新 Mac 时如何快速导出 Clash Verge Rev、v2rayN 与 Shadowrocket 的自定义分流规则与本地配置。",
    h1: "换机与重装系统前，如何备份代理客户端规则配置",
    directAnswer:
      "机场节点本身可以通过重新登录面板复制订阅恢复，但你花时间调教好的自定义分流规则（如 AI 域名绑定、局域网白名单）容易丢失。Clash Verge Rev 支持在设置页直接导出/云备份本地数据目录，Shadowrocket 则可通过 iCloud 备份配置文件。",
    sections: [
      {
        id: "backup-tips",
        heading: "一、切勿把明文订阅链接备份到公开仓库",
        paragraphs: [
          "备份本地规则片段时（如 Merge/Script 扩展脚本），注意只备份规则本身，不要把含个人 Token 的订阅 URL 传到公开的 GitHub Gist 或公开网盘中。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "stable"],
    relatedGuideSlugs: ["windows", "macos"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["主流客户端配置导入导出机制说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "chatgpt-access-denied-troubleshooting",
    category: "AI 工具",
    seoTitle: "使用 ChatGPT 时提示 Access Denied 或频繁人机验证怎么办？ - TiziNet.club",
    metaDescription:
      "分析 ChatGPT 出现地区不支持、1020/Access Denied 与无尽 Cloudflare 验证圆圈的常见节点原因及快速切换策略。",
    h1: "ChatGPT 提示地区受限或频繁弹窗人机验证的排查办法",
    directAnswer:
      "出现提示首先检查节点是否连在了「香港」或俄罗斯等不受支持地区——立即切换到美国、日本、新加坡或台湾节点并清理浏览器相关 Cookie 刷新；如果切换后仍频繁弹出人机验证，则说明当前节点出口 IP 并发太高，需更换原生或双 ISP 落地节点。",
    sections: [
      {
        id: "pin-region",
        heading: "一、固定地区策略组减少反复验证",
        paragraphs: [
          "可在微风网络、隐形人或浪网 WaveNet 等支持 AI 解锁的订阅中，将 OpenAI 策略组固定到单一低负载的日本或美国节点，不要开自动测速跳区。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "premium"],
    relatedGuideSlugs: ["ai-client-routing-setup"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["OpenAI 地区访问限制说明及 Cloudflare 风控常识"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "claude-account-network-risk-control",
    category: "AI 工具",
    seoTitle: "Claude 账号如何减少网络层面的风控封号风险？固定节点原则 - TiziNet.club",
    metaDescription:
      "Anthropic Claude 对登录 IP 纯净度与地区一致性极为敏感，总结使用机场节点访问 Claude 时必须遵守的 3 条网络习惯。",
    h1: "减少 Claude 网络风控提示的 3 条节点使用习惯",
    directAnswer:
      "使用 Claude 时最忌讳三件事：① 登录阶段在多个国家节点之间来回切换；② 误连了香港或受限地区；③ 使用高复用机房杂乱出口 IP。建议为其单独绑定美国/日本/英国原生或双 ISP 节点且全程保持同一出口。",
    sections: [
      {
        id: "claude-rules",
        heading: "一、在客户端补充 Anthropic 分流域名",
        paragraphs: [
          "确保规则分流中将 claude.ai 与 anthropic.com 划入固定 AI 策略组，同时尽量避免在手机端边切 Wi-Fi/5G 边用同一浏览器会话频繁刷新。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "premium"],
    relatedGuideSlugs: ["ai-client-routing-setup", "ios-shadowrocket-rules"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["Anthropic 服务支持地区说明及风控经验总结"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "cursor-copilot-tun-vs-system-proxy",
    category: "AI 工具",
    seoTitle: "Cursor / GitHub Copilot 等 AI IDE 用系统代理还是 TUN 模式？ - TiziNet.club",
    metaDescription:
      "解释为什么很多开发者开了系统代理后浏览器能用 ChatGPT，但 Cursor、Windsurf 或 Copilot 插件依然报错超时，以及 TUN 模式的必要性。",
    h1: "AI 编程 IDE（Cursor / Copilot）网络配置：系统代理 vs TUN",
    directAnswer:
      "浏览器严格遵守系统代理，但桌面 IDE 内的部分语言服务器进程（Language Server）、底层 Node/Go 网络请求或终端 MCP 工具可能忽略系统代理设置。在 Clash Verge Rev 中开启「TUN 模式」是接管全部 IDE 流量最省事的做法。",
    sections: [
      {
        id: "ide-tips",
        heading: "一、若不想开 TUN 的替代设置",
        paragraphs: [
          "如果因企业 VPN 冲突不能开 TUN，可以在 VS Code / Cursor 设置里搜索 http.proxy，手动填入 http://127.0.0.1:7897（按自己客户端端口填写）。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "stable"],
    relatedGuideSlugs: ["windows-clash-tun", "windows-terminal-proxy"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["VS Code / Cursor 官方网络代理设置说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "gemini-ai-studio-region-tips",
    category: "AI 工具",
    seoTitle: "访问 Gemini 与 Google AI Studio 对节点地区的选择建议 - TiziNet.club",
    metaDescription:
      "解答使用 Gemini 网页版与 Google AI Studio API 时日本、新加坡、台湾、美国节点各自的差异与常见地区限制提示。",
    h1: "Gemini 与 Google AI Studio 节点地区选择参考",
    directAnswer:
      "香港节点同样无法直接访问 Gemini 与 Google AI Studio。日常使用建议固定选择美国、日本、新加坡或台湾节点；若遇到特定实验性功能提示区域暂未开放，优先切换至美国节点通常可解决。",
    sections: [
      {
        id: "google-routing",
        heading: "一、把 Google 与 AI 域名分流统一指向支持区",
        paragraphs: [
          "注意部分机场订阅的「Google」默认分组可能会选到香港节点，如果发现打开 Gemini 报错「not supported in your country」，手动把 Google/Gemini 组切到日本或美国即可。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "streaming"],
    relatedGuideSlugs: ["ai-client-routing-setup"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["Google Gemini 支持国家与地区列表"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "midjourney-discord-image-loading",
    category: "AI 工具",
    seoTitle: "Midjourney 与 Discord 生图经常加载不出图片的代理排查 - TiziNet.club",
    metaDescription:
      "Discord 文字能发但图片缩略图加载缓慢或裂图？检查客户端分流规则是否遗漏 discordapp.com 与 media.discordapp.net CDN 域名。",
    h1: "Midjourney / Discord 图片加载失败的规则分流排查",
    directAnswer:
      "Discord 主聊天通道与图片 CDN（cdn.discordapp.com / media.discordapp.net）使用的是不同域名。如果规则库未同步更新 CDN 域名或走成了低带宽直连，就会出现能发指令却看不见生图。更新订阅规则或使用 TUN 模式可快速恢复。",
    sections: [
      {
        id: "mj-bandwidth",
        heading: "一、兼顾生图下载速率与流量配额",
        paragraphs: [
          "高频使用 Midjourney 预览大图每月也会消耗几十 GB 流量，建议选择 144–200GB 以上起步配额的专线方案（如微风网络、隐形人或闪跃 FlashLeap）。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "premium"],
    relatedGuideSlugs: ["windows-clash-tun", "subscription-and-rules"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Discord CDN 域名结构说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "perplexity-academic-search-nodes",
    category: "AI 工具",
    seoTitle: "Perplexity AI 与海外学术检索对机场节点稳定性的要求 - TiziNet.club",
    metaDescription:
      "对比高频搜索型 AI（Perplexity、Consensus）与常规对话 AI 的网络特征，说明如何用较低月付预算配置稳定检索环境。",
    h1: "Perplexity AI 与海外文献检索的轻量化节点选型",
    directAnswer:
      "Perplexity AI 每次提问会并发抓取多个海外网页来源并长连接流式输出，对延迟抖动比总带宽更敏感；同时这类文字检索每月耗流量很少（约 10–30GB），非常适合搭配微风网络、无忧或暮光网络等均衡入门专线使用。",
    sections: [
      {
        id: "browser-setup",
        heading: "一、浏览器扩展快速分流方案",
        paragraphs: [
          "如果平时只用 Chrome 查文献和问 Perplexity，甚至无需开全局代理，配合规则模式或浏览器切换扩展即可保证文献秒开而国内网站不受影响。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "budget"],
    relatedGuideSlugs: ["browser-switchyomega"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["Perplexity 搜索请求特征观察"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "dev-terminal-git-npm-pip-docker",
    category: "开发效率",
    seoTitle: "开发者终端 Git / npm / pip / Docker 拉取加速的代理配置要点 - TiziNet.club",
    metaDescription:
      "汇总开发者日常在终端使用 GitHub、npm、PyPI 与 Docker Hub 时容易卡住的命令行代理配置与分流原则。",
    h1: "开发者终端提速指南：Git、npm、pip 与 Docker 代理要点",
    directAnswer:
      "终端命令行默认不走系统代理：在桌面开发机上可直接开启 Clash Verge Rev 的 TUN 模式接管命令行，或单独为 Git/终端设置本地端口代理；Docker 拉取镜像则需要在 Docker Desktop 的 Proxies 或 daemon.json 中配置 HTTP_PROXY。",
    sections: [
      {
        id: "traffic-alert",
        heading: "一、注意 Docker 大镜像的流量消耗",
        paragraphs: [
          "拉取大型 AI/CUDA Docker 镜像单次可达数 GB 到十几 GB，拉取前留意套餐剩余流量；若经常需要拉海外大仓库，推荐选择 300–500GB 档位（如微风网络进阶版、飞猫云 350GB 或梯子云海量档）。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "premium"],
    relatedGuideSlugs: ["windows-terminal-proxy", "macos-homebrew-git-proxy"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Docker 官方 HTTP/HTTPS Proxy 配置文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "xcode-android-studio-gradle-proxy",
    category: "开发效率",
    seoTitle: "Xcode 与 Android Studio Gradle 同步海外依赖的网络配置方法 - TiziNet.club",
    metaDescription:
      "解决移动开发者运行 pod install、Swift Package Manager 或 Gradle build 时超时卡死的问题，提供 IDE 与 gradle.properties 代理配置。",
    h1: "移动端开发工具（Xcode / Android Studio Gradle）代理配置说明",
    directAnswer:
      "Xcode（SwiftPM / CocoaPods）在 macOS 终端可通过 Zsh proxy 别名走代理；Android Studio 的 Gradle 守护进程则经常需要单独在用户目录的 ~/.gradle/gradle.properties 中显式配置 systemProp.http.proxyHost=127.0.0.1 才能稳定同步 Maven Central 与 Google 仓库。",
    sections: [
      {
        id: "gradle-props",
        heading: "一、Gradle 独立代理配置参考",
        paragraphs: [
          "如果开启 TUN 模式后仍同步缓慢，可检查 ~/.gradle/gradle.properties 中的代理端口是否与客户端一致（如 7897），并确认国内镜像与海外仓库未发生冲突。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "stable"],
    relatedGuideSlugs: ["macos-homebrew-git-proxy", "windows-terminal-proxy"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Android Gradle Build Environment 官方文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "openai-api-fixed-region-best-practice",
    category: "开发效率",
    seoTitle: "调用 OpenAI API 为什么必须固定节点地区且避免自动切换？ - TiziNet.club",
    metaDescription:
      "在本地开发或跑测试脚本调用 OpenAI / Anthropic API 时，说明节点稳定地区一致性的重要性与并发报错排查。",
    h1: "本地调试 OpenAI / Claude API 时的节点固定最佳实践",
    directAnswer:
      "自动化脚本调用 API 时并发远高于人工网页对话：若节点自动测速在多国跳变或混用低质量共享 IP，API 极易返回 403 unsupported_country 或触发速率封控。建议专门固定一个美国或日本专线节点并搭配 TUN 模式调试。",
    sections: [
      {
        id: "dev-env",
        heading: "一、脚本中显式指定 HTTPS_PROXY",
        paragraphs: [
          "在 Python 或 Node.js 开发环境运行脚本时，若未开全局 TUN，可通过环境变量 HTTPS_PROXY=http://127.0.0.1:7897 精确控制仅该脚本进程经过代理。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "premium"],
    relatedGuideSlugs: ["ai-client-routing-setup", "windows-terminal-proxy"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["OpenAI API 错误码与地区限制文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "ssh-over-proxy-stability-tips",
    category: "开发效率",
    seoTitle: "远程 SSH 连接海外服务器出现断连卡顿时的代理链路优化建议 - TiziNet.club",
    metaDescription:
      "通过专线代理转发 SSH 22 端口（ProxyCommand / TUN）改善直连海外 VPS 敲命令卡顿的问题，并防止闲置断线。",
    h1: "用专线节点优化海外服务器 SSH 卡顿的实用设置",
    directAnswer:
      "如果直连海外 VPS 的 SSH 敲一个字母卡半秒，通常是因为本地宽带国际出口丢包严重。开启代理客户端的 TUN 模式（或配置 SSH ProxyCommand 走本地 SOCKS5 端口），再配合 ServerAliveInterval 60 心跳包，就能借用 IEPL/IPLC 专线显著改善交互响应。",
    sections: [
      {
        id: "ssh-keepalive",
        heading: "一、在 ~/.ssh/config 加上心跳保活",
        paragraphs: [
          "在客户端连接下设置 ServerAliveInterval 30 可避免长时间不敲命令被防火墙静默断开空闲连接。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "premium"],
    relatedGuideSlugs: ["windows-clash-tun", "macos"],
    relatedGlossarySlugs: ["iepl-iplc", "tun-mode-and-system-proxy"],
    sources: ["OpenSSH 客户端 ProxyCommand 与心跳参数文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "cross-border-ecommerce-network-needs",
    category: "场景方案",
    seoTitle: "跨境电商团队（Shopify / TikTok / 独立站）挑选节点的关键考量 - TiziNet.club",
    metaDescription:
      "梳理跨境独立站运营、客服回复与多员工接入场景下对机场设备并发数、地区覆盖（美/英/德/新）及稳定备用的特殊要求。",
    h1: "跨境电商日常运营与独立站管理节点选择建议",
    directAnswer:
      "跨境卖家日常管理后台、看海外社媒素材与客服沟通，重点看三项指标：① 并发设备数（5–8 台设备如隐形人、浪网 WaveNet 更方便多人或手机+电脑同用）；② 目标站点地区覆盖（如新加坡 TikTok、美国/英国/德国节点）；③ 务必有备用订阅防断联。",
    sections: [
      {
        id: "shop-security",
        heading: "一、店铺主账号防关联提醒",
        paragraphs: [
          "普通共享机场节点适合用于日常选品调研、浏览素材和访问 AI 客服辅助；核心店铺收款与主登录环境应严格遵守对应平台关于固定独享 IP 或专用环境的合规风控要求。"
        ]
      }
    ],
    relatedTopicSlugs: ["premium", "stable"],
    relatedGuideSlugs: ["lan-sharing-proxy"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["跨境电商多区网络运营通用常识"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "social-media-account-ip-consistency",
    category: "场景方案",
    seoTitle: "海外社媒账号（X / YouTube / Instagram）日常切换节点的注意事项 - TiziNet.club",
    metaDescription:
      "频繁在半小时内把节点从美国切到香港又切到英国，容易触发海外社媒平台异常登录安全验证。介绍简单的养号期网络保持原则。",
    h1: "海外社媒运营：为什么不要短时间内频繁跨国切节点？",
    directAnswer:
      "海外社交平台的安全算法会记录每次登录的地理位置变化。如果短时间内账号从日本跳到美国又跳回新加坡，很容易触发手机号二次验证或临时限制。选定 1–2 个稳定地区节点固定长期使用（尤其是新号期），安全性高得多。",
    sections: [
      {
        id: "rule-binding",
        heading: "一、用独立策略组锁定社媒域名",
        paragraphs: [
          "在 Clash 或 Shadowrocket 里把常用的社媒与平台独立分流到固定国家组，比每次全局手动切全网节点省心且安全。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "stable"],
    relatedGuideSlugs: ["ios-shadowrocket-rules"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["主流海外社交平台账号安全保护机制说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "video-conferencing-zoom-teams-nodes",
    category: "场景方案",
    seoTitle: "跨国视频会议（Zoom / Google Meet / Teams）低丢包选线要点 - TiziNet.club",
    metaDescription:
      "国际线上会议音画卡顿、掉帧？分析实时音视频 UDP/TCP 传输需求，推荐优先使用 IEPL/IPLC 纯专线与就近亚太节点。",
    h1: "跨国视频会议（Zoom / Google Meet / Teams）节点配置要点",
    directAnswer:
      "实时视频会议对峰值带宽要求不高（通常 3–8 Mbps 即可高清），但对「连续零丢包」和「低抖动」要求极高。开会前请切换至 IEPL/IPLC 专线（如隐形人、闪跃、灵猫、微风网络或无忧），并关闭自动测速切换开关防止中途断流重连。",
    sections: [
      {
        id: "meeting-checklist",
        heading: "一、开会前 2 分钟自检清单",
        paragraphs: [
          "1. 开启客户端 TUN 模式确保桌面 Zoom/Teams 客户端全部走稳定节点；2. 优先选物理距离较近的新加坡、日本或香港节点；3. 若开会前某节点抖动，提前手动切换到稳定备用机场。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "premium"],
    relatedGuideSlugs: ["windows-clash-tun"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["Zoom / Google Meet 官方网络带宽与抖动要求文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "academic-research-google-scholar-plan",
    category: "场景方案",
    seoTitle: "学术科研人员访问 Google Scholar、arXiv 与 IEEE 的轻量化方案 - TiziNet.club",
    metaDescription:
      "针对高校教师与研究生仅查文献、下 PDF 论文及配合 AI 润色的使用场景，给出低预算且高度稳定的节点搭配建议。",
    h1: "科研文献检索（Google Scholar / arXiv / IEEE）低成本方案",
    directAnswer:
      "学术文献与 PDF 下载月均流量很少（一般 10–50GB），不需要购买高价海量 500GB 套餐。兼顾低花费与不断联的组合是：一个 ¥8–¥20 入门专线月付（微风网络、暮光网络或无忧）或飞V ¥29 不限时包，开启规则模式保障校内知网/数据库直连不断。",
    sections: [
      {
        id: "scholar-captcha",
        heading: "一、遇到 Google Scholar 验证码怎么办？",
        paragraphs: [
          "共享节点多人检索学术库偶发触发 Google 验证属正常现象，在客户端切换到另一个国家或人少冷门编号节点即可恢复。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "beginner"],
    relatedGuideSlugs: ["browser-switchyomega"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["高校学术检索代理分流实用建议"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "why-global-mode-slows-domestic-work-apps",
    category: "分流排障",
    seoTitle: "为什么开启全局模式会让微信、钉钉、飞书和网银变慢甚至报错？ - TiziNet.club",
    metaDescription:
      "解释「全局（Global）」模式把国内办公软件流量绕道境外机房带来的高延迟与风控拦截问题，说明为什么必须保持 Rule 规则分流。",
    h1: "别开全局模式！为什么它会拖慢钉钉、飞书与国内网银",
    directAnswer:
      "开启「全局（Global）」模式后，连你发给同事的一张微信文件或银行 App 登录请求，都要先加密飞到香港/日本/美国节点再飞回国内服务器，延迟从 15ms 暴涨到 150ms+，且国内银行与安全系统常会拦截境外回流 IP 登录。",
    sections: [
      {
        id: "stay-on-rule",
        heading: "一、日常始终保持「规则（Rule）」模式",
        paragraphs: [
          "正确导入机场订阅后，Clash Verge Rev、Shadowrocket（配置模式）与 sing-box 均内置了完善的国内域名与 IP 直连表，只在真正访问海外网站时才启用代理通道。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "stable"],
    relatedGuideSlugs: ["subscription-and-rules", "android-per-app-proxy"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["代理分流规则架构说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "netflix-original-vs-full-library",
    category: "流媒体",
    seoTitle: "看 Netflix 非自制剧需要满足什么条件：自制剧与完整片库区别 - TiziNet.club",
    metaDescription:
      "为什么同样能打开 Netflix 网站，有些节点却搜不到热门日剧、美剧或动漫？科普 Netflix 自制剧版权与非自制剧解锁机制。",
    h1: "Netflix 解锁科普：仅自制剧 vs 完整片库的区别",
    directAnswer:
      "Netflix 会识别常见数据中心 IP，对普通机房节点只放行「Netflix 自制原创剧集」（Originals），隐藏第三方版权热门影视（非自制剧）；只有通过原生 IP 或有效解锁落地流量的节点（如标注支持 Netflix 4K 的专线方案）才能观看完整片库。",
    sections: [
      {
        id: "region-catalog",
        heading: "一、不同地区片库侧重",
        paragraphs: [
          "香港/台湾节点中文剧集与港台动漫字幕齐全；日本节点适合追最新日番；美国节点则覆盖美剧与全球首发资源。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "premium"],
    relatedGuideSlugs: ["android-tv-box"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["Netflix 版权区域与代理检测公开机制"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "disney-hbo-youtube-premium-regions",
    category: "流媒体",
    seoTitle: "Disney+、HBO Max 与 YouTube Premium 跨区观看地区选择指南 - TiziNet.club",
    metaDescription:
      "总结主流流媒体平台在港、台、日、新、美各区的可访问情况与字幕语言差异，帮你对应挑选机场落地地区。",
    h1: "Disney+、HBO Max 与 YouTube Premium 节点地区选择参考",
    directAnswer:
      "YouTube Premium 在全球绝大多数支持区均可使用（港台日新美英德均支持，但要避开部分地区审核差异）；Disney+ 可重点使用新加坡、香港、台湾、日本与美国节点；HBO Max（Max）则优先使用美国或已正式开服地区节点。",
    sections: [
      {
        id: "subtitle-tip",
        heading: "一、中文字幕优先看港/台/新节点",
        paragraphs: [
          "许多剧集在台湾或新加坡区自带官方繁简中文字幕，看片前先将流媒体策略组切到台湾或新加坡往往体验更好。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "budget"],
    relatedGuideSlugs: ["ios", "android-tv-box"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["主流流媒体支持区域公开说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "4k-hdr-streaming-traffic-calculator",
    category: "流媒体",
    seoTitle: "4K HDR 流媒体每小时消耗多少机场流量？追剧党套餐流量规划 - TiziNet.club",
    metaDescription:
      "按 YouTube 4K、Netflix 4K HDR 与 1080p 的实际码率测算追剧流量消耗，帮你选出不会月底不够用的流量档位。",
    h1: "追剧党流量规划：看 4K 视频到底费多少机场流量？",
    directAnswer:
      "观看 1080p 高清视频每小时约耗 1.5–2.5GB，而 4K UHD / HDR 视频每小时消耗约 5–7GB。如果每天晚上固定看 1.5 小时 4K 视频，每月就需要大约 250–320GB 流量，建议直接选购 300–500GB 档位（如微风网络进阶版、飞猫云 350GB 或闪跃进阶版）。",
    sections: [
      {
        id: "save-traffic",
        heading: "一、节省流量的实用小技巧",
        paragraphs: [
          "在手机小屏幕上把 YouTube 默认清晰度设在 1080p 即可获得极佳观感且流量节省超过一半；只在电脑大屏或电视上按需开启 4K。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "budget"],
    relatedGuideSlugs: ["android-tv-box"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["主流流媒体官方带宽消耗对照说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "tiktok-no-network-troubleshooting",
    category: "流媒体",
    seoTitle: "TikTok 刷不出视频或提示无网络连接的常见节点地区与环境排查 - TiziNet.club",
    metaDescription:
      "解释 TikTok 与常规网页不同，为什么连上了香港节点却依然显示无网络，以及新加坡/日本/美国节点选线要点。",
    h1: "TikTok 无法刷出视频的节点地区与客户端分流排查",
    directAnswer:
      "TikTok 早已退出香港市场，使用香港节点打开国际版 TikTok 通常直接黑屏或提示无网络连接。第一步必须将 TikTok 分流策略组切换至新加坡、日本、台湾或美国节点，同时检查客户端是否漏掉了 tiktokcdn 等关联域名分流。",
    sections: [
      {
        id: "app-routing",
        heading: "一、手机端分流补充建议",
        paragraphs: [
          "在安卓端可通过分应用代理将 TikTok 加入必走代理列表；iOS 小火箭中确认「TikTok」规则组指向了新加坡/日本/美国而非香港或自动选择。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "budget"],
    relatedGuideSlugs: ["ios-shadowrocket-rules", "android-per-app-proxy"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["TikTok 区域运营范围公开信息"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "bilibili-hk-tw-bahamut-nodes",
    category: "流媒体",
    seoTitle: "Bilibili 港澳台番剧与巴哈姆特动画疯为什么必须选港台节点？ - TiziNet.club",
    metaDescription:
      "解释区域版权限制导致的港澳台限定番剧解锁要求，以及如何利用客户端规则只把少数番剧域名路由到台湾节点。",
    h1: "Bilibili 港澳台与巴哈姆特动画疯选线及局部规则设置",
    directAnswer:
      "由于动画版权分区域授权，Bilibili 港澳台限定内容与巴哈姆特动画疯仅限香港或台湾原生 IP 访问。推荐在客户端规则组中把「BiliBiliIntl / 港澳台」「Bahamut」单独指向台湾节点，主代理组仍可用平时顺手的地区。",
    sections: [
      {
        id: "tw-coverage",
        heading: "一、台湾节点在本站 14 品牌中的覆盖情况",
        paragraphs: [
          "微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云与全球云全部 14 家均标注覆盖「台湾」与「香港」地区节点。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "beginner"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["14 品牌地区覆盖与常见流媒体分流规则"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "spotify-apple-music-proxy-rules",
    category: "流媒体",
    seoTitle: "Spotify 与 Apple Music 海外区听歌需要一直开着代理吗？ - TiziNet.club",
    metaDescription:
      "解答美区/港区 Apple Music 与 Spotify 免费版/付费版在日常听歌时的地区校验周期与客户端直连省流量方法。",
    h1: "Spotify 与海外区 Apple Music 需要长期挂代理吗？",
    directAnswer:
      "Apple Music 海外区（如美区）与 Spotify 付费 Premium 账号在大部分日常听歌时无需全程挂代理，直接本地网络播放即可不耗费机场流量；只有 Spotify 免费版每 14 天会校验一次 IP 所在国，以及切换新账号登录时需要短暂连接对应国家节点。",
    sections: [
      {
        id: "music-traffic",
        heading: "一、高音质无损音乐也建议尽量直连",
        paragraphs: [
          "无损音乐每小时也可消耗数百 MB 流量，确认能够本地直连播放的音乐媒体流域名，在规则模式里保持 DIRECT 即可。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "budget"],
    relatedGuideSlugs: ["android-per-app-proxy"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["Spotify 14 天海外漫游政策公开说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  }
];
