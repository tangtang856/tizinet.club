import { BlogArticle } from "./articles";

export const BLOG_BATCH_1: BlogArticle[] = [
  {
    slug: "iplc-vs-iepl-difference",
    category: "线路科普",
    seoTitle: "IPLC 与 IEPL 在技术实现和实际使用上有什么区别？ - TiziNet.club",
    metaDescription:
      "梳理运营商专有名词 IPLC 与 IEPL 的协议层差异，解释为什么对终端代理用户而言两者实际体验高度相近。",
    h1: "IPLC 与 IEPL 专线有什么区别？买机场需要纠结吗？",
    directAnswer:
      "技术上 IPLC 属于传统 SDH/TDM 点对点私用出租电路，而 IEPL 基于以太网二层架构更具弹性与带宽扩展性；但对普通代理用户而言，两者都属于绕开拥堵公网国际出口的运营商级内网专线，不必刻意纠结名称差异。",
    sections: [
      {
        id: "practical-view",
        heading: "一、选购时真正该关注什么",
        paragraphs: [
          "比名字更重要的是「是否真实走内网专线」、入口是否为 BGP 多线，以及端口带宽和单月可用流量是否匹配预算（如微风网络、隐形人、闪跃、灵猫、无忧均在 ¥8–¥25 档位提供了专线方案）。"
        ]
      }
    ],
    relatedTopicSlugs: ["premium", "stable"],
    relatedGuideSlugs: ["windows"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["电信国际以太网专线与传统电路定义对比"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "port-bandwidth-300m-vs-1000m",
    category: "线路科普",
    seoTitle: "端口带宽 300Mbps、500Mbps 与 1000Mbps 对日常使用影响大吗？ - TiziNet.club",
    metaDescription:
      "对照常见流媒体码率与网页加载需求，分析 300Mbps、500Mbps 与千兆（1000Mbps）端口限速在日常体验中的实际感受。",
    h1: "300Mbps、500Mbps 与千兆端口在实际使用中有多大区别？",
    directAnswer:
      "一部 YouTube 4K 60fps HDR 视频的码率通常仅需 25–45 Mbps，因此 300 Mbps 端口已经足够流畅拖动 4K 进度条；500–1000 Mbps（千兆）端口的优势主要体现在同时拉取大体积镜像文件或多人多设备共享下载时峰值更快。",
    sections: [
      {
        id: "speed-reality",
        heading: "一、带宽够用与盲目追求跑满",
        paragraphs: [
          "对于单人日常办公、AI 与追剧，500 Mbps（约 62.5 MB/s 理论峰值）已远超实际需要；选购时没必要为了极少用到的千兆峰值而购买超出预算的高价档位。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "streaming"],
    relatedGuideSlugs: ["android-tv-box"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["YouTube 官方推荐视频编码码率标准"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "why-1000mbps-not-equal-home-speed",
    category: "线路科普",
    seoTitle: "为什么节点标称 1000Mbps 端口，实测不一定能跑满 1000Mbps？ - TiziNet.club",
    metaDescription:
      "解释服务器端口峰值（Port Speed）与个人实际到手吞吐量的区别：共享带宽、本地宽带上行/下行限制及单线程窗口上限。",
    h1: "为什么标称千兆端口不等于你家宽带能跑满千兆？",
    directAnswer:
      "套餐表里的「1000 Mbps」指单账号或节点服务器的端口上限，并非独占千兆带宽；你的实际下载速度受限于本地宽带速率（如 300M 宽带上限约 300 Mbps）、Wi-Fi 信号衰减、同时在线人数以及单线程 TCP 窗口大小。",
    sections: [
      {
        id: "bottlenecks",
        heading: "一、影响实测带宽的 4 个常见瓶颈",
        paragraphs: [
          "1. 家庭宽带本身带宽与路由器网口（百兆老路由器上限仅 100M）；2. 5GHz Wi-Fi 隔墙衰减；3. 晚高峰共享负载；4. 跨洋物理延迟（BDP 带宽延迟积）限制单连接最高增速。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "premium"],
    relatedGuideSlugs: ["node-timeout-diagnosis"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["TCP 带宽延迟积（BDP）基础网络原理"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "dual-isp-native-ip-explained",
    category: "线路科普",
    seoTitle: "什么是双 ISP 原生落地 IP：它对流媒体和 AI 风控有多重要？ - TiziNet.club",
    metaDescription:
      "解释机场介绍中常出现的「原生 IP」与「双 ISP 住宅落地」概念，说明它们为何能提升 ChatGPT 与 Netflix 解锁成功率。",
    h1: "什么是双 ISP 原生落地 IP？为什么 AI 和流媒体用户偏爱它？",
    directAnswer:
      "普通机房 IP 属于数据中心（Hosting/IDC）ASN 段，极易被流媒体和 AI 平台批量拦截；「双 ISP / 原生落地」指 IP 所属 ASN 注册为家庭或商业互联网服务提供商（ISP），且广播地与实际机房一致，风控信任度明显更高。",
    sections: [
      {
        id: "where-used",
        heading: "一、实际使用需要注意的限度",
        paragraphs: [
          "即便是双 ISP 落地（如隐形人等品牌标注的支持方案），在多人共用场景下如果某时段有大量用户高频自动化请求，仍可能触发临时验证码。保持固定地区节点与温和请求频率同样关键。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "streaming"],
    relatedGuideSlugs: ["ai-client-routing-setup"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["IPinfo ASN 类型（ISP vs Hosting）分类标准"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "ping-jitter-loss-which-matters",
    category: "线路科普",
    seoTitle: "延迟（Ping）、抖动（Jitter）与丢包率哪个更影响上网体验？ - TiziNet.club",
    metaDescription:
      "科普网络三项核心指标 Ping、Jitter 与 Packet Loss 的含义，为什么 0 丢包的 60ms 节点比高丢包的 15ms 节点更流畅。",
    h1: "Ping、抖动与丢包率：决定网页打开快慢的关键指标",
    directAnswer:
      "日常上网体验的决定顺序是：丢包率 > 抖动（Jitter）> 平均延迟（Ping）。哪怕延迟只有 20ms，只要出现 3% 以上丢包就会造成 TCP 频繁重传、网页转圈；而 0 丢包且抖动小于 2ms 的 60ms 日本/新加坡节点实际打开网页往往干脆利落。",
    sections: [
      {
        id: "metric-guide",
        heading: "一、如何看懂客户端测速数字",
        paragraphs: [
          "客户端 URL-Test 显示的只是单次 HTTP 握手耗时，建议在晚高峰连续多点两次对比数值波动幅度；如果同一节点时而 35ms、时而 400ms 或超时，说明丢包或抖动较大，应及时切换。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "premium"],
    relatedGuideSlugs: ["ios-shadowrocket-sub-update"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["TCP 重传机制与网络 QoS 指标基础"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "low-ping-still-slow-web",
    category: "线路科普",
    seoTitle: "为什么测速 Ping 只有 30ms，但打开网页依然转圈加载很慢？ - TiziNet.club",
    metaDescription:
      "分析明明客户端测速延迟很低却网页加载卡顿的 4 大原因：DNS 解析缓慢、IPv6 优先超时、落地带宽拥堵与浏览器扩展阻塞。",
    h1: "延迟很低但网页转圈？常见 4 个隐藏原因排查",
    directAnswer:
      "客户端测速仅测量到节点服务器的连通延迟，不包括「本地 DNS 解析耗时」「节点到目标网站的回源速度」以及「IPv6 优先等待超时」。其中在未正确配置 IPv6 路由的环境下关闭客户端 IPv6 往往能立刻缓解转圈。",
    sections: [
      {
        id: "four-causes",
        heading: "一、逐项检查建议",
        paragraphs: [
          "1. 确认开启了「规则（Rule）」模式和客户端内置 DNS（如 Fake-IP）；2. 尝试在客户端设置暂时禁用 IPv6 解析；3. 更换同一地区另一个编号节点排除单节点出口拥堵；4. 无痕窗口打开测试是否被浏览器插件拖慢。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "beginner"],
    relatedGuideSlugs: ["dns-fakeip-vs-redir", "node-timeout-diagnosis"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Happy Eyeballs (RFC 8305) 与代理 DNS 解析原理"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "ipv4-ipv6-dual-stack-proxy",
    category: "线路科普",
    seoTitle: "IPv4 与 IPv6 双栈环境对代理客户端分流有什么影响？ - TiziNet.club",
    metaDescription:
      "解释国内三大运营商已广泛下发 IPv6 后，在部分仅支持 IPv4 出口的机场节点上可能引起的网页等待或 DNS 泄露问题。",
    h1: "IPv4/IPv6 双栈宽带下使用机场节点的注意事项",
    directAnswer:
      "当你的本地宽带同时拥有 IPv4 和 IPv6 地址，而所选机场节点只转发 IPv4 流量时，部分直连或走 IPv6 的海外域名可能绕过代理或导致连接先试 IPv6 超时再回退 IPv4。在客户端设置中关闭 ipv6 或将 DNS 设为优先 IPv4 通常更稳。",
    sections: [
      {
        id: "ipv6-check",
        heading: "一、什么情况需要保留 IPv6？",
        paragraphs: [
          "若家里宽带直连 IPv6 访问学校内网、NAS 或国内高清资源正常，只需确保规则分流里开启「绕过大陆」并在客户端内核关闭代理侧 ipv6 解析即可兼顾两者。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable"],
    relatedGuideSlugs: ["dns-fakeip-vs-redir"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["Mihomo ipv6 配置项官方说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "full-cone-nat-udp-gaming",
    category: "线路科普",
    seoTitle: "什么是 Full Cone NAT 与 UDP 转发：联机游戏和语音通话必看 - TiziNet.club",
    metaDescription:
      "解释对称型 NAT（Symmetric NAT）与全锥型 NAT（Full Cone）对联机匹配、Switch/PS5 联机与 Discord 语音通话的影响。",
    h1: "Full Cone NAT 与 UDP 转发科普：为什么游戏联机看重它",
    directAnswer:
      "在 P2P 联机游戏（如 Switch 喷射战士、怪物猎人、主机联机）或部分实时语音中，Symmetric NAT 会阻挡外部主动回连导致匹配失败（NAT Type D/F）；而支持 UDP 转发与 Full Cone NAT 的节点能够达到 NAT Type A/B，联机配对更顺畅。",
    sections: [
      {
        id: "udp-client",
        heading: "一、客户端别忘了打开 UDP 开关",
        paragraphs: [
          "除了服务端需要支持 UDP 转发外，在 Clash Verge Rev、Shadowrocket 或 v2rayNG 的节点/通用设置中，也要确认「UDP 转发（UDP Relay）」开关处于开启状态。"
        ]
      }
    ],
    relatedTopicSlugs: ["streaming", "premium"],
    relatedGuideSlugs: ["lan-sharing-proxy"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["RFC 3489 NAT 类型分类与联机网络常识"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "utls-fingerprint-and-reality",
    category: "协议科普",
    seoTitle: "TLS 指纹伪装（uTLS）与 Reality 协议基础概念科普 - TiziNet.club",
    metaDescription:
      "通俗解释代理客户端配置中常见的 client-fingerprint（chrome/safari/ios）与 VLESS-Reality 是什么意思，为什么它能减少阻断。",
    h1: "uTLS 指纹伪装与 Reality 技术基础概念解释",
    directAnswer:
      "不同操作系统和程序发起 HTTPS TLS 握手时的加密套件顺序（JA3/JA4 指纹）不同，uTLS 允许代理客户端模拟 Chrome 或 Safari 的握手特征；而 Reality 则更进一步，让服务器无需自备域名证书即可“借用”真实大厂网站的外部证书特征。",
    sections: [
      {
        id: "user-action",
        heading: "一、普通用户需要手动改指纹吗？",
        paragraphs: [
          "机场下发的订阅链接中通常已经预设好了 client-fingerprint: chrome 或随机指纹，使用新版 Clash Verge Rev（Mihomo 内核）或 sing-box 导入后一般无需手动修改。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "premium"],
    relatedGuideSlugs: ["windows", "android"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["Xray-core Reality 与 uTLS 开源说明"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "telecom-unicom-mobile-differences",
    category: "线路科普",
    seoTitle: "为什么同一家机场，电信、联通和移动宽带体验完全不同？ - TiziNet.club",
    metaDescription:
      "分析中国电信、中国联通与中国移动国际出口与国内省际互联差异，解释为什么别人的测速图只能作为参考而不能照搬。",
    h1: "电信、联通、移动三大运营商连同一家机场为什么体验不同？",
    directAnswer:
      "国内三大运营商的国际出口带宽比例、跨网结算策略（互联互通）和晚高峰拥堵节点完全不同：联通往往对普通直连相对友好，电信 163 骨干网晚高峰拥塞较明显，移动则在部分地区对特定香港/新加坡入口表现突出，因此必须自己月付实测本地宽带。",
    sections: [
      {
        id: "multi-entry-value",
        heading: "一、如何减少运营商差异带来的踩坑？",
        paragraphs: [
          "1. 优先选带「BGP 多线入口」或「双线冗余入口」的机场；2. 订阅列表中通常包含广东、上海、江苏等多组不同入口节点，如果电信连广东慢，可手动换到其他入口节点。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "beginner"],
    relatedGuideSlugs: ["node-timeout-diagnosis"],
    relatedGlossarySlugs: ["cn2-gia", "iepl-iplc"],
    sources: ["中国互联网运营商骨干网互联基础常识"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "evening-peak-qos-reasons",
    category: "线路科普",
    seoTitle: "晚高峰 20:00–23:00 机场节点变慢的常见原因分析 - TiziNet.club",
    metaDescription:
      "解析每天晚上 8 点到 11 点跨境网络变慢、视频缓冲的三大技术原因：国际出口拥塞、区域用户集中并发与省际 QoS。",
    h1: "为什么一到晚上 20:00–23:00 节点容易变慢？",
    directAnswer:
      "晚上 8 点到 11 点是全网用网绝对高峰，同时叠加了普通家庭宽带抢占国际出口、同一机场大批用户同时看 4K 视频以及部分地区运营商对大流量长连接施加的 QoS 限速。抗晚高峰最有效的结构仍是 IEPL/IPLC 专线结合多节点分流。",
    sections: [
      {
        id: "evening-tips",
        heading: "一、晚高峰卡顿时的临时应对技巧",
        paragraphs: [
          "香港和日本节点往往是晚高峰最拥挤的地区；临时卡顿时可尝试切换到新加坡、台湾或美国备用节点，往往能避开单个落地地区的瞬时拥堵。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "premium"],
    relatedGuideSlugs: ["ios-shadowrocket-sub-update"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["跨境网络高峰拥塞特征科普"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "asia-datacenter-locations-guide",
    category: "线路科普",
    seoTitle: "机场常见落地机房科普：香港 Mega-i、日本 Equinix、新加坡 Global Switch - TiziNet.club",
    metaDescription:
      "看懂机场节点详情页常写的香港沙田/柴湾 Mega-i、东京 Equinix TY8、新加坡 Global Switch 与台北是方电讯机房定位。",
    h1: "常见海外节点落地机房位置与用途科普",
    directAnswer:
      "香港沙田/柴湾 Mega-i 是亚太互联核心交换中心之一，延迟最低；日本东京 Equinix 与新加坡 Global Switch 兼具亚太与欧美出海路由，适合 AI 与东南亚业务；台北是方电讯（Chief）则主攻繁中流媒体与 Bilibili 港澳台。",
    sections: [
      {
        id: "choose-by-location",
        heading: "一、按日常业务挑地区",
        paragraphs: [
          "• 常规查阅与低延迟浏览：香港、台湾；• ChatGPT/Claude 与开发工具：日本、新加坡、美国；• 特定繁中追番：台湾。"
        ]
      }
    ],
    relatedTopicSlugs: ["ai", "streaming"],
    relatedGuideSlugs: ["ai-client-routing-setup"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["亚太主要互联网交换中心（IX）公开资料"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "annual-discount-pricing-breakdown",
    category: "成本分析",
    seoTitle: "年付折算价格怎么看：拆解一次性支出与实际月均成本 - TiziNet.club",
    metaDescription:
      "教你识别套餐表里的「年付折算约 ¥7/月」与「标准月付 ¥16/月」，评估长周期折扣值不值得提前锁定。",
    h1: "看懂年付折算价：折扣背后的资金锁定与风控账本",
    directAnswer:
      "页面标注「年付折算约 ¥7/月」意味着你必须一次性支付 ¥84（12 个月）才能享受该折算单价；而标准月付可能为 ¥16。建议先按 ¥16 购买 1 个月试用，确认稳定性符合预期后再考虑是否用年付省一半费用。",
    sections: [
      {
        id: "break-even",
        heading: "一、如何计算年付回本周期",
        paragraphs: [
          "以飞猫云为例：年付约 ¥84（每月 150GB）对比畅享月付 ¥16（每月 350GB），如果使用稳定超过 6 个月，总投入便低于连续月付；但前提是该机场在你本地网络表现稳定。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "beginner"],
    relatedGuideSlugs: ["windows"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["TiziNet.club 成本折算模型"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "pay-as-you-go-who-needs-it",
    category: "成本分析",
    seoTitle: "不限时按量计费适合哪些人：按年计算真实消耗再下手 - TiziNet.club",
    metaDescription:
      "对比不限时流量包与每月重置套餐的真实消耗账单，帮低频用户和备用用户避免每月白白浪费到期流量。",
    h1: "不限时按量计费适合哪些人？算清一年实际消耗",
    directAnswer:
      "如果你每月只用 10–15GB（仅搜索、看邮件、文字版 AI），一年总消耗仅 120–180GB；买一个 ¥29 的 200GB 不限时流量包（如飞V不限时海量版）平均每月仅合 ¥2.4，比任何每月清零的包月套餐都省钱。",
    sections: [
      {
        id: "who-not-fit",
        heading: "一、哪些人不适合依赖不限时包？",
        paragraphs: [
          "每天看 4K 视频、频繁下载大模型镜像或 Git 大仓库的重度用户，一个月就能跑完 200GB，还是直接买 ¥16–¥25 的高配额包月专线套餐更合适。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "stable"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["飞V公开套餐及流量估算模型"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "monthly-traffic-100gb-350gb-estimate",
    category: "成本分析",
    seoTitle: "100GB、150GB、200GB 与 350GB 月流量分别够用多久？ - TiziNet.club",
    metaDescription:
      "按网页浏览、文字 AI、1080p 视频、4K 视频与开发同步五种常见强度，量化估算不同月度流量档位是否够用。",
    h1: "机场每月 100GB、150GB、200GB 与 350GB 分别能用多久？",
    directAnswer:
      "纯文字检索与 AI 办公（不含大量高清视频）每月通常仅消耗 15–40GB，100GB 套餐绰绰有余；每天看 1 小时 1080p 视频约需 60–90GB/月，选 120–150GB 较稳妥；重度 4K 流媒体观影建议直接上 200–500GB 档位。",
    sections: [
      {
        id: "scene-table",
        heading: "一、不同场景单位时间流量估算",
        paragraphs: [
          "• 网页文档与 ChatGPT/Claude 文字对话：约 10–30 MB/小时；• 1080p 在线视频：约 1.5–2.5 GB/小时；• 4K 超清视频：约 5–7 GB/小时；• 大型软件/代码同步：视具体文件体积而定。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "streaming"],
    relatedGuideSlugs: ["steam-epic-download-routing"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["主流视频平台码率测算平均值"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "device-limit-ip-vs-device",
    category: "成本分析",
    seoTitle: "设备并发限制「3–5 台」是怎么统计的：IP 数还是设备数？ - TiziNet.club",
    metaDescription:
      "解释机场后台是如何统计同时在线设备限制的，为什么家里手机切 5G 或开关机不同节点容易多占一个并发名额。",
    h1: "机场设备数限制是怎么算的？如何避免误触封控",
    directAnswer:
      "绝大多数机场后台并非真正读取你手机硬件序列号，而是统计「同一时间段内有多少个不同的公网出口 IP 正在使用同一条订阅连接」。家里宽带下多台电脑共享一个出口 IP 通常只算 1 个，但外出开 5G 流量就会再算 1 个。",
    sections: [
      {
        id: "best-practice",
        heading: "一、安全使用习惯",
        paragraphs: [
          "不要把个人订阅分享给异地朋友（异地同时在线多个省份 IP 极易被审计系统判定为合租滥用）；多终端家庭或工作室优先挑选标注 5–8 台设备并发的套餐。"
        ]
      }
    ],
    relatedTopicSlugs: ["premium", "beginner"],
    relatedGuideSlugs: ["ios-ipad-multitask"],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    sources: ["常见机场后端面板（Xboard/V2Board）在线 IP 审计机制"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "never-share-subscription-link",
    category: "安全风控",
    seoTitle: "为什么绝对不能把个人机场订阅链接发给他人或传到网盘？ - TiziNet.club",
    metaDescription:
      "解释机场订阅链接内含的 UUID/Token 凭证风险：泄露链接不仅导致流量被瞬间盗刷，还可能触发多人并发审计封号。",
    h1: "订阅链接等同于账户密码：切勿分享或上传至公共网络",
    directAnswer:
      "一条完整的订阅 URL 里直接包含你的用户身份认证 Token（UUID 或密码参数），任何拿到这条链接的人无需登录你的网站密码就能直接导入全部节点消耗你的流量，甚至引发多地同时在线封号。",
    sections: [
      {
        id: "if-leaked",
        heading: "一、怀疑订阅泄露后如何立即止损？",
        paragraphs: [
          "马上登录机场用户面板，找到「重置订阅地址（Reset Subscription）」或「重置 UUID」按钮点击刷新，旧链接会立刻全部作废，之后在自己的各客户端重新粘贴新链接即可。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "stable"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["代理订阅链接认证安全通则"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "first-7-days-verification-method",
    category: "选型指南",
    seoTitle: "新买机场前 7 天怎么测试才准？三时段真实观察法 - TiziNet.club",
    metaDescription:
      "不迷信单次测速峰值！教你用早晨、下午、晚高峰 21:00 三个时段配合常用 AI 和视频场景，在首月内科学评估机场是否值得续费。",
    h1: "新买机场如何用前 7 天低成本验证稳定性？",
    directAnswer:
      "判断一家机场是否适合你本地宽带，前 7 天重点在晚高峰（20:30–22:30）观察三件事：网页首屏打开干脆度、1080p/4K 视频拖拽加载缓冲时间，以及次日是否出现频繁断流；白天闲时跑出的高测速没有决定意义。",
    sections: [
      {
        id: "check-list",
        heading: "一、建议测试的核心项目",
        paragraphs: [
          "1. 切换至少 2 个常用地区（如香港、日本/新加坡）；2. 分别测试本地 Wi-Fi 与手机 5G 网络下的连通性；3. 验证自己最刚需的 1–2 个工作工具（Git/ChatGPT/Claude）是否顺畅。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "stable"],
    relatedGuideSlugs: ["ios-shadowrocket-sub-update"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["TiziNet.club 用户实操评估方法论"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "traffic-reset-date-explained",
    category: "成本分析",
    seoTitle: "什么是机场流量重置日：购买日重置 vs 每月 1 号重置的区别 - TiziNet.club",
    metaDescription:
      "解释机场套餐的两种月度流量清零逻辑，买之前看清重置周期能避免月中购买却只剩半个月可用周期的尴尬。",
    h1: "机场流量重置日怎么算？账单日重置与自然月重置差异",
    directAnswer:
      "目前主流机场面板多采用「按购买日期循环重置」（例如 15 号购买，下月 15 号重置并扣款/到期），少部分老式面板采用「固定每月 1 号重置」。下单前查看套餐说明中的重置规则，可更好规划大流量下载时间。",
    sections: [
      {
        id: "check-panel",
        heading: "一、购买后如何在面板确认剩余天数",
        paragraphs: [
          "绝大多数面板首页及 Clash Verge Rev「订阅」卡片下方都会显示「已用流量 / 总流量」与「距离重置/到期还有 X 天」，一目了然。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "beginner"],
    relatedGuideSlugs: ["windows"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["主流代理面板计费周期通用规则"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "anti-phishing-domain-verification",
    category: "安全风控",
    seoTitle: "遇到机场官网打不开或换域名时，如何辨别真假防钓鱼？ - TiziNet.club",
    metaDescription:
      "机场域名受屏蔽轮换期间最容易出现高仿李鬼钓鱼站。教你通过书签防失联页、原账户登录校验与邮件通知核对真假入口。",
    h1: "机场域名经常变动？3 个防钓鱼核对习惯保护资金安全",
    directAnswer:
      "切勿直接从普通搜索引擎广告位点击不认识的同名网站充值！最安全的方式是：首次注册时保存官方提供的防失联导航页/邮箱通知地址，每次登录新域名后确认历史订单记录和订阅 UUID 与原先一致再续费。",
    sections: [
      {
        id: "phishing-signs",
        heading: "一、高仿钓鱼站的典型破绽",
        paragraphs: [
          "1. 用你原有的账号密码无法登录，要求你重新注册并立即充值；2. 客服态度急切催促你通过非正常渠道转账；3. 页面内没有你过往的真实订单记录。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "stable"],
    relatedGuideSlugs: ["sub-failed-troubleshooting"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["互联网防钓鱼基本安全规范"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "risks-of-free-or-cracked-vpn",
    category: "安全风控",
    seoTitle: "为什么不要使用来历不明的“永久免费 VPN”或破解版客户端？ - TiziNet.club",
    metaDescription:
      "揭示免费钓鱼 VPN 后台的流量嗅探、广告劫持、恶意挖矿与设备被当成住宅代理肉鸡（Exit Node）的安全隐患。",
    h1: "免费 VPN 与破解客户端背后的隐私和安全代价",
    directAnswer:
      "跨国服务器带宽与专线每 GB 都有真实成本，没有任何商业机构会无条件长期提供高质量高速免费 VPN。来历不明的免费/破解软件常见的变现手段包括：窃取浏览器 Cookie、劫持广告、注入木马，或将你的手机/电脑变成他人使用的“免费共享出口肉鸡”。",
    sections: [
      {
        id: "safe-choice",
        heading: "一、开源客户端 + 低成本正规月付才是安全正解",
        paragraphs: [
          "客户端只从 GitHub 官方开源仓库或苹果 App Store 正版下载，节点选择价格透明的低预算月付方案（最低仅 ¥4.9–¥8/月），远比拿个人账号密码与设备安全去赌“免费午餐”划算得多。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "budget"],
    relatedGuideSlugs: ["windows", "ios-apple-id-safety"],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    sources: ["网络安全行业恶意免费 VPN 常见风险科普"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "5-questions-before-buying-airport",
    category: "选型指南",
    seoTitle: "买机场前必查的 5 项参数：并发、周期、协议、地区与售后 - TiziNet.club",
    metaDescription:
      "购买任何一家机场前花 1 分钟对照的 5 项清单，防止买了才发现不支持自己的设备数或所需国家节点。",
    h1: "付款前 1 分钟检查：必核对的 5 项核心参数",
    directAnswer:
      "下单前快速确认 5 点：① 付款周期是真月付还是年付折算；② 每月流量配额及是否存在倍率；③ 同时在线设备上限够不够自己用；④ 是否覆盖目标地区（如英国、德国、韩国或美国）；⑤ 是否支持常见开源客户端导入。",
    sections: [
      {
        id: "use-compare-tool",
        heading: "一、利用本站横向对比工具一键核查",
        paragraphs: [
          "你可以在本站横向对比页同时勾选 2–4 家候选品牌，一屏核对上述所有字段，省去逐个翻找网页的时间。"
        ]
      }
    ],
    relatedTopicSlugs: ["beginner", "budget"],
    relatedGuideSlugs: ["windows"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["TiziNet.club 选型标准核对单"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "why-not-rely-on-single-small-airport",
    category: "风险控制",
    seoTitle: "为什么不要把所有海外账号工作流绑死在单一机场上？ - TiziNet.club",
    metaDescription:
      "从单点故障（SPOF）角度说明为什么重要海外业务用户需要至少两家不同底层线路的节点方案互备。",
    h1: "避免单点故障：重要业务别只依赖一家机场节点",
    directAnswer:
      "无论一家机场平时多么稳定，外部网络波动、上游光缆割接、域名更新或面板维护都有可能突然发生。如果你的海外邮箱、云服务器 SSH 或 AI 工具依赖稳定连接，准备一个不同底层线路的备用方案（例如不限时流量包）是成本最低的保险。",
    sections: [
      {
        id: "backup-ratio",
        heading: "一、如何分配主力与备用投入",
        paragraphs: [
          "主力投入 80%–90% 预算选专线（保证平时速度与流媒体/AI体验），仅花十几到二十几元备一个不限时包或低价月付放在客户端里备选即可。"
        ]
      }
    ],
    relatedTopicSlugs: ["stable", "premium"],
    relatedGuideSlugs: ["macos-stash-surge"],
    relatedGlossarySlugs: ["iepl-iplc"],
    sources: ["高可用网络冗余基础原则"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  },
  {
    slug: "backup-airport-cost-comparison",
    category: "成本分析",
    seoTitle: "备用机场怎么买最省钱：不限时流量包 vs 极低月付方案对比 - TiziNet.club",
    metaDescription:
      "对比两类备用方案的年度成本：飞V ¥29/200GB 不限时包 vs 飞V ¥4.9/月或微风网络 ¥8/月。",
    h1: "备用机场怎么配最省钱？不限时包与超低月付算账",
    directAnswer:
      "纯粹用作防失联“应急气囊”，¥29 买 200GB 不限时（如果一年只应急用到 30GB，剩下的 170GB 依然有效）比每月付 ¥5–¥8 连续交 12 个月（年支出 ¥60–¥96）更划算也更省心，不用担心哪天忘记续费刚好主力坏掉。",
    sections: [
      {
        id: "keep-alive-check",
        heading: "一、备用订阅别忘了偶尔测活",
        paragraphs: [
          "每隔 1–2 个月顺手点开备用配置更新一次订阅并测速，确认节点列表处于最新有效状态，真到紧急时刻才不会抓瞎。"
        ]
      }
    ],
    relatedTopicSlugs: ["budget", "stable"],
    relatedGuideSlugs: ["subscription-and-rules"],
    relatedGlossarySlugs: ["traffic-multiplier"],
    sources: ["TiziNet.club 成本对比模型"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02"
  }
];
