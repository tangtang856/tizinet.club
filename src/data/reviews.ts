import { AIRPORTS, formatCurrency } from "./airports";

export interface TopicCluster {
  slug: "budget" | "premium" | "beginner" | "stable" | "ai" | "streaming";
  name: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  directAnswer: string;
  selectionCriteria: string[];
  caveats: string[];
  airportSlugs: string[];
  relatedGuideSlugs: string[];
  relatedBlogSlugs: string[];
  updatedAt: string;
}

export interface ReviewDetail {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  oneLineConclusion: string;
  overviewParagraphs: string[];
  nodeAndRouteNotes: string[];
  clientNotes: string[];
  aiStreamingNotes: string[];
  beforeYouBuy: string[];
  faq: Array<{ q: string; a: string }>;
  compareWithSlugs: string[];
  publishedAt: string;
  updatedAt: string;
}

export const RECOMMEND_TOPICS: TopicCluster[] = [
  {
    slug: "budget",
    name: "低预算机场",
    shortTitle: "低预算与按量计费",
    seoTitle: "低预算机场推荐与月付高性价比方案参考 - TiziNet.club",
    metaDescription:
      "汇总月付低至 ¥4.9–¥20 或支持不限时按量计费的机场推荐方案，涵盖飞V、微风网络 Breezenet、飞猫云、萤火虫与无忧。",
    h1: "低预算与按量计费机场推荐",
    lead: "预算有限或只需轻度访问海外资料时，低门槛月付或不限时流量包能把试错成本压到最低。本专题汇总起步不超过 ¥20 的候选品牌。",
    directAnswer:
      "追求极致低月付试错可看飞V（¥4.9/月起，另有 ¥29 不限时 200GB 备用包）；若希望兼顾 IEPL/IPLC 专线和大流量月付，微风网络 Breezenet（¥8/月起 200GB）与飞猫云畅享月付（¥16/月 350GB）在每 GB 成本上非常突出。",
    selectionCriteria: [
      "新手优先选择支持标准月付的套餐（如 ¥4.9–¥20），避免因贪图年付折算单价而承担长周期风险。",
      "若品牌同时提供「年付折算低价」与「标准月付」（例如飞猫云、萤火虫），先以月付测试本地宽带兼容度。",
      "需要防失联备用气囊时，可搭配飞V ¥29/200GB 不限时流量包。"
    ],
    caveats: [
      "切勿把「年付折算价」（如飞猫云 ¥7/月、萤火虫 ¥8/月）误以为可按月单买该价格。",
      "部分极低价套餐端口带宽或冷门地区节点相对精简，下单前请先核对端口与设备并发上限。"
    ],
    airportSlugs: ["breezenet", "feiv", "feimaoyun", "firefly", "wuyou", "muguang", "lingdongcloud"],
    relatedGuideSlugs: ["windows", "android"],
    relatedBlogSlugs: ["per-gb-cost-and-multiplier", "monthly-vs-annual-risk"],
    updatedAt: "2027-12-02"
  },
  {
    slug: "premium",
    name: "高端专线",
    shortTitle: "高端 IEPL/IPLC 专线",
    seoTitle: "高端专线机场推荐：IEPL/IPLC 纯专线与多设备并发整理 - TiziNet.club",
    metaDescription:
      "聚焦 IEPL/IPLC 纯专线架构与高并发端口的高端机场整理，涵盖隐形人、灵猫、闪跃 FlashLeap、跨界与浪网 WaveNet。",
    h1: "高端专线机场推荐：IEPL/IPLC 与多并发架构解析",
    lead: "对跨国研发、远程办公、多设备并发与高画质 4K 流媒体而言，纯 IEPL/IPLC 内网专线配合千兆端口能有效降低晚高峰公网拥堵波动。",
    directAnswer:
      "注重 AI/流媒体双 ISP 原生落地与 5–8 台设备并发可重点看隐形人（¥24/月 144GB）；看重纯正 IPLC 专线与流畅体验可关注闪跃 FlashLeap（¥24/月 150GB）、灵猫（¥25/月 150GB）与跨界（¥20/月 120GB）；偏好自研客户端与欧亚全面覆盖可看浪网 WaveNet（¥30/月 150GB）。",
    selectionCriteria: [
      "优先查看是否采用 IEPL/IPLC 纯专线及支持 Hysteria2 / VLESS / SS / Trojan 等多协议互备。",
      "核对进阶档端口带宽（500–1000 Mbps）与同时在线设备数（4–8 台）。",
      "检查是否明确标注支持 Claude 3.5 / ChatGPT Plus / Netflix 4K 原生解锁。"
    ],
    caveats: [
      "专线月付通常在 ¥20–¥58 区间，仍建议先按月付验证所在城市宽带的实际表现。",
      "本站当前数据提取自公开参考目录，尚未采集三网连续实测延迟。"
    ],
    airportSlugs: ["yinxingren", "lingmao", "flashleap", "kuajiecloud", "wavenet"],
    relatedGuideSlugs: ["macos", "ios"],
    relatedBlogSlugs: ["iepl-vs-cn2-gia-vs-direct", "ai-and-streaming-ip-guide"],
    updatedAt: "2027-12-02"
  },
  {
    slug: "beginner",
    name: "新手入门",
    shortTitle: "新手入门梯子",
    seoTitle: "新手梯子推荐与入门机场选择指南（月付试错与客户端准备） - TiziNet.club",
    metaDescription:
      "面向初次使用机场与 VPN 节点的新手用户，提供 ¥4.9–¥20 清晰月付方案、客户端安装步骤及避坑清单。",
    h1: "新手入门梯子推荐：低试错成本与基础配置思路",
    lead: "新手入门最重要的是「买前装好开源客户端、买时坚持月付小额试错、买后开启规则分流」。下面筛选了结构简单、月付门槛友好的品牌。",
    directAnswer:
      "新手推荐从月付 ¥4.9–¥20 区间入手：微风网络 Breezenet（¥8/月 200GB，优惠码 weifeng90）、飞V（¥4.9/月 100GB）、灵动云（¥20/月 100GB）、全球云（¥20/月 120GB，优惠码 tt88）或飞猫云畅享月付（¥16/月 350GB）均适合先跑通客户端。",
    selectionCriteria: [
      "优先选择标准月付起步价 ¥20 以内的套餐，控制试错成本。",
      "支持 Clash Verge Rev、Shadowrocket、sing-box 或 v2rayNG 等主流通用订阅导入。",
      "套餐名称、价格、流量配额清晰易懂，不设复杂倍率门槛。"
    ],
    caveats: [
      "iOS 端使用 Shadowrocket（小火箭）需准备非大陆区 Apple ID 从 App Store 正版下载。",
      "导入订阅后请务必启用「规则（Rule）」分流模式，不要长期停留在全局代理模式。"
    ],
    airportSlugs: ["breezenet", "feimaoyun", "feiv", "lingdongcloud", "quanqiuyun", "muguang", "firefly", "wuyou"],
    relatedGuideSlugs: ["windows", "ios", "android"],
    relatedBlogSlugs: ["how-to-choose-vpn-airport", "monthly-vs-annual-risk"],
    updatedAt: "2027-12-02"
  },
  {
    slug: "stable",
    name: "稳定优先",
    shortTitle: "稳定与多协议冗余",
    seoTitle: "稳定优先 VPN 节点推荐：IEPL/IPLC 专线与多协议冗余方案 - TiziNet.club",
    metaDescription:
      "围绕 IEPL/IPLC 专线架构、多协议互备与双机场容灾思路，梳理注重稳定连接体验的 VPN 机场方案。",
    h1: "稳定优先机场与 VPN 节点推荐",
    lead: "稳定的基础不仅在于线路本身属于 IEPL/IPLC 专线或双线调度，也取决于协议栈冗余（如同时支持 Shadowsocks、Trojan、VLESS 或 Hysteria2）及用户的备用方案配置。",
    directAnswer:
      "追求专线稳定与多协议冗余，可重点比较隐形人（IEPL 纯专线 + SS/Trojan/Hysteria2）、微风网络 Breezenet（IEPL/IPLC + VLESS/SS/Trojan）、闪跃 FlashLeap（IPLC 纯专线）、灵猫、跨界与无忧；同时建议搭配飞V不限时流量包作备用。",
    selectionCriteria: [
      "优先考虑具备 IEPL/IPLC 专线或双线冗余入口调度的品牌。",
      "尽量选择支持 2 种以上主流协议的服务，遇到特定网络环境波动时可切换协议应对。",
      "重要生产环境建议维持「1 个专线主力 + 1 个不限时备用」的双订阅配置。"
    ],
    caveats: [
      "所有品牌排序均基于公开线路架构与协议配置整理，尚未采集跨省份连续丢包实测。",
      "部分品牌入门档有 3–4 台设备并发上限，多终端同时在线时请注意升级对应档位。"
    ],
    airportSlugs: ["yinxingren", "breezenet", "flashleap", "lingmao", "kuajiecloud", "wavenet", "wuyou", "muguang", "laddercloud"],
    relatedGuideSlugs: ["subscription-and-rules", "macos"],
    relatedBlogSlugs: ["iepl-vs-cn2-gia-vs-direct", "monthly-vs-annual-risk"],
    updatedAt: "2027-12-02"
  },
  {
    slug: "ai",
    name: "AI 服务",
    shortTitle: "ChatGPT / Claude 适用",
    seoTitle: "AI 服务适用机场推荐：ChatGPT、Claude 与 Midjourney 节点参考 - TiziNet.club",
    metaDescription:
      "汇总公开资料中明确标示支持 ChatGPT Plus、Claude 3.5 Sonnet、Gemini、Midjourney 与 Copilot 的机场品牌及节点使用要点。",
    h1: "AI 服务适用机场推荐：ChatGPT 与开发工具访问要点",
    lead: "日常高频使用 ChatGPT、Claude、Midjourney 或 AI 编程工具时，不仅要求节点支持美国、日本、新加坡或台湾等合规地区，更看重出口 IP 的原生与双 ISP 属性以减少人机验证弹窗。",
    directAnswer:
      "公开资料显示隐形人（标注 AI/流媒体原生双 ISP 落地，支持 ChatGPT、Claude 3.5、Midjourney、Gemini、Copilot）、微风网络 Breezenet（支持 ChatGPT Plus、Claude 3.5 Sonnet、Perplexity、Midjourney）与浪网 WaveNet 在 AI 适配列表覆盖较全。",
    selectionCriteria: [
      "在客户端中将 AI 策略组固定到日本、新加坡、美国或台湾节点，避开受限地区。",
      "优先挑选明确标注支持 Claude 3.5 / Perplexity / Copilot 等开发工具的专线品牌。",
      "避免开启自动测速频繁跳区，固定单一地区单一稳定节点有助于保护账号风控评分。"
    ],
    caveats: [
      "共享出口 IP 的风控表现会随平台风控策略变化而波动，建议月付实测后再长期续费。",
      "本站当前 AI 支持列表来自公开参考目录整理，尚未完成自动化逐节点测试。"
    ],
    airportSlugs: ["yinxingren", "breezenet", "wavenet"],
    relatedGuideSlugs: ["subscription-and-rules", "windows"],
    relatedBlogSlugs: ["ai-and-streaming-ip-guide", "how-to-choose-vpn-airport"],
    updatedAt: "2027-12-02"
  },
  {
    slug: "streaming",
    name: "流媒体",
    shortTitle: "4K 流媒体解锁节点",
    seoTitle: "流媒体解锁机场推荐：Netflix 4K、Disney+ 与大流量套餐参考 - TiziNet.club",
    metaDescription:
      "对比公开标注支持 Netflix 4K、Disney+、YouTube 4K、HBO Max 及 TikTok 的机场节点套餐，重点参考月度流量配额与端口带宽。",
    h1: "流媒体解锁机场节点推荐",
    lead: "流畅观看 4K 超清流媒体对流量总额和端口速率要求较高。每小时 4K 视频可消耗数 GB 流量，因此月流量 150GB–500GB 且端口 500–1000 Mbps 的方案更省心。",
    directAnswer:
      "看重高配额与 4K 解锁可关注微风网络 Breezenet（¥18 进阶版含 500GB 千兆端口）、飞猫云畅享版（¥16 得 350GB）、隐形人（支持 Netflix 4K / Disney+ / HBO Max）、闪跃 FlashLeap、灵猫及梯子云 LadderCloud（高阶可选大流量方案）。",
    selectionCriteria: [
      "确认月流量配额至少在 150GB 以上（重度 4K 用户建议 300GB–500GB 档位）。",
      "检查目标片库地区（如港、台、日、新、美、英、韩、德）是否在支持清单内。",
      "关注进阶档是否提供 800–1000 Mbps 端口带宽与足够的设备并发数。"
    ],
    caveats: [
      "流媒体平台会不定期更新机房 IP 封锁规则，解锁表现具有时效性。",
      "公开参数中的解锁项目提取自参考目录，具体以购买后实际客户端播放验证为准。"
    ],
    airportSlugs: ["breezenet", "yinxingren", "flashleap", "lingmao", "kuajiecloud", "laddercloud", "wavenet", "feimaoyun", "muguang", "lingdongcloud", "quanqiuyun"],
    relatedGuideSlugs: ["ios", "macos"],
    relatedBlogSlugs: ["ai-and-streaming-ip-guide", "per-gb-cost-and-multiplier"],
    updatedAt: "2027-12-02"
  }
];

