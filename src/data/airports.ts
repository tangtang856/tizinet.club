export type TestStatus = "tested" | "official-data" | "unverified";

export type BillingCycle = "monthly" | "quarterly" | "annual" | "pay-as-you-go";

export interface Plan {
  name: string;
  price: number;
  currency: "CNY" | "USD";
  billingCycle: BillingCycle;
  /** 套餐标称流量（GB），如果是年付套餐则为每月流量（annualTotal 表示全年总流量） */
  trafficGb: number;
  /** 流量计算周期：monthly=每月重置，annual-total=全年一次性总量，unlimited-time=不限时总量 */
  trafficPeriod: "monthly" | "annual-total" | "unlimited-time";
  /** 主流节点默认倍率（如 1、1.1 等），用于折算实际可用流量 = trafficGb / multiplier */
  defaultMultiplier: number;
  deviceLimit?: string;
  lineType: string;
  verified: boolean;
  notes?: string;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;

  officialUrl?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  currency?: "CNY" | "USD";
  lineSummary: string;
  clientSupport: string[];

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  categories: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;

  sources: string[];
  lastVerified?: string;
  testStatus: TestStatus;
  hasReview: boolean;
  editorialNotes: string[];
  unverifiedFields: string[];
}

export const USD_TO_CNY_REF = 7.25;

export function toCny(price: number, currency: "CNY" | "USD"): number {
  return currency === "USD" ? Number((price * USD_TO_CNY_REF).toFixed(2)) : price;
}

export function formatCurrency(price: number, currency: "CNY" | "USD"): string {
  if (currency === "USD") {
    return `$${price.toFixed(2)}（约 ¥${toCny(price, "USD").toFixed(1)}）`;
  }
  return `¥${price % 1 === 0 ? price : price.toFixed(2)}`;
}

export function calcEffectiveGb(plan: Plan): number {
  const mult = plan.defaultMultiplier > 0 ? plan.defaultMultiplier : 1;
  return Number((plan.trafficGb / mult).toFixed(1));
}

export function calcPerGbCny(plan: Plan): number | null {
  if (!plan.verified) return null;
  const priceCny = toCny(plan.price, plan.currency);
  const effGb = calcEffectiveGb(plan);
  if (effGb <= 0) return null;

  if (plan.billingCycle === "quarterly" && plan.trafficPeriod === "monthly") {
    return Number((priceCny / (effGb * 3)).toFixed(3));
  }
  if (plan.billingCycle === "annual" && plan.trafficPeriod === "monthly") {
    return Number((priceCny / (effGb * 12)).toFixed(3));
  }
  return Number((priceCny / effGb).toFixed(3));
}

