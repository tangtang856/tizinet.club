import { BlogArticle } from "./articles";

export const BLOG_BATCH_3: BlogArticle[] = [
  {
    slug: "gaming-airport-vs-game-booster",
    category: "场景方案",
    seoTitle: "海外游戏加速选机场节点还是专用游戏加速器？差异与适用边界 - TiziNet.club",
    metaDescription:
      "对比商业机场与专用游戏加速器（UU/雷神等）在游戏协议支持、UDP 稳定性、定价与日常网页使用上的核心区别。",
    h1: "打海外联机游戏：选机场节点还是专用游戏加速器？",
    directAnswer:
      "两者定位不同：如果你主要玩大型竞技端游（APEX、CS2、Valorant 等）且追求极致不掉帧与客服保障，专用游戏加速器只做单款游戏路由通常更稳定；如果你需要同时浏览海外网页、用 AI、看视频并兼顾 Switch/Steam 商店与轻度联机，IEPL/IPLC 专线机场一鱼多吃性价比更高。",
    sections: [
      {
        id: "gaming-tips",
        heading: "一、用机场玩联机游戏的必备条件",
        paragraphs: [
          "必须同时满足三点：① 节点走 IEPL/IPLC 低抖动专线（如隐形人、闪跃 FlashLeap、微风网络、灵猫）；② 开启客户端 TUN 模式并确认支持 UDP 转发；③ 优先连日服或港服物理距离较近的节点。"
        ]
      }
    ],
    relatedTopicSlugs: ["premium", "stable"],
    relatedGuideSlugs: ["lan-sharing-proxy", "windows-clash-tun"],
    relatedGlossarySlugs: ["iepl-iplc", "shadowsocks-trojan-hysteria2"],
    sources: ["游戏网络 UDP 传输与专线架构常识"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "family-multi-device-streaming-plan",
    category: "场景方案",
    seoTitle: "家庭多设备（电视盒子+手机+平板+电脑）并发与套餐规划 - TiziNet.club",
    metaDescription:
      "全家 4–7 台设备同时连网看 4K 视频、刷网页时如何避免触发在线设备超限及月底流量见底。",
    h1: "家庭多设备上网：如何合理规划并发数与月度总流量",
    directAnswer:
      "家庭共享使用建议从两个维度选套餐：并发选择支持 5–8 台设备的套餐（如隐形人、浪网 WaveNet 或各品牌 6 台设备进阶版），流量选择 300–500GB 档位（如微风网络进阶版 500GB、飞猫云 350GB 或梯子云 350GB）；有条件的家庭也可在客厅部署旁路由统一出口。",
    sections: [
      {
        id: "router-counting",
        heading: "一、家庭路由器接入怎么算设备数？",
        paragraphs: [
          "多台手机和电视在家里通过同一台路由器的旁路由出口连向机场时，服务端看到的是同一个宽带公网出口 IP，并发压力远小于出门各自用 5G 流量同时在线。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "premium"],
    relatedGuideSlugs: ["router-openwrt-passwall", "android-tv-box"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["家庭多终端流量估算及设备并发规则"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "hotel-public-wifi-vpn-security",
    category: "安全风控",
    seoTitle: "出差住酒店连接公共 Wi-Fi 时使用加密节点的隐私保护提示 - TiziNet.club",
    metaDescription:
      "分析机场、高铁与酒店公共无线网络面临的中间人嗅探风险，说明开启 Trojan/VLESS/SS 加密传输时的安全边界。",
    h1: "出差连酒店/咖啡厅公共 Wi-Fi：代理加密能保护什么？",
    directAnswer:
      "连接未加密或多人共用的酒店 Wi-Fi 时，本地到机场入口服务器之间的流量全部经过强加密隧道（VLESS/Trojan/SS），同网络下的其他设备无法窥探你访问的内容与数据；但对于国内网站，规则分流默认直连，依赖网站自身的 HTTPS 加密。",
    sections: [
      {
        id: "portal-login",
        heading: "一、连接酒店认证 Wi-Fi 的顺序",
        paragraphs: [
          "住酒店时先关闭代理软件开关，连接 Wi-Fi 并弹出网页完成手机号或房间号 Captive Portal 认证，确认正常上网后再打开代理开关，否则会导致认证弹窗打不开。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "beginner"],
    relatedGuideSlugs: ["ios", "android"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["Wi-Fi Captive Portal 认证机制与加密隧道原理"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "mobile-hotspot-sharing-proxy",
    category: "使用技巧",
    seoTitle: "手机开热点给平板或笔记本电脑共享代理网络的注意事项 - TiziNet.club",
    metaDescription:
      "为什么手机开着小火箭或 Clash，笔记本连手机热点后却发现笔记本无法翻墙？解释系统热点与本地代理端口原理。",
    h1: "手机开热点给电脑：为什么电脑并没有同步走代理？",
    directAnswer:
      "Android 与 iOS 出于系统网络隔离机制，手机本身运行的 VPN 客户端默认只接管本机应用，不会把个人热点（Tethering）转发的流量直接送进代理隧道。最简单的办法是在笔记本电脑本地单独运行 Clash Verge Rev，或按客户端说明开启局域网代理并配置电脑端手动 HTTP 代理。",
    sections: [
      {
        id: "best-way",
        heading: "一、更推荐的做法：各端独立跑客户端",
        paragraphs: [
          "电脑直接跑自己的客户端不仅分流更精准、网速损耗更低，而且方便单独调试终端和浏览器规则；在 4–6 台设备并发限额内完全无需共用热点转发。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner"],
    relatedGuideSlugs: ["lan-sharing-proxy", "windows"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["iOS / Android 个人热点网络路由隔离机制"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "wifi-to-5g-network-switch-reconnect",
    category: "使用技巧",
    seoTitle: "手机从 Wi-Fi 切换到 4G/5G 时节点短暂断流怎么处理？ - TiziNet.club",
    metaDescription:
      "解释出门离开家里 Wi-Fi 瞬间移动网络切换导致长连接断开的原因，以及客户端自动重连与协议选择建议。",
    h1: "离开家里 Wi-Fi 切到 5G 时代理卡死？原因与应对方法",
    directAnswer:
      "当手机从家里 Wi-Fi 切换到户外 5G 时，本地公网 IP 与底层出口完全改变，原有的 TCP/TLS 长连接必须断开重建；部分老旧连接未及时超时销毁会导致网页卡住几秒。通常等待 2–3 秒或快速开关一次飞行模式/代理开关即可恢复。",
    sections: [
      {
        id: "quicker-recovery",
        heading: "一、缩短切换卡顿的小习惯",
        paragraphs: [
          "支持多路复用的 VLESS / Trojan 或基于 UDP 的 Hysteria2 在网络切换后重连握手通常更轻快；避免开着大文件下载跨出门切换网络。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable"],
    relatedGuideSlugs: ["android-keep-alive", "ios-shadowrocket-sub-update"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["移动端网络切换（Wi-Fi to Cellular）Socket 重建机制"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "why-cloudflare-shows-captcha",
    category: "分流排障",
    seoTitle: "为什么打开某些海外网站总是弹出 Cloudflare 真人验证（Turnstile）？ - TiziNet.club",
    metaDescription:
      "解释 Cloudflare 防火墙根据共享出口 IP 声誉、请求频率与浏览器指纹触发验证的原理，及换节点实操方法。",
    h1: "为什么访问海外网页总弹出 Cloudflare 真人验证？",
    directAnswer:
      "大量代理用户共用少数热门机房出口 IP 访问同一网站时，该 IP 在 Cloudflare 安全评分库中的风险分值会升高，从而对所有来自该 IP 的访客弹出 Turnstile 验证。遇到反复弹窗时，切换到一个较少人用的地区或冷门编号节点通常立即改善。",
    sections: [
      {
        id: "native-isp-benefit",
        heading: "一、原生/双 ISP 落地的缓解作用",
        paragraphs: [
          "具备原生或双 ISP 落地的节点（如隐形人、灵猫等部分节点）IP 声誉基线更接近正常家庭宽带，日常触发频次相对低于纯数据中心节点。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "premium"],
    relatedGuideSlugs: ["ai-client-routing-setup"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["Cloudflare IP Reputation 与 WAF 触发基础原理"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "lan-multiple-pcs-ip-limit",
    category: "使用技巧",
    seoTitle: "同一局域网多台电脑共用一个机场账号如何避免误触发限制？ - TiziNet.club",
    metaDescription:
      "工作室或寝室同 Wi-Fi 下几台电脑同时运行客户端时，如何在设备并发数限额内合规、安全地配置节点。",
    h1: "同 Wi-Fi 下多台电脑使用同一套餐：并发限额与共用提示",
    directAnswer:
      "如果只有个人 2–4 台设备，在每台设备上正常登录即可（如 4–6 台或 5–8 台设备档位均够用）；若宿舍或小团队多人高并发下载，请勿用单个 3–4 台限制的低端账号超限硬撑，应选购高并发档位或各自独立购买低门槛月付账号（低至 ¥4.9–¥8/月）。",
    sections: [
      {
        id: "cost-math",
        heading: "一、人均独立账号往往更稳更便宜",
        paragraphs: [
          "如微风网络 ¥8/200GB 或飞V ¥4.9/100GB 本身月费已极低，每人独立账号既不会互相抢带宽、也不用担心触犯合租审计被封。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "premium"],
    relatedGuideSlugs: ["lan-sharing-proxy"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["TiziNet.club 设备并发管理建议"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "native-ip-vs-dns-unlock-difference",
    category: "流媒体",
    seoTitle: "流媒体解锁标识「原生 IP」与「DNS 解锁」有什么区别？ - TiziNet.club",
    metaDescription:
      "拆解机场宣传中「原生 IP 解锁」与「中转机房 + DNS 劫持解锁」两种流媒体实现技术方案的原理与稳定性差异。",
    h1: "流媒体解锁科普：原生 IP 落地 vs DNS 解锁技术差异",
    directAnswer:
      "「原生 IP」是落地服务器本身自带的目标国家本土 ISP 或原生注册 IP，所有流量直接从该 IP 出去；而「DNS 解锁」则是把普通机房节点访问 Netflix/Disney+ 的请求，通过内部代理 DNS 转发到另一台专门买来的小流量解锁机出口。两者平时都能看剧，但原生/双 ISP IP 在面对 AI 平台严格风控时往往更有优势。",
    sections: [
      {
        id: "how-to-tell",
        heading: "一、如何查看自己实际使用的出口",
        paragraphs: [
          "用普通查询站（如 ipinfo.io）查看的是主节点出口 IP；流媒体解锁流量的路由则在后台静默完成，稳定期间无需干预。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "ai"],
    relatedGuideSlugs: ["ai-client-routing-setup"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["流媒体解锁通用代理架构解析"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "dns-leak-and-dns-poisoning-explained",
    category: "分流排障",
    seoTitle: "什么是 DNS 泄露与 DNS 污染：为什么规则分流必须配好远程 DNS？ - TiziNet.club",
    metaDescription:
      "通俗讲解浏览器访问海外域名时如果本地运营商先拦截返回假 IP（DNS 污染）或暴露真实请求（DNS 泄露）会发生什么，以及 Clash/sing-box 如何解决。",
    h1: "DNS 污染与 DNS 泄露科普：分流客户端是怎么解决它们的？",
    directAnswer:
      "当你输入一个海外网址时，如果客户端直接用本地运营商 DNS 查询，就可能拿到错误 IP 或直接超时（DNS 污染）；同时向国内 DNS 查询海外域名也会暴露你的访问意图（DNS 泄露）。现代客户端（Clash Verge Rev / sing-box）通过「国内域名走阿里/腾讯 DoH、海外域名走 Fake-IP 或远程加密 DoH 经代理查询」彻底解决了这两个问题。",
    sections: [
      {
        id: "default-safe",
        heading: "一、日常需要注意什么",
        paragraphs: [
          "不要随意删除机场订阅自带的 dns 配置块；在开启 TUN 模式时保持 enhanced-mode: fake-ip 即可获得完善防污染与低解析延迟。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "ai"],
    relatedGuideSlugs: ["dns-fakeip-vs-redir"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Mihomo DNS 调度机制与 DoH/DoT 标准"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "fake-ip-pros-and-lan-issues",
    category: "分流排障",
    seoTitle: "Fake-IP 模式为什么打开网页更快，又为什么偶尔让局域网设备失联？ - TiziNet.club",
    metaDescription:
      "解释 Clash/sing-box 中 198.18.0.0/16 保留地址池的工作机理，以及局域网内网域名打不开时如何添加 fake-ip-filter。",
    h1: "Fake-IP 原理详解：提速秘密与局域网冲突解决办法",
    directAnswer:
      "Fake-IP 省去了客户端本地等待海外 DNS 解析结果的往返时间，直接先返回一个 198.18.x.x 假地址让浏览器马上发请求，再把域名直接随连接传给海外节点解析，因此网页首屏响应明显更快。只有当你要访问公司内网或路由器后台域名时，需要在 fake-ip-filter 放行这些内网域名。",
    sections: [
      {
        id: "filter-example",
        heading: "一、添加内网域名过滤示例",
        paragraphs: [
          "主流机场订阅一般已在 fake-ip-filter 内放行 *.lan、*.local 及各大网银域名，极少数自建内网域名手动追加即可。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable"],
    relatedGuideSlugs: ["dns-fakeip-vs-redir"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["RFC 2544 (198.18.0.0/15) 与 Mihomo Fake-IP 文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "rule-vs-global-vs-direct-modes",
    category: "基础科普",
    seoTitle: "规则（Rule）、全局（Global）与直连（Direct）三种代理模式全解析 - TiziNet.club",
    metaDescription:
      "全面对比代理客户端最核心的三个运行模式按钮：什么时候用 Rule、什么时候临时用 Global、什么时候切 Direct。",
    h1: "Rule、Global 与 Direct 三种代理模式到底有什么区别？",
    directAnswer:
      "日常 99% 的时间请放在「规则（Rule）」模式（国内直连、海外走节点）；「全局（Global）」强制所有流量走选定节点，仅在排查某冷门海外小网站是否漏掉分流规则时临时测试使用；「直连（Direct）」则相当于完全不经过任何海外节点，用于临时对比本地直连网络状态。",
    sections: [
      {
        id: "common-mistake",
        heading: "一、新手最常见误操作",
        paragraphs: [
          "注意 Global 模式下客户端顶部常有一个名为 GLOBAL 的单独策略组，如果切到 Global 却没在 GLOBAL 组选对海外节点（默认停在 DIRECT），同样上不去外网。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner"],
    relatedGuideSlugs: ["subscription-and-rules", "windows"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Clash / Mihomo 运行模式官方说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "why-domestic-apps-slow-with-proxy",
    category: "分流排障",
    seoTitle: "为什么开启代理后国内网银、淘宝或微信图片反而加载极慢？ - TiziNet.club",
    metaDescription:
      "排查开启代理后国内软件变慢的三大常见原因：误开全局模式、分流规则库老旧遗漏域名，以及系统 DNS 被异常劫持。",
    h1: "开了机场后淘宝、微信变卡？3 步快速恢复国内满速",
    directAnswer:
      "国内软件变卡十有八九是流量被错误地绕到了海外节点。立即检查：① 客户端是否处于「规则（Rule）」模式（iOS 小火箭是否为「配置」）；② 安卓端是否在分应用代理中将微信/银行 App 设为绕过；③ 尝试更新一次机场订阅拉取最新国内直连规则表。",
    sections: [
      {
        id: "verify-in-connections",
        heading: "一、在客户端「连接（Connections）」页面眼见为实",
        paragraphs: [
          "打开 Clash Verge Rev 的「连接」页面，在搜索框输入 taobao 或 weixin，查看右侧命中规则是 DIRECT 还是 PROXY，一秒即可定位分流是否正常。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner"],
    relatedGuideSlugs: ["android-per-app-proxy", "subscription-and-rules"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["客户端连接日志排查指南"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "geoip-and-geosite-rules-explained",
    category: "基础科普",
    seoTitle: "GeoIP 与 GeoSite 规则库是什么：客户端怎么区分国内外网站？ - TiziNet.club",
    metaDescription:
      "解释代理软件内核里的 Country.mmdb / GeoIP.dat 与 GeoSite.dat 数据文件作用，以及定期更新规则库的重要性。",
    h1: "GeoIP 与 GeoSite 规则库科普：智能分流的底层字典",
    directAnswer:
      "GeoSite 是由开源社区维护的「域名分类字典」（记录哪些域名属于国内、Google、OpenAI 或 Netflix），而 GeoIP 则是「IP 地址归属国家数据库」（包含中国大陆分配的 IP 段 CN）。客户端正是靠这两份文件在毫秒级决定一条请求是走 DIRECT 还是走机场节点。",
    sections: [
      {
        id: "update-geo",
        heading: "一、定期更新 Geo 数据库的好处",
        paragraphs: [
          "国内新上线域名或云服务 IP 段调整时，在 Clash Verge Rev 设置里偶尔点击一次「更新 GeoData」，能保持分流命中率处于最新状态。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "stable"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["MetaCubeX meta-rules-dat 开源项目说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "open-source-vs-proprietary-clients",
    category: "安全风控",
    seoTitle: "开源通用客户端（Clash Verge / sing-box）与机场自研客户端怎么选？ - TiziNet.club",
    metaDescription:
      "客观对比开源通用客户端与机场官方定制客户端的优缺点：代码透明性、多机场切换能力 vs 新手零配置一键登录。",
    h1: "开源客户端 vs 机场官方客户端：各自适合哪类用户？",
    directAnswer:
      "极度看重安全透明、喜欢同时挂载多家机场并自由微调规则（如 AI 固定节点、分应用代理）的用户，务必选 Clash Verge Rev、sing-box 或 v2rayNG 等开源客户端；如果家里长辈或完全不想研究订阅概念，部分品牌（如浪网 WaveNet）提供的自研一键客户端上手门槛更低。",
    sections: [
      {
        id: "best-practice-client",
        heading: "一、推荐的长期进阶路径",
        paragraphs: [
          "即使初期用了自研客户端，也建议花 5 分钟在电脑或手机上学会使用 Clash Verge Rev / Shadowrocket 导入通用订阅，这样未来任何时候都能自由更换或搭配备用机场。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "stable"],
    relatedGuideSlugs: ["windows", "ios"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["开源软件安全审计通用原则"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "avoid-unofficial-modified-clients",
    category: "安全风控",
    seoTitle: "为什么不要下载来历不明的“魔改版/绿色集成版”代理客户端？ - TiziNet.club",
    metaDescription:
      "提醒用户警惕搜索引擎结果中伪装成 Clash 或小火箭官网的第三方打包下载站，防范内置后门、剪贴板劫持与订阅窃取。",
    h1: "警惕第三方下载站假冒客户端：只从 GitHub 官方或正版商店获取",
    directAnswer:
      "由于代理软件本身具备接管全系统网络流量的最高权限，搜索引擎排名靠前的“中文破解站/高速下载站”极易夹带木马、窃取剪贴板加密货币地址或偷走你的订阅节点。Windows/macOS/Android 务必核对 GitHub 开源仓库路径下载。",
    sections: [
      {
        id: "verify-sha256",
        heading: "一、安全下载三步校验",
        paragraphs: [
          "1. 认准开源项目官方 GitHub Releases（如 clash-verge-rev/clash-verge-rev、SagerNet/sing-box、2dust/v2rayNG）；2. 核对下载页提供的 SHA256 校验值；3. iOS 仅在官方 App Store 购买正版 Shadowrocket。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner"],
    relatedGuideSlugs: ["windows", "ios-apple-id-safety"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["开源软件供应链下载安全提示"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "ios-shared-apple-id-lock-risk",
    category: "安全风控",
    seoTitle: "iOS 共享外区 Apple ID 为什么有锁机风险？安全购买指南 - TiziNet.club",
    metaDescription:
      "深入解释“查找我的 iPhone”在登录他人 iCloud 后如何导致设备变砖勒索，以及完全规避锁机风险的正确流程。",
    h1: "iPhone 下载小火箭防骗指南：远离共享 iCloud 登录",
    directAnswer:
      "网上低价售卖甚至免费公开的“共享美区账号”绝对不能登录到手机系统「设置」顶部的 Apple ID / iCloud！一旦登录，账号控制者可立即远程抹除数据并开启激活锁勒索赎金。安全做法是自己免费注册一个个人专属外区 Apple ID 并只在「App Store」商店内切换。",
    sections: [
      {
        id: "self-register",
        heading: "一、用自己掌控的邮箱注册最稳妥",
        paragraphs: [
          "自己注册的美区/港区账号绑定自己的邮箱和手机号双重验证，购买一次正版 Shadowrocket 后永久属于你自己，后续更新版本完全无忧。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner"],
    relatedGuideSlugs: ["ios-apple-id-safety", "ios"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["Apple 激活锁与设备安全官方说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "subconverter-when-do-you-need-it",
    category: "基础科普",
    seoTitle: "什么是订阅转换（Subconverter）：什么时候才需要转换订阅格式？ - TiziNet.club",
    metaDescription:
      "解释机场原生订阅链接与第三方订阅转换后端的作用，以及为了防止订阅泄露建议优先使用机场官网原生格式的原因。",
    h1: "订阅转换是什么？什么时候用，又要注意什么安全问题？",
    directAnswer:
      "如果某机场只提供了通用 V2Ray 订阅而你想在 Clash 里配合自定义规则组使用，才需要用到订阅转换（Subconverter）。不过当前几乎所有正规机场面板（含本站收录的 14 个品牌）都已直接内置 Clash/Shadowrocket/sing-box 原生订阅输出，优先用原生订阅最安全，避免把链接交给来路不明的第三方在线转换网站。",
    sections: [
      {
        id: "safe-convert",
        heading: "一、如确需转换怎么办？",
        paragraphs: [
          "如需深度定制规则合并，优先在 Clash Verge Rev 客户端本地内置的「全局扩展配置 / 覆写脚本（Script / Merge）」功能实现，订阅链接完全不出本地电脑。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "beginner"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["Clash Verge Rev 本地覆写功能文档"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "url-test-vs-tcp-ping-difference",
    category: "分流排障",
    seoTitle: "客户端节点测速里的「真连接延迟（URL Test）」和「TCP Ping」区别 - TiziNet.club",
    metaDescription:
      "为什么有时候节点 TCP Ping 只有 20ms 但完全打不开网页，而 URL Test 却直接显示超时？看懂两种测速原理差异。",
    h1: "别被假低延迟骗了：URL Test 真连接 vs TCP Ping 区别",
    directAnswer:
      "TCP Ping 只测你本地到国内中转入口服务器的握手时间（往往只有 10–30ms），哪怕后面的跨境专线已经断了它依然显示极快；而 URL Test（真连接延迟）是客户端真正通过节点向海外测试地址（如 gstatic.com/generate_204）发起一次 HTTP 请求并计算完整往返时间，能真实反映节点当前是否可用。",
    sections: [
      {
        id: "client-setting",
        heading: "一、在客户端默认使用 URL Test",
        paragraphs: [
          "Clash Verge Rev 默认的「测速」按钮即为 URL Test；使用 Shadowrocket 或 v2rayNG 时，也建议在设置中将测试方式设为「真连接延迟 / CONNECT 测试」。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "beginner"],
    relatedGuideSlugs: ["ios-shadowrocket-sub-update", "node-timeout-diagnosis"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["Mihomo / v2rayNG 测速实现源码说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "company-vpn-conflict-with-proxy",
    category: "分流排障",
    seoTitle: "电脑同时安装公司内网 VPN（EasyConnect/Cisco）和机场客户端冲突怎么办？ - TiziNet.club",
    metaDescription:
      "解决上班族电脑连上公司 SSL VPN 后机场断网、或开着 Clash TUN 导致连不上公司 OA 系统的路由表冲突问题。",
    h1: "公司内网 VPN 与机场代理冲突的 3 种温和共存方案",
    directAnswer:
      "两款软件同时开启虚拟网卡会争夺系统默认路由表导致彼此断网。最简单的共存方案有三种：① 仅在开公司 VPN 时关闭机场的「TUN 模式」，改用「系统代理」或浏览器扩展；② 用独立虚拟机或双浏览器分别隔离办公与查资料；③ 把公司内网网段与域名加入机场规则的 DIRECT 直连列表。",
    sections: [
      {
        id: "browser-isolation",
        heading: "一、最推荐的无冲突日常方式",
        paragraphs: [
          "开着公司 VPN 时关掉 Clash 的系统代理和 TUN（保留进程后台运行 127.0.0.1:7897），只在用来查海外资料的 Edge/Chrome 浏览器里开启代理扩展指向 7897 端口，双方完全互不干扰。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "ai"],
    relatedGuideSlugs: ["browser-switchyomega", "windows-clash-tun"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["企业 SSL VPN 与本地代理端口隔离实务"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "fix-no-internet-after-closing-proxy",
    category: "分流排障",
    seoTitle: "关掉代理软件或电脑重启后浏览器突然上不了网怎么修复？ - TiziNet.club",
    metaDescription:
      "异常强制关机或直接杀掉客户端进程后，Windows/macOS 系统代理未自动还原导致浏览器报错 ERR_PROXY_CONNECTION_FAILED 的一键修复步骤。",
    h1: "退出代理软件后彻底断网（ERR_PROXY_CONNECTION_FAILED）修复教程",
    directAnswer:
      "这是因为软件非正常退出时没来得及清除操作系统的「手动代理服务器 127.0.0.1:7897」残留。最快修复办法：重新打开代理软件再点击「关闭系统代理」然后正常退出；或者直接打开 Windows「设置 → 网络和 Internet → 代理」，把「使用代理服务器」开关手动关掉。",
    sections: [
      {
        id: "mac-fix",
        heading: "一、macOS 用户修复路径",
        paragraphs: [
          "Mac 用户打开「系统设置 → 网络 → 当前连接的 Wi-Fi 详细信息 → 代理」，检查网页代理（HTTP）与安全网页代理（HTTPS）是否被遗留勾选指向 127.0.0.1，取消勾选并点好即可。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner"],
    relatedGuideSlugs: ["windows", "macos"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Windows / macOS 系统 HTTP 代理开关重置方法"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "webrtc-ip-leak-prevention",
    category: "安全风控",
    seoTitle: "浏览器 WebRTC 泄露真实公网 IP 的原理与隐私防护设置 - TiziNet.club",
    metaDescription:
      "解释即使开了系统代理，部分网页仍可能通过 WebRTC STUN 请求探测到真实本地 IP 的原理，以及 Chrome/Firefox/Edge 的简单防护方法。",
    h1: "什么是 WebRTC IP 泄露？日常隐私敏感场景怎么防",
    directAnswer:
      "部分网页的实时音视频或防欺诈脚本会通过浏览器内置 WebRTC 接口向外部 STUN 服务器发 UDP 探测包；如果只开了浏览器的 HTTP 系统代理而非全盘接管的 TUN 模式，UDP 探测可能绕过代理暴露真实宽带 IP。开启客户端 TUN 模式或在浏览器禁用非代理 UDP 路由即可缓解。",
    sections: [
      {
        id: "when-matters",
        heading: "一、普通用户需要过度焦虑吗？",
        paragraphs: [
          "一般查资料和看流媒体无需复杂折腾；开启 Clash Verge Rev 的 TUN 模式后，UDP 流量默认同样由客户端接管，能显著降低探测绕过概率。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "stable"],
    relatedGuideSlugs: ["windows-clash-tun"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["W3C WebRTC ICE/STUN 网络路径说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "2026-personal-proxy-selection-framework",
    category: "选型指南",
    seoTitle: "2026 个人跨境网络选型总框架：预算、客户端与容灾三步走 - TiziNet.club",
    metaDescription:
      "总结从零配置个人稳定跨境网络环境的完整闭环：明确用量与预算、准备开源客户端、首月验证主力并建立低成本备用。",
    h1: "2026 个人 VPN 机场选型总框架：三步搭建高可用上网环境",
    directAnswer:
      "一套省心、不踩坑、性价比高的个人跨境上网方案遵循固定三步：① 装好正版/开源客户端（Clash Verge Rev / Shadowrocket / sing-box）；② 按实际预算和流量选一家月付主力（¥8–¥30 区间按需选择 IEPL/IPLC 专线或高流量方案）；③ 配一个低成本不限时备用（如飞V ¥29/200GB），做到平时流畅、紧急不断联。",
    sections: [
      {
        id: "review-tools",
        heading: "一、配合本站三大选型工具快速决策",
        paragraphs: [
          "你可以先看《综合排行榜》了解 14 个品牌全貌，再用《性价比排行榜》核实每 GB 真实月付单价，最后在《横向对比工具》并排确认设备并发与优惠码后下单。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "budget", "premium", "stable"],
    relatedGuideSlugs: ["windows", "ios", "android", "macos"],
    relatedGlossarySlugs: ["iepl-iplc", "traffic-multiplier", "tun-mode-and-system-proxy"],
    sources: ["TiziNet.club 2026 全站选型体系总结"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "ipv6-leak-and-how-to-check",
    category: "分流排障",
    seoTitle: "使用代理时如何检查是否存在 DNS 或路由漏走直连？ - TiziNet.club",
    metaDescription:
      "介绍打开代理客户端的「连接（Connections）」监控面板实时验证某条域名请求是否按预期走了海外节点的方法。",
    h1: "不靠玄学：直接在客户端「连接」面板看清流量走向",
    directAnswer:
      "想知道某个网站到底走了直连还是走了哪个机场节点，不需要猜——打开 Clash Verge Rev 左侧「连接（Connections）」，在顶部筛选框输入该网站域名，就能实时看到目标域名、命中的分流规则名（如 Rule/PROXY/DIRECT）以及实际出口节点名称。",
    sections: [
      {
        id: "debug-workflow",
        heading: "一、实操排错价值",
        paragraphs: [
          "当你发现某个海外新站打不开，在连接面板搜索后若看到命中了 DIRECT，就立刻知道是规则库遗漏了该域名，手动追加一条 DOMAIN-SUFFIX 规则即可解决。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "ai"],
    relatedGuideSlugs: ["subscription-and-rules", "windows"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Clash Verge Rev 实时连接追踪功能说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "airport-bandwidth-sharing-etiquette",
    category: "使用技巧",
    seoTitle: "为什么不要用机场节点长期挂 PT 下载或全速 P2P？审计与封号规则 - TiziNet.club",
    metaDescription:
      "解释绝大多数商业机场条款禁止 BT/PT 下载与端口扫描的原因（版权投诉 DMCA 与上游封机风险），保护账号不被清退。",
    h1: "机场使用红线：为什么绝大多数服务商严禁 BT/PT 与爬虫滥用？",
    directAnswer:
      "海外落地机房对版权投诉（DMCA）和恶意扫描极其敏感，一旦某个用户用机场节点挂 BT/PT 下载版权资源或并发扫描端口，会导致整台落地服务器 IP 被机房直接封停甚至清退，连累同节点其他用户。正规机场后台普遍内置 BT 协议审计拦截。",
    sections: [
      {
        id: "p2p-rule",
        heading: "一、日常使用下载工具的注意事项",
        paragraphs: [
          "使用迅雷、qBittorrent 等 P2P 软件下载国内资源时，尽量在「规则（Rule）」模式下保持 P2P 端口走直连或分流排除，防止触发机场审计规则。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "beginner"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["海外数据中心 DMCA 合规与机场通用服务条款（ToS）"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  }
];