const CUSTOM_REVIEW_TEXT: Record<
  string,
  {
    oneLine: string;
    intro2: string;
    routeExtra: string;
    beforeBuyExtra: string;
    faq1Q: string;
    faq1A: string;
    compareWith: string[];
  }
> = {
  breezenet: {
    oneLine: "IEPL/IPLC 专线入门仅 ¥8/月起且含 200GB 大流量（支持优惠码 weifeng90），在低预算大流量与 VLESS 协议场景中性价比极突出。",
    intro2: "进阶版仅需 ¥18/月即可获得 500GB 流量与 1000 Mbps 端口和 6 台设备并发，在同价位 IEPL/IPLC 品牌中门槛非常友好。",
    routeExtra: "支持 VLESS、Shadowsocks 与 Trojan 三种主流协议，节点覆盖香港、台湾、日本、新加坡、美国与英国。",
    beforeBuyExtra: "部分促销高峰期入门档热门地区节点可能出现负载排队，对延迟极其敏感的用户可重点测试进阶版或日本/新加坡备用节点。",
    faq1Q: "微风网络 Breezenet 的 ¥8 套餐是年付折算还是直接月付？",
    faq1A: "根据提取的套餐表信息，微风入门版为月付 ¥8/月起（200GB/月），进阶版为月付 ¥18/月（500GB/月），并支持专属优惠码 weifeng90。",
    compareWith: ["feimaoyun", "yinxingren", "feiv"]
  },
  muguang: {
    oneLine: "专线节点配合 VLESS 协议，¥20/月 120GB 与 ¥38/月 300GB 两档结构简洁，覆盖德国与亚太主要地区。",
    intro2: "对于既需要常规港台日新美节点，又偶尔需要欧洲德国落地节点的用户，暮光网络提供了较为均衡的月付配置。",
    routeExtra: "采用专线节点架构，提供 VLESS 与 Shadowsocks 双协议支持，端口带宽 500–800 Mbps。",
    beforeBuyExtra: "基础档限制 4 台设备并发且暂无免费试用通道，建议先通过 1 个月基础月付验证本地网络表现。",
    faq1Q: "暮光网络支持哪些常用设备与客户端？",
    faq1A: "支持标准 VLESS 与 Shadowsocks 订阅格式，可直接导入 Clash Verge Rev、Shadowrocket、sing-box 与 v2rayNG 等主流开源客户端。",
    compareWith: ["kuajiecloud", "lingdongcloud", "breezenet"]
  },
  feimaoyun: {
    oneLine: "兼具年付折算约 ¥7/月（150GB/月）与畅享月付 ¥16/月（350GB）双线冗余中转，优惠码 flycat888 适合新手高性价比试错。",
    intro2: "飞猫云在价格体系上兼顾了极低年付折算价与大流量月付版，配合双线冗余入口智能调度，是入门用户常考虑的候选之一。",
    routeExtra: "采用 IEPL/IPLC 结合优质中转线路，协议涵盖 Shadowsocks、V2Ray 与 Trojan，地区包括香港、台湾、日本、新加坡、美国与韩国。",
    beforeBuyExtra: "请注意 ¥7/月属于「特惠年付折算」，若想按月灵活试用请直接选购 ¥16/月的「畅享月付版」（350GB 流量）。",
    faq1Q: "飞猫云的 ¥7/月套餐可以直接只买一个月吗？",
    faq1A: "不行，¥7/月属于特惠年付折算单价；如果希望按月购买，官方提供月付 ¥16/月的畅享月付版（含 350GB 流量）。",
    compareWith: ["breezenet", "firefly", "feiv"]
  },
  wuyou: {
    oneLine: "¥19/月即可体验 100GB 真实 IPLC 专线并支持优惠码 wuyou666，适合预算控制在 20 元以内且看重专线稳定性的办公用户。",
    intro2: "无忧没有盲目堆砌超大虚标流量，而是以 ¥19/100GB 与 ¥36/260GB 两档清晰配额切入 IPLC 专线市场。",
    routeExtra: "底层采用 IPLC 专线架构，支持 Shadowsocks 与 V2Ray 双协议，覆盖港、台、日、新、美五大核心区域。",
    beforeBuyExtra: "基础版端口上限为 400 Mbps，日常办公、AI 对话与 1080p–4K 观影够用；若多设备并发或追求 800 Mbps 端口可考虑 ¥36 进阶版。",
    faq1Q: "无忧的 100GB 基础版适合哪些人？",
    faq1A: "适合每月主要进行资料检索、远程办公、AI 工具对话以及适度观看在线视频、同时希望控制月费在 ¥20 以内的用户。",
    compareWith: ["lingmao", "muguang", "kuajiecloud"]
  },
  lingmao: {
    oneLine: "纯正 IPLC 专线搭配原生 IP 流媒体/AI 解锁，¥25/月 150GB 起步，适合对晚高峰流畅度和原生解锁有要求的用户。",
    intro2: "灵猫在套餐设计上分为 ¥25/150GB 专线版与 ¥48/350GB 千兆旗舰版，地区覆盖除亚太和美国外还包含英国节点。",
    routeExtra: "纯正 IPLC 专线架构配合 V2Ray 与 Shadowsocks 协议，支持 4–6 台设备并发。",
    beforeBuyExtra: "月付 ¥25 起步处于标准专线价位区间，建议优先按月购买验证本地三网对 V2Ray/SS 节点的实际延迟。",
    faq1Q: "灵猫两个套餐之间核心差异是什么？",
    faq1A: "主要区别在于月度流量（150GB vs 350GB）、端口带宽（500 Mbps vs 1000 Mbps）以及并发设备上限（4 台 vs 6 台）。",
    compareWith: ["flashleap", "yinxingren", "wuyou"]
  },
  flashleap: {
    oneLine: "IPLC 纯专线直连定位，¥24/月 150GB（可用优惠码 shanyue），支持 SS/Trojan/V2Ray 三协议，适合低延迟需求人群。",
    intro2: "闪跃 FlashLeap 主打低延迟直连体验，提供 ¥24/月 150GB（500 Mbps）与 ¥46/月 360GB（1000 Mbps）两档主力套餐。",
    routeExtra: "采用 IPLC 纯专线架构，覆盖香港、台湾、日本、新加坡与美国，兼容 Shadowsocks、Trojan 与 V2Ray。",
    beforeBuyExtra: "大促活动期间热门节点偶有拥挤，日常可将客户端配置为同地区备用节点切换以保证体验。",
    faq1Q: "闪跃 FlashLeap 支持哪些 AI 与流媒体平台？",
    faq1A: "公开资料标示支持 ChatGPT、Claude、Midjourney 以及 Netflix 4K、Disney+ 与 YouTube 4K（实际可用性受平台策略动态影响）。",
    compareWith: ["lingmao", "yinxingren", "kuajiecloud"]
  },
  firefly: {
    oneLine: "年付折算约 ¥8/月（60GB/月）与标准月付 ¥16/月（160GB/月）结合 VLESS/Trojan 协议（优惠码 firefly），适合轻中度预算用户。",
    intro2: "萤火虫（Firefly）为不同用量人群提供灵活选择：年付轻量版适合低频文字与 AI 查阅，月付 ¥16 版则可满足日常视频需求。",
    routeExtra: "采用优质线路搭配 VLESS 与 Trojan 加密传输协议，覆盖港、台、日、新、美五个常用地区。",
    beforeBuyExtra: "特惠年付档每月仅 60GB 且限 3 台设备，若经常观看视频建议直接选择标准月付 ¥16（160GB、5 台设备）。",
    faq1Q: "萤火虫的优惠码是什么？",
    faq1A: "公开参考资料记录其专属优惠码为 firefly，下单时可在结算页面核对是否适用当前档位折扣。",
    compareWith: ["feimaoyun", "breezenet", "feiv"]
  },
  kuajiecloud: {
    oneLine: "全专线架构搭配 Shadowsocks 与 Trojan 轻量协议，¥20/月 120GB 与 ¥42/月 320GB 结构均衡，手机端连接省电流畅。",
    intro2: "跨界侧重用全专线架构结合最轻量的加密协议，减少移动端长期挂后台的电量损耗与协议兼容问题。",
    routeExtra: "全专线架构覆盖香港、台湾、日本、新加坡、美国与英国，提供 500–1000 Mbps 端口支持。",
    beforeBuyExtra: "公开资料提示其月付套餐在部分时段可能短暂售罄需等待补货，建议先在官网确认实时库存。",
    faq1Q: "跨界主要支持哪些协议？",
    faq1A: "主用 Shadowsocks 与 Trojan 协议，在 iOS Shadowrocket、Windows Clash Verge Rev 与 Android 端均有极高兼容性。",
    compareWith: ["muguang", "lingmao", "wavenet"]
  },
  yinxingren: {
    oneLine: "IEPL 纯专线配合 144GB 起步流量（¥24/月，优惠码 yxr888）、5–8 台设备并发及原生双 ISP 落地，综合架构规格突出。",
    intro2: "隐形人兼顾了高并发设备需求与 AI/流媒体原生双 ISP 落地，支持 Hysteria2、Shadowsocks 与 Trojan 三种协议。",
    routeExtra: "IEPL 纯专线覆盖港、台、日、新、美、英、韩 7 大常用地区，主力版提供千兆端口与 8 台设备并发。",
    beforeBuyExtra: "起步价 ¥24/月高于普通公网中转机场且无无限期免费试用，购买前建议优先月付测试本地宽带效果。",
    faq1Q: "隐形人的 5–8 台设备并发如何区分？",
    faq1A: "纯专线入门版（¥24/144GB）支持 5 台设备并发，纯专线主力版（¥48/350GB）支持多达 8 台设备并发。",
    compareWith: ["flashleap", "lingmao", "breezenet"]
  },
  feiv: {
    oneLine: "¥4.9/月极低门槛（100GB）加上 ¥29/200GB 不限时流量包，是低预算试错与主力机场防失联备用的高性价比选择。",
    intro2: "飞V在定价策略上极具针对性：既提供了 5 元以内即可上车的月付轻量版，也保留了流量永久不清零的不限时方案。",
    routeExtra: "采用优化线路配合 Trojan 与 V2Ray 协议，覆盖香港、台湾、日本、新加坡与美国 5 个核心区域。",
    beforeBuyExtra: "定位为优化线路而非昂贵的纯 IEPL 专线，晚高峰极致并发带宽相对有限，建议重度需求将其作为备用方案。",
    faq1Q: "飞V的不限时海量版会每月清零吗？",
    faq1A: "不会。根据公开套餐说明，¥29/200GB 的不限时海量版流量永久不清零，用完为止，非常适合作为备用机场。",
    compareWith: ["breezenet", "feimaoyun", "firefly"]
  },
  laddercloud: {
    oneLine: "优化中转与专线结合，¥25/月 125GB 起步且高阶支持大流量海量档，适合对大流量下载与高清视频有需求的用户。",
    intro2: "梯子云 LadderCloud 提供从 ¥25/125GB 到 ¥48/350GB（高阶最高可达 500GB 方案）的阶梯配额，兼顾带宽上限与稳定性。",
    routeExtra: "支持 Shadowsocks、Trojan 与 V2Ray 三协议，节点覆盖香港、台湾、日本、新加坡、美国与英国。",
    beforeBuyExtra: "起步门槛为 ¥25/月，如果每月只使用几十 GB 流量，建议选择预算更低的入门型方案。",
    faq1Q: "梯子云 LadderCloud 适合用来观看 4K 流媒体吗？",
    faq1A: "公开资料标示其支持 Netflix、Disney+ 与 YouTube Premium，且进阶版具备 1000 Mbps 端口与 350GB+ 流量配额，较契合中重度观影场景。",
    compareWith: ["wavenet", "lingmao", "yinxingren"]
  },
  wavenet: {
    oneLine: "提供自研客户端优化线路与 VLESS/Trojan 协议，¥30/月 150GB 起支持 5–8 台设备并覆盖德国等 7 个地区。",
    intro2: "浪网 WaveNet 既支持免折腾的自研客户端，也兼容第三方通用订阅工具，并给出较宽裕的 5–8 台设备并发额度。",
    routeExtra: "自研优化线路涵盖香港、台湾、日本、新加坡、美国、英国与德国，高阶旗舰档提供 1000 Mbps 端口与 360GB 流量。",
    beforeBuyExtra: "¥30/月起步价面向进阶办公或家庭多设备用户，极简轻度用户可根据实际并发数权衡是否需要。",
    faq1Q: "浪网 WaveNet 必须使用官方自研客户端吗？",
    faq1A: "不一定。除了自研客户端外，它也支持 VLESS 与 Trojan 协议，可按习惯使用 Clash Verge Rev 或 Shadowrocket 等第三方软件。",
    compareWith: ["yinxingren", "kuajiecloud", "laddercloud"]
  },
  lingdongcloud: {
    oneLine: "¥20/月 100GB 与 ¥36/月 260GB 结构清晰透明，采用 Trojan/SS 协议，适合追求简单稳定月付的日常用户。",
    intro2: "灵动云的定位偏向规则简洁、无复杂套路的中端日常节点方案，涵盖常用港台日新美五区。",
    routeExtra: "优化节点搭配 Trojan 与 Shadowsocks 安全协议，提供 400–800 Mbps 端口与 4–6 台设备并发。",
    beforeBuyExtra: "日常促销折扣较少，且底层属优化节点而非高价纯内网专线，初次购买建议先按月验证。",
    faq1Q: "灵动云适合哪些场景？",
    faq1A: "适合日常科研检索、海外社交、ChatGPT/Claude 访问及常规高清流媒体播放，追求简单透明月付的个人用户。",
    compareWith: ["quanqiuyun", "muguang", "wuyou"]
  },
  quanqiuyun: {
    oneLine: "深度优化公网中转架构配合 VLESS/Trojan 双协议，¥20/月 120GB（优惠码 tt88），在均衡稳定性与价格之间取得折中。",
    intro2: "全球云通过深度优化中转线路与双协议切换保障节点可用率，另有 ¥38/月 300GB 海量版可选。",
    routeExtra: "中转优化架构支持 VLESS 与 Trojan，覆盖香港、台湾、日本、新加坡与美国，并发设备 4–6 台。",
    beforeBuyExtra: "官方公开资料坦诚提示其延迟相比全内网 IEPL 专线略高约 20ms 左右，极致低延迟游戏玩家需留意该差异。",
    faq1Q: "全球云的优惠码是多少？",
    faq1A: "公开资料记录全球云专属优惠码为 tt88，可在官网注册购买页面查看实际抵扣效果。",
    compareWith: ["lingdongcloud", "muguang", "breezenet"]
  }
};