export const AIRPORTS: Airport[] = [
  {
    id: "just-my-socks",
    name: "Just My Socks",
    slug: "just-my-socks",
    tagline: "搬瓦工官方运营的代理服务，支持 IP 被封自动更换",
    description:
      "Just My Socks 是知名 VPS 厂商 BandwagonHost（搬瓦工）官方直营的代理服务，主打 CN2 GIA 与 CMI+NTT 等直连优化线路，核心卖点是节点 IP 被阻断后后台自动更换，无需用户手动维护服务器。",
    officialUrl: "https://justmysocks.net",
    startingPrice: 5.88,
    currency: "USD",
    lineSummary: "CN2 GIA / CMI+NTT / 少量高价 IPLC 方案",
    clientSupport: ["Clash Verge Rev", "Shadowrocket", "v2rayNG", "sing-box", "Shadowsocks 原生客户端"],
    plans: [
      {
        name: "LA 500（洛杉矶 CN2 GIA）",
        price: 5.88,
        currency: "USD",
        billingCycle: "monthly",
        trafficGb: 500,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        deviceLimit: "最多 5 台设备",
        lineType: "CN2 GIA / 2.5Gbps 端口",
        verified: true,
        notes: "最受新手欢迎的入门月付套餐"
      },
      {
        name: "LA 1000（洛杉矶 CN2 GIA）",
        price: 9.88,
        currency: "USD",
        billingCycle: "monthly",
        trafficGb: 1000,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        deviceLimit: "不限设备数",
        lineType: "CN2 GIA / 5Gbps 端口",
        verified: true
      },
      {
        name: "HK CMI+NTT 500",
        price: 8.99,
        currency: "USD",
        billingCycle: "monthly",
        trafficGb: 500,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        deviceLimit: "最多 5 台设备",
        lineType: "香港 CMI + NTT 优化线路",
        verified: true
      },
      {
        name: "London 500",
        price: 6.8,
        currency: "USD",
        billingCycle: "monthly",
        trafficGb: 500,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        deviceLimit: "最多 5 台设备",
        lineType: "伦敦联通优化线路",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray / VMess"],
    regions: ["美国洛杉矶", "中国香港", "日本东京", "英国伦敦"],
    deviceLimit: "入门套餐限 5 台，1TB 及以上套餐不限设备数",
    aiSupport: ["官方以直连代理为主，ChatGPT/Claude 可用性视分配 IP 而定（尚未实测）"],
    streamingSupport: ["官方未承诺全区流媒体解锁（视具体分配 IP 而定，尚未实测）"],
    advantages: [
      "背靠搬瓦工官方运营，公开可查的历史存续时间较长",
      "IP 被阻断后自动后台更换，大幅降低维护成本",
      "1:1 真实流量无倍率套路，LA 套餐流量额度较大",
      "支持按月付费与支付宝/PayPal 结算，试错成本可控"
    ],
    disadvantages: [
      "节点地区较少，仅覆盖美、港、日、英等少数核心机房",
      "不主打流媒体和 AI 专线分流解锁，无内网 IEPL（高阶香港/日本专线价格高昂）",
      "美元计价受汇率波动影响，无内置中文定制客户端"
    ],
    suitableFor: ["追求防跑路与长期省心的用户", "需要大流量美西 CN2 GIA 节点", "熟悉第三方客户端（如小火箭、Clash）的用户"],
    categories: ["beginner", "stable", "budget"],
    sources: [
      "https://justmysocks.net",
      "公开套餐目录与 BandwagonHost 服务条款整理（2026-12 核验）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: [
      "价格与流量依据公开官网参数整理，汇率按 1 USD ≈ 7.25 CNY 仅作横向参考。",
      "本地各运营商晚高峰真实延迟与丢包率尚未在本站完成实测。"
    ],
    unverifiedFields: ["各地区节点实时流媒体解锁状态", "国内三网晚高峰实测吞吐量"]
  },
  {
    id: "mojie",
    name: "魔戒机场（MoJie）",
    slug: "mojie",
    tagline: "主打不限时按量计费的轻量备用与高性价比机场",
    description:
      "魔戒机场以“流量不限时长、用完为止”的按量付费模式著称，类似手机流量加油包，不按月清零。支持直连与公网隧道中转，适合低频用网或作为主力专线机场之外的防失联备用方案。",
    officialUrl: "官网入口域名存在动态轮换（常见如 mojie.app 等，需以官方邮箱或通知为准）",
    startingPrice: 14.9,
    currency: "CNY",
    lineSummary: "直连节点 + 公网隧道中转（非 IEPL 专线）",
    clientSupport: ["Clash Verge Rev", "Shadowrocket", "v2rayNG", "sing-box", "官方定制客户端"],
    plans: [
      {
        name: "轻量不限时包 130G",
        price: 14.9,
        currency: "CNY",
        billingCycle: "pay-as-you-go",
        trafficGb: 130,
        trafficPeriod: "unlimited-time",
        defaultMultiplier: 1,
        deviceLimit: "未设严格单人硬限制（严禁公开分享）",
        lineType: "公网隧道中转 / 直连",
        verified: true,
        notes: "不限时，非月付清零套餐"
      },
      {
        name: "标准不限时包 420G",
        price: 42.0,
        currency: "CNY",
        billingCycle: "pay-as-you-go",
        trafficGb: 420,
        trafficPeriod: "unlimited-time",
        defaultMultiplier: 1,
        deviceLimit: "未设严格单人硬限制（严禁公开分享）",
        lineType: "公网隧道中转 / 直连",
        verified: true
      },
      {
        name: "高速不限时包 750G",
        price: 69.0,
        currency: "CNY",
        billingCycle: "pay-as-you-go",
        trafficGb: 750,
        trafficPeriod: "unlimited-time",
        defaultMultiplier: 1,
        deviceLimit: "未设严格单人硬限制（严禁公开分享）",
        lineType: "公网隧道中转 / 直连",
        verified: true
      }
    ],
    protocols: ["VMess", "Trojan", "Hysteria2"],
    regions: ["中国香港", "日本", "新加坡", "中国台湾", "美国", "英国", "德国", "韩国", "马来西亚"],
    deviceLimit: "官方未对合理自用设备数设硬性上限（严禁多人群体合租分享）",
    aiSupport: ["公开资料显示支持 ChatGPT、Gemini 等常用 AI 服务（实际连通性尚未实测）"],
    streamingSupport: ["公开资料显示部分节点支持 Netflix、Disney+（实际解锁稳定性尚未实测）"],
    advantages: [
      "不限时按量计费，低频用户不必每月白白浪费到期流量",
      "所有节点 1:1 计费，无隐藏高倍率陷阱",
      "单 GB 门槛极低（130G 仅约 ¥14.9），非常适合作为第二备用机场",
      "协议覆盖 VMess、Trojan 及 Hysteria2，兼容新版客户端"
    ],
    disadvantages: [
      "以公网隧道中转为主，高峰期稳定性预期弱于 IEPL 专线机场",
      "官网域名经常变动，需注意识别真实入口防钓鱼",
      "不限时套餐不可直接等同于高频大流量月付主力的稳定保障"
    ],
    suitableFor: ["低频查阅资料的用户", "作为主力机场之外的防失联备用梯子", "预算极低想先小额试错的新手"],
    categories: ["budget", "beginner"],
    sources: [
      "公开社区整理与魔戒公开套餐说明（2026-12 核验）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: [
      "魔戒 1 元体验包因依赖邀请规则且不可续费，未纳入常规性价比自动排序。",
      "因采用不限时计费模式，性价比榜中将其单独归入「不限时按量计费」独立维度展示。"
    ],
    unverifiedFields: ["当前最新可用官网镜像域名实时连通性", "晚高峰公网中转实际丢包率"]
  },
  {
    id: "wgetcloud",
    name: "WgetCloud（微基云）",
    slug: "wgetcloud",
    tagline: "专注 BGP + IEPL 专线的老牌稳定办公型机场",
    description:
      "WgetCloud（原 GaCloud，成立于 2021 年）定位中高端稳定路线，采用 BGP 多线入口配合 IEPL 国际内网专线及亚马逊 Global Accelerator 加速架构，主打用户分组与单节点动态限速以保障晚高峰体验。",
    officialUrl: "以官方发布页与用户面板最新入口为准（存在防封域名切换）",
    startingPrice: 49,
    currency: "CNY",
    lineSummary: "BGP 入口 + IEPL 专线 / Global Accelerator",
    clientSupport: ["Clash", "Shadowrocket", "Surge", "Stash", "Quantumult X", "v2rayN", "官方全平台客户端"],
    plans: [
      {
        name: "基础专线（月付参考）",
        price: 59,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 140,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        deviceLimit: "3 台同时在线 IP/设备",
        lineType: "BGP + IEPL 专线",
        verified: true,
        notes: "公开资料常见月付参考区间 ¥49–¥79（流量 120–160GB），此处取典型中间档 ¥59 / 140GB 作基准说明"
      },
      {
        name: "优质专线（月付参考）",
        price: 79,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 180,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        deviceLimit: "3 台同时在线 IP/设备",
        lineType: "BGP + IEPL 优质专线",
        verified: true,
        notes: "公开资料区间 ¥59–¥99，实际下单请以官网实时结算页为准"
      }
    ],
    protocols: ["Trojan"],
    regions: ["中国香港", "日本", "中国台湾", "新加坡", "美国", "韩国", "英国", "德国", "加拿大", "澳大利亚等"],
    deviceLimit: "约 3 个同时在线 IP/设备",
    aiSupport: ["公开资料显示支持 ChatGPT、Claude、Gemini 等主流 AI 服务（尚未实测）"],
    streamingSupport: ["公开资料显示支持 Netflix、Disney+、YouTube 4K（尚未实测）"],
    advantages: [
      "BGP + IEPL 专线架构配合用户分组机制，抗拥塞设计明确",
      "以 Trojan 协议为核心，加密特征接近常规 HTTPS 流量",
      "提供自研全平台客户端，也兼容第三方通用订阅导入"
    ],
    disadvantages: [
      "起步月费明显高于公网中转机场，不适合追求极低单价的用户",
      "在线设备/IP 限制在 3 个左右，多设备家庭共享不够宽松",
      "节点存在动态限速机制（通常约 200Mbps 级别），不适合跑极限单线程测速"
    ],
    suitableFor: ["远程办公与研发协作用户", "重视晚高峰专线稳定性的中重度用户", "偏好省心客户端体验的上班族"],
    categories: ["premium", "stable", "ai", "streaming"],
    sources: [
      "公开评测档案与 WgetCloud 服务架构说明整理（2026-12 核验）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: [
      "WgetCloud 不同时期促销与 85 折新人券会导致到手价浮动，文中仅以常规公开区间作参考。",
      "真实晚高峰延迟抖动与 AI 解锁风控率尚未进行周期性实测。"
    ],
    unverifiedFields: ["当期新用户 85 折优惠政策实时有效性", "单节点动态限速阈值近期是否调整"]
  },
  {
    id: "flowercloud",
    name: "FlowerCloud（花云）",
    slug: "flowercloud",
    tagline: "一线老牌全线 IEPL 专线机场，含低倍率节点与原生落地",
    description:
      "FlowerCloud（花云，成立于 2021 年左右）是圈内知名度较高的第一梯队商业专线机场，采用国内多入口配合 IEPL 国际专线与 BGP 智能中转，提供部分 0.2 倍率低消耗节点及特色家宽/原生 IP 落地。",
    officialUrl: "受防封策略影响，订阅与面板入口以官方实时通知为准",
    startingPrice: 39,
    currency: "CNY",
    lineSummary: "多入口 BGP + 全线 IEPL 国际专线",
    clientSupport: ["Clash", "Shadowrocket", "Surge", "Quantumult X", "Stash"],
    plans: [
      {
        name: "Global Acceleration Air（年付）",
        price: 128,
        currency: "CNY",
        billingCycle: "annual",
        trafficGb: 20,
        trafficPeriod: "monthly",
        defaultMultiplier: 1.1,
        deviceLimit: "仅限本人使用",
        lineType: "IEPL 专线（主流节点 1.1x 倍率）",
        verified: true,
        notes: "年付 ¥128，每月 20GB 标称流量"
      },
      {
        name: "Global Acceleration Lite（月付）",
        price: 39,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 150,
        trafficPeriod: "monthly",
        defaultMultiplier: 1.1,
        deviceLimit: "个人合理使用",
        lineType: "IEPL 专线（主流节点 1.1x / 实验节点 0.2x）",
        verified: true
      },
      {
        name: "Global Acceleration Plus（月付）",
        price: 58,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 400,
        trafficPeriod: "monthly",
        defaultMultiplier: 1.1,
        deviceLimit: "个人合理使用",
        lineType: "IEPL 专线（主流节点 1.1x / 实验节点 0.2x）",
        verified: true
      },
      {
        name: "Global Acceleration Max（月付）",
        price: 113,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 1000,
        trafficPeriod: "monthly",
        defaultMultiplier: 1.1,
        deviceLimit: "个人合理使用",
        lineType: "IEPL 专线",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["中国香港", "日本", "中国台湾", "新加坡", "美国", "韩国", "英国", "法国", "德国", "土耳其", "巴西", "阿根廷等 30+ 地区"],
    deviceLimit: "仅限账户本人使用（需留意面板在线客户端限制）",
    aiSupport: ["公开资料显示对 ChatGPT 等 AI 服务解锁表现友好（尚未实测）"],
    streamingSupport: ["公开资料显示支持 Netflix、Disney+、HBO 等主流流媒体，含原生落地节点（尚未实测）"],
    advantages: [
      "全线 IEPL 专线架构，Lite 档 ¥39/150GB 月付在专线机场中门槛相对亲民",
      "提供 0.2 倍率实验性节点，适合拉取大文件时节省流量配额",
      "包含部分原生/家宽特色落地（如 AT&T、Virgin Media 等），兼顾 AI 与流媒体需求"
    ],
    disadvantages: [
      "主流节点默认 1.1 倍率，实际可用流量略低于标称值（计算成本时必须折算）",
      "当前采用“订阅开关”/直连临时开启订阅机制，长期自动托管更新不如传统链接省事",
      "客服与售后入口相对克制，新手首次获取订阅需仔细阅读面板指引"
    ],
    suitableFor: ["需要 IEPL 专线但希望月付控制在 ¥40 左右的用户", "有高流量或低倍率下载需求的用户", "AI 工具与多区流媒体用户"],
    categories: ["premium", "stable", "ai", "streaming"],
    sources: [
      "公开套餐目录（Air/Lite/Plus/Max）及社区技术档案整理（2026-12 核验）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: [
      "本站每 GB 成本计算已按花云主流节点 1.1 倍率自动折算实际可用流量（如 150GB ÷ 1.1 ≈ 136.4GB）。",
      "特色家宽 IP 节点的实时风控情况与订阅开关当前流程尚未实测。"
    ],
    unverifiedFields: ["实验性 0.2x 节点当前在线数量", "近期各地区流媒体解锁即时状态"]
  },
  {
    id: "tag-vpn",
    name: "TAG 机场",
    slug: "tag-vpn",
    tagline: "老牌多国家节点专线机场，主打 100+ 地区与家宽原生 IP",
    description:
      "TAG 机场约成立于 2016 年，是业内资历较老的 IEPL 专线服务商之一。核心竞争力在于极其丰富的全球落地节点（覆盖 100+ 国家和地区）及大量真实家宽/原生 ISP IP 资源。",
    officialUrl: "以官方防失联导航与公告渠道为准",
    startingPrice: 99,
    currency: "CNY",
    lineSummary: "IEPL 专线 + BGP 中转（全线支持 Full Cone UDP）",
    clientSupport: ["Clash Verge Rev", "Shadowrocket", "Stash", "Surge", "Quantumult X"],
    plans: [
      {
        name: "Special（年付轻量备用）",
        price: 150,
        currency: "CNY",
        billingCycle: "annual",
        trafficGb: 200,
        trafficPeriod: "annual-total",
        defaultMultiplier: 1,
        lineType: "IEPL 专线",
        verified: true,
        notes: "全年共 200GB 总流量（非每月 200GB），公开参考价约 ¥140–¥162/年"
      },
      {
        name: "Bronze（季付主力）",
        price: 170,
        currency: "CNY",
        billingCycle: "quarterly",
        trafficGb: 250,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        lineType: "IEPL 专线",
        verified: true,
        notes: "公开参考价约 ¥160–¥185/季，每月 250GB"
      },
      {
        name: "Silver（月付主力）",
        price: 99,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 500,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        lineType: "IEPL 专线",
        verified: true,
        notes: "公开参考价约 ¥99–¥114/月，每月 500GB"
      }
    ],
    protocols: ["Shadowsocks (Full Cone UDP)"],
    regions: ["全球 100+ 国家和地区（含港、日、台、新、美、欧及大量冷门国家原生落地）"],
    deviceLimit: "尚未核实明确固定上限（以官方购买页说明为准）",
    aiSupport: ["公开资料显示家宽/原生 IP 对 ChatGPT、Claude、Gemini、Cursor 风控极友好（尚未实测）"],
    streamingSupport: ["公开资料显示全面解锁 Netflix、Disney+、Hulu、HBO、Prime Video 等多区内容（尚未实测）"],
    advantages: [
      "覆盖 100+ 国家/地区，包含中亚、南美、东欧等极冷门地区节点",
      "拥有大量香港 HKT/HGC、日本 SoftBank/KDDI、美国 AT&T 等家宽与原生 IP",
      "支持 Full Cone UDP，适合对 NAT 类型敏感的多人联机与实时通信场景"
    ],
    disadvantages: [
      "月付起步价接近百元（Silver 约 ¥99/月），轻量用户门槛偏高",
      "Special 年付 200GB 为全年总量而非每月流量，购买时需注意区分以免误解",
      "仅主用 Shadowsocks 协议，部分极端网络环境下不如多协议混合备选灵活"
    ],
    suitableFor: ["跨境电商与海外社媒多区运营", "需要干净住宅/原生 IP 访问 AI 与开发工具的团队", "有冷门国家节点刚需的专业用户"],
    categories: ["premium", "stable", "ai", "streaming"],
    sources: [
      "公开套餐档案与节点地区统计整理（2026-12 核验）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: [
      "Special 套餐标明的 200GB 为全年一次性总流量，已在成本计算模型中按 annual-total 准确折算。",
      "具体冷门节点实时在线率及家宽 IP 洁净度尚未在本站实测。"
    ],
    unverifiedFields: ["具体同时在线设备数上限", "各冷门国家节点当前实时可用比例"]
  },
  {
    id: "kuromis",
    name: "Kuromis（库洛米）",
    slug: "kuromis",
    tagline: "主打 AnyTLS / SS-2022 的高端专线服务（部分参数待核验）",
    description:
      "Kuromis 约成立于 2022 年，定位高端专线机场，公开资料显示其已逐步收敛至 AnyTLS 与 Shadowsocks-2022 现代协议，并区分个人版与家庭版（Family）并发额度。由于当前未获取最新完整官网实时价格表，本站暂将其列为「部分资料尚未核实」。",
    officialUrl: "以官方实时入口为准（本站尚未直接核验最新结算页）",
    startingPrice: undefined,
    currency: "CNY",
    lineSummary: "专线中继（公开资料提及唯云等专线，实时线路尚待核验）",
    clientSupport: ["Clash Meta (Mihomo)", "Shadowrocket", "sing-box", "Stash"],
    plans: [
      {
        name: "Mini / Base 个人参考档（待核验）",
        price: 45,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 100,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        deviceLimit: "约 2–3 个在线 IP",
        lineType: "专线中继",
        verified: false,
        notes: "社区公开引用区间 ¥40–¥52/月，当前未核验最新精确流量与价格"
      }
    ],
    protocols: ["AnyTLS", "Shadowsocks-2022"],
    regions: ["中国香港", "日本", "中国台湾", "新加坡", "美国等主流地区（具体节点列表待核验）"],
    deviceLimit: "个人版约 2–3 在线 IP，家庭版支持更多并发（具体规则待核验）",
    aiSupport: ["社区资料显示支持 ChatGPT（尚未核验）"],
    streamingSupport: ["社区资料显示支持 Netflix、Disney+（尚未核验）"],
    advantages: [
      "采用 AnyTLS 与 SS-2022 较新协议栈，适配现代客户端内核",
      "区分个人版与家庭版并发配置，满足多终端用户需求"
    ],
    disadvantages: [
      "部分新老套餐价格与精确流量配额在不同时期调整较大，当前尚未完成一手核验",
      "个人基础版对在线 IP 数限制较严（2–3 个）"
    ],
    suitableFor: ["希望关注 AnyTLS / SS-2022 新协议专线动向的进阶用户（购买前请务必自行核实官网实时套餐）"],
    categories: ["premium"],
    sources: [
      "第三方公开整理档案（2026-12 检索，尚缺一手官方结算页核验）"
    ],
    lastVerified: "尚未核实",
    testStatus: "unverified",
    hasReview: false,
    editorialNotes: [
      "依据本站编辑政策：未核实套餐不参与自动性价比排行与综合榜排序，仅保留基础资料档案供参考。"
    ],
    unverifiedFields: ["最新月付/年付精确价格与流量", "当前可用节点总数", "实时客服与售后响应速度"]
  }
];

export function getAirportBySlug(slug: string): Airport | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}

export function getVerifiedAirports(): Airport[] {
  return AIRPORTS.filter((a) => a.testStatus !== "unverified");
}
