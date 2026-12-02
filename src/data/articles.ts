export interface ContentSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: string;
}

export interface GuideItem {
  slug: string;
  platform: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  prerequisites: string[];
  sections: ContentSection[];
  relatedGlossarySlugs: string[];
  relatedTopicSlugs: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;
  sources: string[];
  publishedAt: string;
  updatedAt: string;
}

export interface BlogArticle {
  slug: string;
  category: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  sections: ContentSection[];
  faq?: Array<{ q: string; a: string }>;
  relatedTopicSlugs: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;
  relatedGuideSlugs: string[];
  relatedGlossarySlugs: string[];
  sources: string[];
  publishedAt: string;
  updatedAt: string;
}

export interface GlossaryItem {
  slug: string;
  term: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  shortDef: string;
  sections: ContentSection[];
  relatedGuideSlugs: string[];
  relatedBlogSlugs: string[];
  sources: string[];
  publishedAt: string;
  updatedAt: string;
}

export const GUIDES: GuideItem[] = [
  {
    slug: "windows",
    platform: "Windows",
    seoTitle: "Windows 机场使用教程：Clash Verge Rev 安装与订阅导入指南 - TiziNet.club",
    metaDescription:
      "面向 Windows 10/11 用户的机场客户端完整配置教程：从 GitHub 官方下载 Clash Verge Rev、导入订阅链接、开启系统代理与 TUN 模式说明。",
    h1: "Windows 客户端使用教程：Clash Verge Rev 安装与配置",
    directAnswer:
      "在 Windows 10/11 上，目前最主流且开源可查的选择是内置 Mihomo 内核的 Clash Verge Rev。只需完成「下载安装包 → 导入机场订阅 → 选择节点并开启系统代理」三步即可连接。",
    prerequisites: [
      "一台运行 Windows 10 或 Windows 11（64 位）的电脑。",
      "一条来自机场服务商面板的 Clash / Mihomo 订阅链接。",
      "尽量关闭其它冲突的代理或 VPN 软件，避免系统代理端口相互覆盖。"
    ],
    sections: [
      {
        id: "download",
        heading: "第一步：从官方开源仓库下载客户端",
        paragraphs: [
          "请优先从 GitHub 官方开源仓库（clash-verge-rev/clash-verge-rev）的 Releases 页面下载安装包，切勿从不知名的第三方下载站获取经过打包篡改的客户端。",
          "普通 64 位 Windows 电脑通常选择 x64-setup.exe 安装包，双击按默认提示安装完成即可。"
        ],
        bullets: [
          "官方开源仓库：https://github.com/clash-verge-rev/clash-verge-rev",
          "安装过程中如系统弹出网络权限确认，建议勾选允许专用与公用网络访问。"
        ]
      },
      {
        id: "import-sub",
        heading: "第二步：导入机场订阅链接",
        paragraphs: [
          "登录你所购买机场的用户面板，复制对应的「Clash 订阅地址」。打开 Clash Verge Rev 后，点击左侧菜单栏的「订阅（Profiles）」，将链接粘贴到顶部输入框并点击「导入」。",
          "导入成功后，点击新出现的配置卡片使其处于激活高亮状态，建议同时检查「更新间隔」，保持定期拉取最新节点列表。"
        ]
      },
      {
        id: "select-node-and-enable",
        heading: "第三步：选择节点与开启系统代理",
        paragraphs: [
          "切换到左侧「代理（Proxies）」页面，确认顶部模式处于「规则（Rule）」模式——该模式会自动让国内网站直连，只将海外流量转发至机场节点。",
          "在下方策略组中点击测速按钮查看各地区延迟，挑选一个延迟较低的香港、日本、新加坡或美国节点。最后回到「设置（Settings）」或主页，打开「系统代理（System Proxy）」开关即可在浏览器中使用。"
        ]
      },
      {
        id: "tun-mode",
        heading: "进阶：何时需要开启 TUN 模式？",
        paragraphs: [
          "系统代理主要接管浏览器和遵循系统代理设置的软件。如果你发现终端命令行（Git、npm、curl）、部分桌面 AI 应用或游戏客户端不走代理，则需要开启「TUN 模式」（虚拟网卡）。",
          "在 Clash Verge Rev 中开启 TUN 模式通常需要先安装服务模式（Service Mode）或以管理员权限运行。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy", "traffic-multiplier"],
    relatedTopicSlugs: ["beginner", "stable"],
    sources: ["Clash Verge Rev 官方 GitHub 开源文档（2026-12 核验）"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "android",
    platform: "Android",
    seoTitle: "Android 安卓手机机场教程：sing-box 与 v2rayNG 导入配置步骤 - TiziNet.club",
    metaDescription:
      "Android 安卓手机配置机场节点与 VPN 订阅的实用指南，对比 sing-box 与 v2rayNG 的适用协议及导入注意事项。",
    h1: "Android 安卓端使用教程：订阅导入与基础分流设置",
    directAnswer:
      "Android 端推荐根据机场提供的协议选择客户端：若机场支持 sing-box 或 Hysteria2 等新协议，优先使用官方 sing-box 客户端；若以 VMess/Shadowsocks/VLESS 为主，v2rayNG 轻量且直观。",
    prerequisites: [
      "运行 Android 8.0 及以上版本的手机或平板。",
      "从 GitHub Releases 或 F-Droid 官方渠道获取 sing-box 或 v2rayNG APK。",
      "提前关闭系统自带省电限制，防止后台代理进程被系统杀掉。"
    ],
    sections: [
      {
        id: "choose-app",
        heading: "第一步：根据协议选择合适客户端",
        paragraphs: [
          "v2rayNG 长期专注 Shadowsocks、VMess、VLESS 与 Trojan，界面简洁且资源占用极低；而由 SagerNet 维护的 sing-box 则是新一代通用代理内核，对 Hysteria2、TUIC、Clash/sing-box 分流规则集支持更完善。"
        ],
        bullets: [
          "sing-box 官方文档：https://sing-box.sagernet.org/zh/",
          "Clash Meta for Android（Mihomo 内核衍生）同样适合习惯 Clash 规则的用户。"
        ]
      },
      {
        id: "import-config",
        heading: "第二步：导入订阅与更新节点",
        paragraphs: [
          "以 v2rayNG 为例：点击左上角菜单 →「订阅分组设置」→ 右上角「+」添加分组，将机场提供的通用订阅链接填入 URL 并保存；随后返回主界面点击右上角「更新订阅」即可拉取节点列表。",
          "如果使用 sing-box，在 Profiles 页面选择「New Profile → Remote」，填入机场提供的 sing-box 专用订阅链接即可。"
        ]
      },
      {
        id: "battery-and-routing",
        heading: "第三步：开启分流规则与后台保活",
        paragraphs: [
          "在安卓客户端设置中，建议启用「绕过局域网及中国大陆地址（Bypass LAN and China）」分流策略，减少国内 App 卡顿与额外流量消耗。",
          "另外，国产定制系统（如 MIUI、ColorOS、HarmonyOS）默认会在锁屏后清理后台 VPN 服务，建议在系统电池设置中将客户端设为「无限制 / 允许后台高耗电」。"
        ]
      }
    ],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2", "tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["beginner", "budget"],
    sources: ["sing-box 官方中文文档（https://sing-box.sagernet.org/zh/）"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "ios",
    platform: "iOS",
    seoTitle: "iOS 苹果手机机场教程：Shadowrocket（小火箭）订阅与分流设置 - TiziNet.club",
    metaDescription:
      "iPhone 与 iPad 用户使用 Shadowrocket（俗称小火箭）导入机场订阅、授权 VPN 配置与设置 Config 规则分流的详细步骤。",
    h1: "iOS 端 Shadowrocket（小火箭）配置教程",
    directAnswer:
      "iPhone/iPad 上最普及的客户端是 Shadowrocket（俗称“小火箭”）。需要通过非中国大陆区 Apple ID 在 App Store 正版购买下载，随后通过「+ → Subscribe」导入订阅并将全局路由设为 Config（配置）。",
    prerequisites: [
      "一台运行 iOS / iPadOS 的设备。",
      "一个非中国大陆区 Apple ID（如美区、港区等，用于从官方 App Store 下载正版 App，切勿使用来源不明的共享账号登录 iCloud）。",
      "一条兼容 Shadowrocket 或通用格式的服务商订阅链接。"
    ],
    sections: [
      {
        id: "install-app",
        heading: "第一步：安全获取正版客户端",
        paragraphs: [
          "在 App Store 中切换至非大陆地区账号后搜索「Shadowrocket」（开发者为 Shadow Launch Technology Limited），付费购买下载。",
          "安全提醒：登录外区账号下载软件时，仅在 App Store 右上角头像处切换商店账号，绝对不要在系统「设置」最顶部的 Apple ID / iCloud 处登录陌生共享账号，以免设备被远程锁机。"
        ]
      },
      {
        id: "add-subscribe",
        heading: "第二步：添加机场订阅",
        paragraphs: [
          "复制机场面板的订阅链接，打开 Shadowrocket，点击右上角的「+」号，类型（Type）选择「Subscribe（订阅）」，将链接粘贴到 URL 栏，备注可填写机场名称，点击右上角「完成」。",
          "回到首页下拉刷新或点击订阅旁边的刷新图标，即可自动同步全部节点。部分机场面板也支持在 Safari 中点击「一键导入到 Shadowrocket」。"
        ]
      },
      {
        id: "routing-and-connect",
        heading: "第三步：设置规则分流并开启连接",
        paragraphs: [
          "在首页找到「全局路由（Global Routing）」选项，强烈建议设置为「配置（Config）」，而不是「代理（Proxy）」。设置为「配置」后，软件会按内置规则让国内微信、支付宝等 App 直连，仅代理海外域名。",
          "最后在节点列表中选中目标节点（可先点击「连通性测试」检查响应），拨动顶部主开关，按系统提示点击「允许」添加 VPN 配置并完成面容/密码验证即可。"
        ]
      }
    ],
    relatedGlossarySlugs: ["traffic-multiplier", "shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["beginner", "streaming"],
    sources: ["iOS 网络扩展机制与 Shadowrocket 公开配置规范整理（2026-12 核验）"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "macos",
    platform: "macOS",
    seoTitle: "macOS 苹果电脑机场教程：Clash Verge Rev 配置与 TUN 模式说明 - TiziNet.club",
    metaDescription:
      "MacBook 与 iMac（Apple Silicon / Intel）安装 Clash Verge Rev、导入机场订阅及在终端开启代理的完整指引。",
    h1: "macOS 端使用教程：Clash Verge Rev 与系统代理设置",
    directAnswer:
      "macOS 用户（含 M1/M2/M3/M4 芯片与 Intel Mac）可直接安装 Clash Verge Rev 桌面端。Apple Silicon 机型需选择 aarch64.dmg 安装包；日常浏览器使用系统代理即可，开发场景按需开启 TUN 模式。",
    prerequisites: [
      "确认 Mac 处理器架构：Apple Silicon（M 系列芯片）选 aarch64，老款 Intel 芯片选 x64。",
      "一条 Clash / Mihomo 订阅链接。"
    ],
    sections: [
      {
        id: "mac-install",
        heading: "第一步：区分芯片架构并完成安装",
        paragraphs: [
          "前往 clash-verge-rev GitHub Releases 页面下载对应版本的 .dmg 磁盘映像，将图标拖入 Applications（应用程序）文件夹。",
          "首次打开若遇到 macOS 提示无法验证开发者，可在系统设置「隐私与安全性」中确认允许打开（仅限确认从官方开源 Releases 下载的文件）。"
        ]
      },
      {
        id: "mac-import",
        heading: "第二步：导入订阅与开启系统代理",
        paragraphs: [
          "进入「订阅」页面粘贴机场提供的 Clash 订阅地址并导入激活；在「代理」页面确认模式为「规则（Rule）」并选择常用节点，随后开启「系统代理」。",
          "开启后可在菜单栏右上角看到客户端托盘图标，方便随时切换节点或临时关闭代理。"
        ]
      },
      {
        id: "mac-terminal",
        heading: "第三步：开发终端代理补充说明",
        paragraphs: [
          "macOS 下的 Terminal 或 iTerm2 默认不自动读取系统 HTTP 代理，除非开启 TUN 模式或在终端内临时导出环境变量（如端口 7897，具体以客户端设置为准）："
        ],
        codeBlock: "export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897"
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy", "iepl-iplc"],
    relatedTopicSlugs: ["premium", "ai"],
    sources: ["Clash Verge Rev GitHub Releases 架构说明（2026-12 核验）"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "subscription-and-rules",
    platform: "通用配置",
    seoTitle: "机场订阅链接使用与规则分流基础教程：直连、代理与兜底策略 - TiziNet.club",
    metaDescription:
      "详解机场订阅链接工作原理、Rule 规则分流模式与 Global 全局模式差异，以及如何防止 AI 服务因 IP 跳变触发风控。",
    h1: "订阅格式与分流规则基础教程",
    directAnswer:
      "订阅链接本质上是动态托管服务器列表与分流规则的 URL。日常使用必须开启「规则（Rule）」分流模式而非「全局（Global）」，并将 AI 服务规则固定指向特定国家分组。",
    prerequisites: [
      "已安装至少一款主流客户端（Clash Verge Rev、Shadowrocket 或 sing-box）。",
      "已持有至少一条机场订阅链接。"
    ],
    sections: [
      {
        id: "what-is-sub",
        heading: "订阅链接里包含什么？",
        paragraphs: [
          "机场节点的 IP、端口或域名可能会定期维护更新。通过订阅链接，客户端只需要定期发起一次拉取请求，就能同步全部节点地址、加密方式与分流规则，无需手动一条条修改。"
        ]
      },
      {
        id: "rule-vs-global",
        heading: "为什么不要长期开全局（Global）？",
        paragraphs: [
          "在「全局模式」下，国内网银、淘宝、微信图片甚至局域网请求都会绕道境外节点再返回，不仅延迟飙升，还会白白消耗昂贵的机场流量配额。",
          "「规则模式（Rule）」则会匹配 GeoIP 与域名清单：国内域名直接走本地宽带（DIRECT），海外受限域名走代理策略组（PROXY），特定广告域名拦截（REJECT）。"
        ]
      },
      {
        id: "ai-pinning",
        heading: "如何为 ChatGPT / Claude 固定分流节点？",
        paragraphs: [
          "许多订阅配置文件内置了专门的「AI / OpenAI」策略组。建议不要将该策略组设为「自动测速切换（url-test）」，因为自动测速可能会让你的账号在 10 分钟内从日本 IP 跳到美国或新加坡 IP，容易触发 AI 平台风控。手动固定为一个可用的美国、日本或新加坡节点通常更稳妥。"
        ]
      }
    ],
    relatedGlossarySlugs: ["traffic-multiplier", "shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["ai", "stable"],
    sources: ["Mihomo / sing-box 规则分流公开配置规范（2026-12 核验）"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "how-to-choose-vpn-airport",
    category: "选购指南",
    seoTitle: "如何挑选靠谱的 VPN 与机场节点：6 项公开指标核查清单 - TiziNet.club",
    metaDescription:
      "不靠吹嘘测速图，教你用线路类型、计费周期、倍率规则、协议支持、设备限制与防跑路原则 6 项可核查指标挑选机场与 VPN 节点。",
    h1: "如何挑选靠谱的 VPN 与机场节点：6 项公开指标核查清单",
    directAnswer:
      "挑选机场与 VPN 节点时，应重点核查 6 项公开事实：是否支持月付或按量、线路属于直连/公网中转还是 IEPL 专线、节点是否存在流量倍率、支持的协议与客户端生态、同时在线设备上限，以及是否具备备用容灾策略。",
    sections: [
      {
        id: "check-billing",
        heading: "1. 先看计费周期：必须能小额试错",
        paragraphs: [
          "无论商家宣传多么诱人，对新手而言「支持月付」或「低门槛按量包」是硬性前提。强制年付起步且不提供月付的套餐，一旦遇到本地运营商不兼容或中途失联，试错成本极高。"
        ]
      },
      {
        id: "check-line",
        heading: "2. 区分线路类型：直连、CN2 GIA 与 IEPL 专线",
        paragraphs: [
          "普通直连或廉价公网中转在白天往往也很快，但真正的差异出现在晚高峰 20:00–23:00。IEPL 内网专线和 CN2 GIA 优化线路在抗跨网拥塞方面更具结构优势，但价格也显著高于公网中转。"
        ]
      },
      {
        id: "check-multiplier",
        heading: "3. 核对流量倍率与实际每 GB 成本",
        paragraphs: [
          "标称「每月 200GB ¥20」如果主力节点是 2 倍率，实际可用只有 100GB。计算真实成本时一定要用「价格 ÷ (标称流量 ÷ 主流节点倍率)」。"
        ]
      },
      {
        id: "check-protocol",
        heading: "4. 协议与第三方开源客户端兼容性",
        paragraphs: [
          "优先选择提供标准 Clash、Shadowrocket 或 sing-box 订阅的服务商。只有标准通用订阅，才方便你在同一客户端里同时维护主力和备用两条机场线路。"
        ]
      },
      {
        id: "check-devices",
        heading: "5. 确认同时在线设备数 / IP 限制",
        paragraphs: [
          "许多高端专线机场对同时在线 IP 数限制在 2–3 个。如果手机+电脑在公司和家里使用不同网络出口，需要提前算好并发数，避免账号因超限被暂时阻断。"
        ]
      },
      {
        id: "check-backup",
        heading: "6. 永远遵循「双机场」备用原则",
        paragraphs: [
          "没有任何机场能保证全年 365 天零维护、零波动。最稳健的方案是：一家主力专线（如隐形人、灵猫、闪跃 FlashLeap 或微风网络 Breezenet）+ 一家低成本不限时备用（例如飞V ¥29/200GB 不限时套餐），平时互不干扰，紧急时一键切换。"
        ]
      }
    ],
    faq: [
      {
        q: "为什么网上的单线程测速图不能当作唯一选购依据？",
        a: "测速图只反映测试者当时所在省份、所用宽带运营商在某几秒内的峰值带宽，并不代表你所在城市晚高峰的稳定性，更不能证明长期运维可靠性。"
      }
    ],
    relatedTopicSlugs: ["beginner", "stable"],
    relatedGuideSlugs: ["windows", "ios"],
    relatedGlossarySlugs: ["iepl-iplc", "traffic-multiplier"],
    sources: ["TiziNet.club 编辑部公开选型评估框架（2026-12）"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "per-gb-cost-and-multiplier",
    category: "成本分析",
    seoTitle: "性价比机场怎么算账：每 GB 成本、流量倍率与周期差异解析 - TiziNet.club",
    metaDescription:
      "教你正确计算性价比机场的真实每 GB 单价，揭示流量倍率陷阱、年付折算误区以及不限时按量计费的适用边界。",
    h1: "性价比机场怎么算账：每 GB 成本、流量倍率与计费周期解析",
    directAnswer:
      "真实每 GB 成本 = 套餐实际周期总价 ÷（实际可用流量 GB），其中「实际可用流量 = 标称流量 ÷ 主力节点倍率」。此外，年付折算单价不能直接与月付对比，不限时按量包也不能和每月清零的套餐混排。",
    sections: [
      {
        id: "formula",
        heading: "一、核心计算公式与倍率陷阱",
        paragraphs: [
          "假设某套餐月付 ¥24、标称 144GB（如隐形人纯专线入门版），若全节点均为 1 倍率，实际每 GB 成本为 24 ÷ 144 ≈ ¥0.167/GB；而部分机场月付仅 ¥8 却含 200GB（如微风网络 Breezenet 入门版），单价低至 ¥0.040/GB。",
          "如果某些机场标称「每月 200GB ¥20」但主力节点暗藏 2.5 倍率，实际只能跑 80GB，真实单价其实达到 ¥0.250/GB。计算时务必用「周期价格 ÷（标称流量 ÷ 主流倍率）」。"
        ]
      },
      {
        id: "cycle-compare",
        heading: "二、月付、年付与不限时按量为什么不能混排？",
        paragraphs: [
          "1. 月付套餐按自然月清零：如果本月只用了 20GB，剩余流量也会在账单日清零，对低频用户来说实际单价反而升高。",
          "2. 年付折算套餐（例如飞猫云年付折算约 ¥7/月、萤火虫年付折算约 ¥8/月）虽然月均较低，但需要一次性支付全年费用，不能直接当作可按月单买的月付价。",
          "3. 不限时按量套餐（如飞V ¥29/200GB 永久不清零）适合轻度或应急备用，但它与每月重置的包月套餐计费逻辑不同，在排行榜中必须单独分开对比。"
        ]
      },
      {
        id: "usage-estimate",
        heading: "三、如何估算自己每月需要多少流量？",
        paragraphs: [
          "• 仅网页文字检索、邮件、日常 AI 对话：每月 10GB–30GB 通常足够。",
          "• 兼顾社交图片、Git 代码拉取与偶尔 1080p 视频：建议 100GB–200GB/月。",
          "• 频繁观看 YouTube / Netflix 4K 超清视频或大体积云盘同步：每小时 4K 视频可消耗 5–7GB，建议 400GB–1000GB/月。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "streaming"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["各品牌公开套餐规则整理与 TiziNet.club 成本折算模型"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "iepl-vs-cn2-gia-vs-direct",
    category: "线路科普",
    seoTitle: "IEPL 专线、CN2 GIA 与公网中转线路有什么区别？ - TiziNet.club",
    metaDescription:
      "通俗解析机场介绍中常见的 IEPL/IPLC 国际专线、CN2 GIA 优化直连与公网隧道中转之间的网络路径差异、成本区别与适用人群。",
    h1: "IEPL 专线、CN2 GIA 与公网中转线路差异详解",
    directAnswer:
      "三者核心差异在于跨境段走「国际公网」还是「运营商内部专线」：公网中转跨境仍需经受公网高峰拥塞；CN2 GIA 是电信高质量优化公网路由；IEPL 则是运营商级点对点内网专线，抗跨境抖动能力最强但带宽成本也最高。",
    sections: [
      {
        id: "public-relay",
        heading: "1. 普通直连与公网隧道中转",
        paragraphs: [
          "直连是由本地网络直接连向海外 VPS；公网中转则是先连到国内某一台高带宽服务器，再通过公网转发到海外落地服务器。中转缓解了单家本地宽带直连绕路的问题，但由于国内出口到海外机房这一段仍然走普通国际公网，在晚高峰拥塞时仍可能出现丢包。"
        ]
      },
      {
        id: "cn2-gia",
        heading: "2. CN2 GIA（电信精品优化直连）",
        paragraphs: [
          "CN2 GIA（Global Internet Access）属于中国电信下一代承载网（AS4809）的高优先级商业线路。相比普通 163 骨干网，它在出国链路拥堵时享有高优先级调度，适合海外单机房或美西直连优化场景。"
        ]
      },
      {
        id: "iepl-line",
        heading: "3. IEPL / IPLC 国际内网专线",
        paragraphs: [
          "IEPL/IPLC（国际以太网/私用专线）本质上是向基础电信运营商采购的点对点二层内网传输通道。国内入口服务器收到加密数据后，通过内网专线直接送达香港或海外落地机房，绕开了拥挤的公网国际出口，延迟抖动与晚高峰丢包率显著更可控。代表服务商包括隐形人、微风网络 Breezenet、灵猫、闪跃 FlashLeap、跨界与无忧。"
        ]
      }
    ],
    relatedTopicSlugs: ["premium", "stable"],
    relatedGuideSlugs: ["macos", "windows"],
    relatedGlossarySlugs: ["iepl-iplc", "cn2-gia"],
    sources: ["中国电信 AS4809 公开架构资料及网络传输基础科普"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "monthly-vs-annual-risk",
    category: "风险控制",
    seoTitle: "买机场选月付还是年付？风险控制与双机场容灾策略 - TiziNet.club",
    metaDescription:
      "分析为什么绝大多数行业老用户都建议月付起步，何时可以考虑季付/年付，以及如何用最小成本构建双机场热备。",
    h1: "购买机场应该选月付还是年付？风险评估与备用策略",
    directAnswer:
      "新接触任何一家机场时，99% 的情况下都建议从「月付」或「小额按量包」开始。即使在确认某家服务商长期稳定后，单次预付周期也建议控制在季度以内，并用第二家低成本按量机场作为容灾备份。",
    sections: [
      {
        id: "why-monthly",
        heading: "为什么月付是核心安全边界？",
        paragraphs: [
          "商业机场受上游专线政策变动、域名封锁、运营团队变更与资金链等多重因素影响，历史运营时间长并不等同于未来绝对不会出现故障或跑路。月付把最大单次损失锁定在几十元人民币以内，是最简单有效的风控手段。"
        ]
      },
      {
        id: "when-annual",
        heading: "什么情况下才考虑季付或年付？",
        paragraphs: [
          "只有同时满足两个条件时，才值得考虑长周期折扣：1）自己已经先通过至少 1–2 个月付周期验证过本地三网兼容度；2）确认日常用量与设备并发数长期稳定（例如飞猫云、萤火虫虽然有年付折算低价，仍建议先按月付版本试用后再决定）。"
        ]
      },
      {
        id: "dual-airport",
        heading: "推荐的「1+1」低成本容灾配置",
        paragraphs: [
          "主力机场负责日常 95% 的办公、AI 与流媒体流量（如微风网络 Breezenet、隐形人或灵猫按月续费）；备用机场选用飞V ¥29/200GB 不限时流量包放在客户端订阅列表里，平时几乎零消耗，只在主力临时维护或特殊时期顶上。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "budget", "stable"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["TiziNet.club 编辑部用户风险提示指南"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "ai-and-streaming-ip-guide",
    category: "应用适配",
    seoTitle: "访问 ChatGPT 与流媒体对 VPN 节点 IP 有哪些要求？ - TiziNet.club",
    metaDescription:
      "解释为什么有些 VPN 节点能打开网页却打不开 ChatGPT 或 Netflix 自制剧，区分数据中心 IP、原生 IP 与住宅 ISP 落地。",
    h1: "AI 工具与流媒体访问对节点 IP 与地区的要求",
    directAnswer:
      "能否顺畅使用 ChatGPT、Claude 或观看 Netflix 非自制剧，主要取决于出口 IP 的「归属地区」和「IP 声誉（数据中心 IP 还是住宅/原生 ISP IP）」，而不是节点测速能跑多少兆。",
    sections: [
      {
        id: "region-restrictions",
        heading: "一、地区限制：为什么香港节点常被 AI 拒之门外？",
        paragraphs: [
          "OpenAI（ChatGPT）与 Anthropic（Claude）对服务可用国家/地区有明确列表，香港与部分地区并不在支持名单内。如果你在客户端开启自动选择节点连上了香港，往往会直接提示地区不可用。因此 AI 分流组必须固定指向美国、日本、新加坡或台湾等支持地区。"
        ]
      },
      {
        id: "ip-types",
        heading: "二、机房 IP、原生 IP 与家宽/商宽 IP 的区别",
        paragraphs: [
          "• 普通数据中心（IDC）IP：成本最低，但大量代理用户共用同一个机房 IP 段，极易被 Cloudflare 或流媒体风控标记，频繁弹出验证码或只显示 Netflix 自制剧。",
          "• 原生 IP / 家宽（ISP）IP：注册归属地与所在机房一致，或通过原生双 ISP 落地提供高信誉出口（如隐形人、灵猫部分落地节点）。这类 IP 信任度更高，能明显减少 AI 降智或账号风控概率。"
        ]
      },
      {
        id: "client-tips",
        heading: "三、客户端日常防风控习惯",
        paragraphs: [
          "尽量为 AI 网站单独绑定一个固定的国家节点，不要频繁在美、日、新、欧之间来回切换登录同一个账号；同时保持浏览器时区或语言环境不发生剧烈异常。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "streaming"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["OpenAI 支持地区公开说明与网络 IP 归属基础原理"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  }
];

export const GLOSSARY: GlossaryItem[] = [
  {
    slug: "iepl-iplc",
    term: "IEPL / IPLC 专线",
    seoTitle: "什么是 IEPL 与 IPLC 国际专线？原理与特点科普 - TiziNet.club",
    metaDescription:
      "简明解释机场评测中常见的 IEPL 与 IPLC 国际内网专线是什么意思，它们为什么比普通公网更贵且晚高峰更稳。",
    h1: "什么是 IEPL 与 IPLC 专线",
    shortDef: "运营商提供的点对点跨境内网传输通道，不经过拥堵的公网国际出口，延迟和抖动更可控。",
    sections: [
      {
        id: "definition",
        heading: "基本定义",
        paragraphs: [
          "IPLC（International Private Leased Circuit，国际私用出租线路）与 IEPL（International Ethernet Private Line，国际以太网专线）都是企业级点对点跨境专线。两者核心原理相似：用户先连接位于中国大陆的 BGP 入口服务器，数据随后进入运营商的内部跨境专线直达香港或海外机房，再由落地服务器转发到目标网站。"
        ]
      },
      {
        id: "pros-cons",
        heading: "优点与成本代价",
        paragraphs: [
          "因为跨境这一段不参与普通宽带在晚高峰抢占公网出口带宽的竞争，IEPL 专线在丢包率和延迟稳定性上优势显著；但企业专线带宽按 Mbps 计费价格昂贵，因此全线 IEPL 机场很少出现十几元买上百 GB 月流量的超低价套餐。"
        ]
      }
    ],
    relatedGuideSlugs: ["windows", "macos"],
    relatedBlogSlugs: ["iepl-vs-cn2-gia-vs-direct"],
    sources: ["电信专线网络架构基础资料"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "cn2-gia",
    term: "CN2 GIA 线路",
    seoTitle: "什么是 CN2 GIA 线路？与普通线路的区别说明 - TiziNet.club",
    metaDescription:
      "科普电信 CN2 GIA（AS4809）精品网络路由的特点，以及它在跨境直连优化网络中的实际意义。",
    h1: "什么是 CN2 GIA 线路",
    shortDef: "中国电信 AS4809 精品承载网的高优先级直连线路，能有效缓解传统 163 骨干网晚高峰拥堵。",
    sections: [
      {
        id: "what-is-cn2",
        heading: "CN2 GT 与 CN2 GIA 的区别",
        paragraphs: [
          "中国电信早期国际出口主要走 AS4134（俗称 163 骨干网），晚高峰极易拥堵。CN2（ChinaNet Next Carrying Network，AS4809）是电信建设的下一代高质量承载网。",
          "其中 CN2 GT 仅在部分国际段走 CN2，而 CN2 GIA（Global Internet Access）从国内省级节点出口开始就尽量全程走高优先级的 AS4809 路由，且回程也走 59.43 节点，因此被称为美西直连的最优路由之一。"
        ]
      }
    ],
    relatedGuideSlugs: ["windows", "ios"],
    relatedBlogSlugs: ["iepl-vs-cn2-gia-vs-direct"],
    sources: ["AS4809 路由公开技术资料"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "traffic-multiplier",
    term: "流量倍率",
    seoTitle: "什么是机场节点流量倍率？如何计算实际可用流量 - TiziNet.club",
    metaDescription:
      "解释机场面板中的 1x、1.1x、2x 与 0.2x 流量倍率是什么意思，教你避开标称大流量低价套餐的倍率计算误区。",
    h1: "什么是流量倍率（Multiplier）",
    shortDef: "机场根据节点上游成本设置的流量扣减系数：实际扣除流量 = 真实使用流量 × 倍率。",
    sections: [
      {
        id: "how-it-works",
        heading: "倍率的实际影响",
        paragraphs: [
          "不同地区或线路成本差异巨大。机场为了在同一套套餐里平衡成本，会给高成本专线或特殊落地节点标注倍率（如 1.1x、1.5x、2x），或给普通节点标注低倍率（如 0.2x）。",
          "例如：使用 2x 节点观看 10GB 视频，账户流量会扣除 20GB；而使用 0.2x 实验节点下载 10GB 文件，账户仅扣除 2GB。本站《性价比排行榜》已按各品牌主流节点倍率自动折算实际可用流量。"
        ]
      }
    ],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedBlogSlugs: ["per-gb-cost-and-multiplier"],
    sources: ["主流商业机场面板计费通则整理"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "tun-mode-and-system-proxy",
    term: "系统代理与 TUN 模式",
    seoTitle: "客户端 TUN 模式与系统代理有什么区别？适用场景说明 - TiziNet.club",
    metaDescription:
      "对比 Clash Verge Rev 等客户端中系统代理（System Proxy）与虚拟网卡 TUN 模式的原理差异与使用建议。",
    h1: "系统代理与 TUN 虚拟网卡模式的区别",
    shortDef: "系统代理仅通知遵循系统设置的软件走代理端口；TUN 模式通过创建虚拟网卡接管系统绝大多数网络流量。",
    sections: [
      {
        id: "compare-modes",
        heading: "两种模式如何选择？",
        paragraphs: [
          "1. 系统代理（System Proxy）：修改操作系统内置的 HTTP/SOCKS 代理地址。浏览器（Chrome、Edge、Safari）会自动生效，资源占用低、开关迅速，适合 80% 的日常网页访问。",
          "2. TUN 模式（虚拟网卡）：在系统底层生成一个虚拟网络适配器，即使用户运行的命令行工具、Python 脚本、游戏或桌面客户端无视系统代理设置，流量依然能被可靠捕获并按规则分流。"
        ]
      }
    ],
    relatedGuideSlugs: ["windows", "macos", "android"],
    relatedBlogSlugs: ["how-to-choose-vpn-airport"],
    sources: ["Mihomo / sing-box 客户端官方配置文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "shadowsocks-trojan-hysteria2",
    term: "常见代理协议基础",
    seoTitle: "Shadowsocks、Trojan、VMess 与 Hysteria2 协议基础对比 - TiziNet.club",
    metaDescription:
      "面向普通用户科普常见机场传输协议（Shadowsocks、Trojan、VMess、Hysteria2、AnyTLS）的基本定位与客户端选择建议。",
    h1: "常见代理协议（SS / Trojan / VMess / Hysteria2）基础介绍",
    shortDef: "不同协议负责将客户端流量加密后传至机场节点，选择时主要看客户端是否兼容，而不必迷信单一协议名。",
    sections: [
      {
        id: "protocols-list",
        heading: "主流协议一览",
        paragraphs: [
          "• Shadowsocks (SS / SS-2022)：历史悠久、轻量高效，配合 IEPL/IPLC 内网专线时依然是主流选择之一（如隐形人、跨界、灵猫）。",
          "• Trojan / VLESS：现代加密与伪装传输主流，兼顾抗识别能力与高吞吐（如微风网络 Breezenet、暮光网络、浪网 WaveNet、全球云）。",
          "• VMess / V2Ray：V2Ray 生态经典加密协议，兼容性广。",
          "• Hysteria2：基于 QUIC (UDP) 的新世代协议（如隐形人支持），在存在一定丢包的公网环境中往往能通过拥塞控制策略保持较高吞吐；缺点是部分企业内网或运营商可能对高并发 UDP 有 QoS 限速。"
        ]
      }
    ],
    relatedGuideSlugs: ["android", "ios", "windows"],
    relatedBlogSlugs: ["how-to-choose-vpn-airport"],
    sources: ["sing-box / Mihomo 开源协议文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  }
];