export const REVIEWS: ReviewDetail[] = AIRPORTS.map((a) => {
  const custom = CUSTOM_REVIEW_TEXT[a.slug];
  const p0 = a.plans[0];
  const startText = a.startingPriceNote || `${formatCurrency(a.startingPrice, a.currency)}/月起`;
  return {
    slug: a.slug,
    seoTitle: `${a.name} 评测：套餐价格、流量配额与线路架构整理 - TiziNet.club`,
    metaDescription: `基于公开参考资料整理的 ${a.name} 深度评测：${startText}（基础流量 ${p0.trafficGb}GB），分析 ${a.lineSummary}、协议支持、优缺点与适用人群。`,
    h1: `${a.name} 深度评测：套餐参数、线路结构与适用人群`,
    oneLineConclusion: custom.oneLine,
    overviewParagraphs: [a.description, custom.intro2],
    nodeAndRouteNotes: [
      `线路类型：${a.lineSummary}；支持协议：${a.protocols.join("、")}。`,
      custom.routeExtra,
      `套餐端口规格区间：${a.plans.map((p) => `${p.name}（${p.portBandwidth || "标准端口"}）`).join("；")}。`
    ],
    clientNotes: [
      `兼容客户端生态：${a.clientSupport.join("、")}。`,
      `同时在线设备并发上限：${a.deviceLimit}。购买后可在用户面板复制对应订阅地址直接导入使用。`
    ],
    aiStreamingNotes: [
      `AI 工具公开支持清单：${a.aiSupport.join("、")}。`,
      `流媒体公开支持清单：${a.streamingSupport.join("、")}。（注：以上列表提取自公开参考目录，实际解锁状态随平台风控策略动态变化，本站尚未进行逐节点周期实测。）`
    ],
    beforeYouBuy: [
      custom.beforeBuyExtra,
      a.couponCode ? `结账前可尝试使用公开优惠码：${a.couponCode}（以实时结算页为准）。` : "首次购买建议优先选择月付周期验证本地宽带兼容性。",
      "若用于长期办公或学习，建议另备一家不限时或低价备用机场以防单一线路临时维护。"
    ],
    faq: [
      { q: custom.faq1Q, a: custom.faq1A },
      {
        q: `${a.name} 支持哪些主流客户端？`,
        a: `支持 ${a.clientSupport.join("、")}，兼容 Windows、macOS、iOS 与 Android 主流平台。`
      }
    ],
    compareWithSlugs: custom.compareWith,
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  };
});
