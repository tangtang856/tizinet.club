export type TestStatus = "tested" | "official-data" | "unverified";

export type BillingCycle = "monthly" | "quarterly" | "annual" | "pay-as-you-go";

export interface Plan {
  name: string;
  price: number;
  currency: "CNY" | "USD";
  billingCycle: BillingCycle;
  /** 套餐标称流量（GB），年付且 trafficPeriod="monthly" 时为每月可用流量 */
  trafficGb: number;
  trafficPeriod: "monthly" | "annual-total" | "unlimited-time";
  defaultMultiplier: number;
  portBandwidth?: string;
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
  affiliateUrl: string;
  couponCode?: string;

  startingPrice: number;
  startingPriceNote?: string;
  currency: "CNY" | "USD";
  lineSummary: string;
  clientSupport: string[];

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit: string;

  aiSupport: string[];
  streamingSupport: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  categories: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;

  sources: string[];
  lastVerified: string;
  testStatus: TestStatus;
  hasReview: boolean;
  editorialNotes: string[];
  unverifiedFields: string[];
}

export function formatCurrency(price: number, currency: "CNY" | "USD"): string {
  if (currency === "USD") {
    return `$${price.toFixed(2)}`;
  }
  return `¥${price % 1 === 0 ? price : price.toFixed(1)}`;
}

export function calcEffectiveGb(plan: Plan): number {
  const mult = plan.defaultMultiplier > 0 ? plan.defaultMultiplier : 1;
  return Number((plan.trafficGb / mult).toFixed(1));
}

export function calcPerGbCny(plan: Plan): number | null {
  if (!plan.verified) return null;
  const effGb = calcEffectiveGb(plan);
  if (effGb <= 0) return null;

  if (plan.billingCycle === "quarterly" && plan.trafficPeriod === "monthly") {
    return Number((plan.price / (effGb * 3)).toFixed(3));
  }
  if (plan.billingCycle === "annual" && plan.trafficPeriod === "monthly") {
    return Number((plan.price / (effGb * 12)).toFixed(3));
  }
  return Number((plan.price / effGb).toFixed(3));
}

const DEFAULT_CLIENTS = ["Clash Verge Rev", "Shadowrocket", "sing-box", "v2rayNG", "Stash / Surge"];

export const AIRPORTS: Airport[] = [
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    slug: "breezenet",
    tagline: "IEPL/IPLC 专线网络 · ¥8/月起享 200GB 大流量与 VLESS 协议支持",
    description:
      "微风网络 Breezenet 主打高性价比 IEPL/IPLC 专线接入，入门月付仅 ¥8 即提供 200GB 大流量与 VLESS/SS/Trojan 多协议兼容，兼顾新手低成本试错与流媒体、AI 访问场景。",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    couponCode: "weifeng90",
    startingPrice: 8,
    currency: "CNY",
    lineSummary: "IEPL/IPLC 专线网络",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "微风入门版",
        price: 8,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 200,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "4 台设备",
        lineType: "IEPL/IPLC 专线",
        verified: true,
        notes: "¥8/月起，200GB 大流量，支持优惠码 weifeng90"
      },
      {
        name: "微风进阶版",
        price: 18,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 500,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "1000 Mbps",
        deviceLimit: "6 台设备",
        lineType: "IEPL/IPLC 高速专线",
        verified: true,
        notes: "千兆端口与 500GB 大流量月付方案"
      }
    ],
    protocols: ["VLESS", "Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT Plus", "Claude 3.5 Sonnet", "Perplexity", "Midjourney"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K", "TikTok"],
    advantages: [
      "¥8/月起步享 200GB 大流量，每 GB 成本低至 ¥0.040",
      "IEPL/IPLC 专线架构，支持 VLESS 现代传输协议",
      "提供专属优惠码 weifeng90，流媒体与 AI 覆盖广泛"
    ],
    disadvantages: [
      "入门版在大型促销高峰期部分热门节点可能出现负载排队"
    ],
    suitableFor: ["低预算追求大流量的新手用户", "日常 4K 流媒体与 AI 对话用户"],
    categories: ["budget", "beginner", "streaming", "ai", "stable"],
    sources: ["https://jiediantuijian.shop/airport/breezenet/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: [
      "套餐价格与流量提取自参考站 jiediantuijian.shop 公开目录；本站本地三网连续实测尚未单独执行。"
    ],
    unverifiedFields: ["实际下单时优惠码 weifeng90 实时折扣幅度", "各省份三网晚高峰实测吞吐"]
  },
  {
    id: "muguang",
    name: "暮光网络",
    slug: "muguang",
    tagline: "专线节点网络架构 · ¥20/月起享 120GB 配额与 VLESS 协议",
    description:
      "暮光网络采用专线节点结合 VLESS 与 Shadowsocks 协议，基础月付 ¥20 提供 120GB 流量，整体定价均衡，适合重视连接平稳度与日常高清视频播放的用户。",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    startingPrice: 20,
    currency: "CNY",
    lineSummary: "专线节点架构",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "专线基础月付",
        price: 20,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 120,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "4 台设备",
        lineType: "专线节点",
        verified: true,
        notes: "¥20/月起，120GB/月专线节点"
      },
      {
        name: "海量进阶月付",
        price: 38,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 300,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "800 Mbps",
        deviceLimit: "6 台设备",
        lineType: "专线节点",
        verified: true,
        notes: "300GB/月，支持更多并发设备"
      }
    ],
    protocols: ["VLESS", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium"],
    advantages: [
      "专线节点网络架构，晚高峰连接平稳",
      "120GB 起步月流量充裕，支持 VLESS 协议",
      "月付 ¥20 与 ¥38 两档跨度清晰"
    ],
    disadvantages: [
      "设备并发限制在 4–6 台，暂未提供免费试用"
    ],
    suitableFor: ["注重均衡稳定性的月付用户", "需要欧洲德国与亚太节点的流媒体用户"],
    categories: ["budget", "beginner", "streaming", "stable"],
    sources: ["https://jiediantuijian.shop/airport/muguang/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["数据提取自参考站公开套餐表，购买前请以注册面板实时金额为准。"],
    unverifiedFields: ["本地三网实测延迟与晚高峰丢包率"]
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    slug: "feimaoyun",
    tagline: "IEPL/IPLC 结合优质中转 · 年付折算约 ¥7/月起 / 月付 ¥16 起",
    description:
      "飞猫云结合 IEPL/IPLC 与优质中转线路并采用双线冗余入口调度，提供年付折算约 ¥7/月（150GB/月）与畅享月付版 ¥16/月（350GB/月），并支持专属优惠码 flycat888。",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    couponCode: "flycat888",
    startingPrice: 7,
    startingPriceNote: "年付折算约 ¥7/月起（月付版 ¥16/月起）",
    currency: "CNY",
    lineSummary: "IEPL/IPLC / 优质中转线路",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "特惠年付折算",
        price: 84,
        currency: "CNY",
        billingCycle: "annual",
        trafficGb: 150,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "400 Mbps",
        deviceLimit: "4 台设备",
        lineType: "IEPL/IPLC / 优质中转",
        verified: true,
        notes: "年付约 ¥84/年（折算约 ¥7/月），每月 150GB，优惠码 flycat888"
      },
      {
        name: "畅享月付版",
        price: 16,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 350,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "800 Mbps",
        deviceLimit: "6 台设备",
        lineType: "双线冗余入口智能调度",
        verified: true,
        notes: "标准月付 ¥16/月，含 350GB 大流量"
      }
    ],
    protocols: ["Shadowsocks", "V2Ray", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Copilot"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium"],
    advantages: [
      "畅享月付 ¥16 得 350GB（约 ¥0.046/GB），月付性价比突出",
      "IEPL/IPLC 与双线冗余入口调度，新手友好",
      "支持优惠码 flycat888"
    ],
    disadvantages: [
      "¥7/月属于年付折算价，新手建议先从 ¥16 月付版试水",
      "冷门小众国家节点相对精简"
    ],
    suitableFor: ["预算有限且需要较大月流量的学生与新手", "需要香港/日本/韩国/美国主流地区的用户"],
    categories: ["beginner", "budget", "streaming"],
    sources: ["https://jiediantuijian.shop/airport/feimaoyun/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["严格区分年付折算（¥7/月）与标准月付（¥16/月），避免误导新手直接年付。"],
    unverifiedFields: ["本地实测延迟与优惠码当前折扣比例"]
  },
  {
    id: "wuyou",
    name: "无忧",
    slug: "wuyou",
    tagline: "真实 IPLC 专线 · ¥19/月起享 100GB 均衡配额",
    description:
      "无忧主打亲民门槛的 IPLC 专线体验，¥19/月起提供 100GB 流量，支持 Shadowsocks 与 V2Ray 多协议，另有 260GB 进阶月付可选，并支持优惠码 wuyou666。",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    couponCode: "wuyou666",
    startingPrice: 19,
    currency: "CNY",
    lineSummary: "IPLC 专线",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "无忧基础版",
        price: 19,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 100,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "400 Mbps",
        deviceLimit: "4 台设备",
        lineType: "IPLC 专线",
        verified: true,
        notes: "¥19/月起，100GB/月，优惠码 wuyou666"
      },
      {
        name: "无忧进阶版",
        price: 36,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 260,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "800 Mbps",
        deviceLimit: "6 台设备",
        lineType: "IPLC 专线",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "Disney+", "YouTube HD"],
    advantages: [
      "¥19/月亲民门槛即可使用 IPLC 专线",
      "100GB–260GB 配额贴合日常办公与资料检索",
      "支持优惠码 wuyou666"
    ],
    disadvantages: [
      "基础版 400 Mbps 端口带宽上限处于中等水平"
    ],
    suitableFor: ["希望以 20 元以内月费使用 IPLC 专线的日常办公用户"],
    categories: ["budget", "stable", "beginner"],
    sources: ["https://jiediantuijian.shop/airport/wuyou/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["套餐资料提取自参考站公开页面，未含本地三网实测。"],
    unverifiedFields: ["实际结算优惠力度与实时节点在线率"]
  },
  {
    id: "lingmao",
    name: "灵猫",
    slug: "lingmao",
    tagline: "纯正 IPLC 专线 · ¥25/月起享 150GB 与原生 IP 解锁",
    description:
      "灵猫聚焦纯正 IPLC 专线与原生 IP 流媒体/AI 解锁，基础 IPLC 专线版 ¥25/月含 150GB 流量，旗舰版 ¥48/月提供 350GB 与 1000 Mbps 端口，兼顾稳定性与观影体验。",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    startingPrice: 25,
    currency: "CNY",
    lineSummary: "IPLC 专线",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "IPLC 专线版",
        price: 25,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 150,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "4 台设备",
        lineType: "IPLC 专线",
        verified: true,
        notes: "¥25/月起，150GB/月"
      },
      {
        name: "旗舰大流量版",
        price: 48,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 350,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "1000 Mbps",
        deviceLimit: "6 台设备",
        lineType: "IPLC 专线 + 原生 IP 落地",
        verified: true
      }
    ],
    protocols: ["V2Ray", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude 3.5 Sonnet", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "纯正 IPLC 专线，注重低延迟与抗封锁",
      "150GB 起步流量与原生 IP 解锁兼备"
    ],
    disadvantages: [
      "¥25/月起步价属于标准专线区间，高于入门中转机场"
    ],
    suitableFor: ["看重原生 IP 解锁与晚高峰流畅度的流媒体及 AI 用户"],
    categories: ["stable", "premium", "streaming"],
    sources: ["https://jiediantuijian.shop/airport/lingmao/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["基础参数源自参考站提取，真实风控表现需以个人网络实测为准。"],
    unverifiedFields: ["本地宽带实际解锁实时状态"]
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    tagline: "IPLC 纯专线直连 · ¥24/月起享 150GB 与低延迟体验",
    description:
      "闪跃 FlashLeap 采用 IPLC 纯专线架构，支持 Shadowsocks、Trojan 与 V2Ray 多协议，入门版 ¥24/月提供 150GB 流量，进阶版 ¥46/月提供 360GB 与千兆端口，支持优惠码 shanyue。",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    couponCode: "shanyue",
    startingPrice: 24,
    currency: "CNY",
    lineSummary: "IPLC 纯专线",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "纯专线入门版",
        price: 24,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 150,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "4 台设备",
        lineType: "IPLC 纯专线",
        verified: true,
        notes: "¥24/月起，150GB/月，优惠码 shanyue"
      },
      {
        name: "纯专线进阶版",
        price: 46,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 360,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "1000 Mbps",
        deviceLimit: "6 台设备",
        lineType: "IPLC 纯专线",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Midjourney"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K"],
    advantages: [
      "IPLC 纯专线直连定位，协议覆盖 SS/Trojan/V2Ray",
      "150GB–360GB 月度流量搭配优惠码 shanyue"
    ],
    disadvantages: [
      "促销活动期间部分热门区域节点可能需错峰切换"
    ],
    suitableFor: ["注重低延迟响应的游戏、AI 与 4K 流媒体用户"],
    categories: ["stable", "premium", "streaming"],
    sources: ["https://jiediantuijian.shop/airport/flashleap/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["参数由参考站公开表格提取，优惠码实际生效情况以下单页为准。"],
    unverifiedFields: ["实际优惠码减免比例与三网晚高峰实测"]
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    tagline: "优质线路与 VLESS 协议 · 年付折算约 ¥8/月起 / 月付 ¥16 起",
    description:
      "萤火虫（Firefly）主打轻量经济与 VLESS/Trojan 安全传输，年付折算约 ¥8/月起含 60GB/月流量，另有标准月付版 ¥16/月含 160GB 流量，支持专属优惠码 firefly。",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    couponCode: "firefly",
    startingPrice: 8,
    startingPriceNote: "年付折算约 ¥8/月（标准月付 ¥16/月起）",
    currency: "CNY",
    lineSummary: "优质线路",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "特惠年付折算",
        price: 96,
        currency: "CNY",
        billingCycle: "annual",
        trafficGb: 60,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "300 Mbps",
        deviceLimit: "3 台设备",
        lineType: "优质线路",
        verified: true,
        notes: "年付约 ¥96/年（折算约 ¥8/月），每月 60GB，优惠码 firefly"
      },
      {
        name: "标准月付版",
        price: 16,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 160,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "600 Mbps",
        deviceLimit: "5 台设备",
        lineType: "优质线路",
        verified: true,
        notes: "标准月付 ¥16/月，含 160GB/月"
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "3–5 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "YouTube Premium"],
    advantages: [
      "年付折算仅约 ¥8/月（标准月付 ¥16/160GB），入门门槛低",
      "支持 VLESS 与 Trojan 现代传输协议",
      "可使用优惠码 firefly"
    ],
    disadvantages: [
      "基础特惠档 60GB 流量偏轻量，重度观影建议选标准月付 160GB 版"
    ],
    suitableFor: ["轻中度日常网页与 AI 查询用户", "希望按月 ¥16 尝试 VLESS 协议的新手"],
    categories: ["budget", "beginner"],
    sources: ["https://jiediantuijian.shop/airport/firefly/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["已明确区分年付折算档（¥8/月）与标准月付档（¥16/月）。"],
    unverifiedFields: ["本地宽带实际吞吐与实时在线率"]
  },
  {
    id: "kuajiecloud",
    name: "跨界",
    slug: "kuajiecloud",
    tagline: "全专线架构 · ¥20/月起享 120GB 与轻量高兼容协议",
    description:
      "跨界采用全专线架构搭配 Shadowsocks 与 Trojan 轻量协议，基础版 ¥20/月提供 120GB 流量，旗舰版 ¥42/月提供 320GB 与千兆端口，兼顾移动设备低功耗与连接稳定性。",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    startingPrice: 20,
    currency: "CNY",
    lineSummary: "全专线架构",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "全专线基础版",
        price: 20,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 120,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "4 台设备",
        lineType: "全专线架构",
        verified: true,
        notes: "¥20/月起，120GB/月"
      },
      {
        name: "全专线旗舰版",
        price: 42,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 320,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "1000 Mbps",
        deviceLimit: "6 台设备",
        lineType: "全专线架构",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Perplexity"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "全专线架构设计，¥20/120GB 入门成本适中",
      "Shadowsocks / Trojan 协议轻量，手机端省电且兼容广泛"
    ],
    disadvantages: [
      "部分热门月付套餐偶有售罄需留意补货周期"
    ],
    suitableFor: ["偏好 Shadowsocks 轻量协议与稳定专线的个人用户"],
    categories: ["stable", "premium", "streaming"],
    sources: ["https://jiediantuijian.shop/airport/kuajiecloud/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["套餐资料由参考站公开目录提取，购买前请确认当前库存状态。"],
    unverifiedFields: ["实际节点晚高峰延迟实测"]
  },
  {
    id: "yinxingren",
    name: "隐形人",
    slug: "yinxingren",
    tagline: "IEPL 纯专线 · ¥24/月起享 144GB 流量与原生双 ISP 落地",
    description:
      "隐形人以 IEPL 纯专线内网传输与 144GB 起步大流量为特色，支持 Shadowsocks、Trojan 与 Hysteria2 协议及 5–8 台设备并发，针对 AI 与流媒体提供双 ISP 落地支持，支持优惠码 yxr888。",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    couponCode: "yxr888",
    startingPrice: 24,
    currency: "CNY",
    lineSummary: "IEPL 纯专线",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "纯专线入门版",
        price: 24,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 144,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "5 台设备",
        lineType: "IEPL 纯专线",
        verified: true,
        notes: "¥24/月起，144GB/月，优惠码 yxr888"
      },
      {
        name: "纯专线主力版",
        price: 48,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 350,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "1000 Mbps",
        deviceLimit: "8 台设备",
        lineType: "IEPL 纯专线",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "Hysteria2"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "韩国"],
    deviceLimit: "5–8 台设备",
    aiSupport: ["ChatGPT", "Claude 3.5", "Midjourney", "Gemini", "Copilot"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube Premium", "HBO Max"],
    advantages: [
      "IEPL 纯专线配合 144GB 起步大流量（¥0.167/GB）",
      "并发设备支持 5–8 台，协议涵盖 Hysteria2",
      "注重 AI 与流媒体双 ISP 原生落地，可用优惠码 yxr888"
    ],
    disadvantages: [
      "月付门槛高于普通公网中转机场，不支持无限期免费试用"
    ],
    suitableFor: ["多终端用户与开发团队", "对 AI 工具与 4K 流媒体双 ISP 落地有较高要求的用户"],
    categories: ["premium", "stable", "ai", "streaming"],
    sources: ["https://jiediantuijian.shop/airport/yinxingren/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["核心参数提取自参考站，实测延迟尚未在本站本地采集。"],
    unverifiedFields: ["本地三网实测表现与优惠码实时生效状态"]
  },
  {
    id: "feiv",
    name: "飞V",
    slug: "feiv",
    tagline: "¥4.9 超低月付起步 · 兼备 ¥29 不限时 200GB 备用套餐",
    description:
      "飞V以 ¥4.9/月（100GB）的超低门槛和 ¥29（200GB）不限时流量包为主要特点，采用优化线路与 Trojan/V2Ray 协议，非常适合极低预算试错或作为主力机场之外的防失联备用线路。",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    startingPrice: 4.9,
    currency: "CNY",
    lineSummary: "优化线路",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "轻量入门版",
        price: 4.9,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 100,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "300 Mbps",
        deviceLimit: "3 台设备",
        lineType: "优化线路",
        verified: true,
        notes: "¥4.9/月起，100GB/月"
      },
      {
        name: "不限时海量版",
        price: 29,
        currency: "CNY",
        billingCycle: "pay-as-you-go",
        trafficGb: 200,
        trafficPeriod: "unlimited-time",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "5 台设备",
        lineType: "优化线路（流量永久不清零）",
        verified: true,
        notes: "不限时按量套餐，200GB 用完为止"
      }
    ],
    protocols: ["Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "3–5 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["YouTube HD", "Bilibili 港澳台"],
    advantages: [
      "¥4.9/月极低试错门槛（每 GB 仅 ¥0.049）",
      "提供罕见的 ¥29/200GB 不限时流量包，适合做备用气囊"
    ],
    disadvantages: [
      "非 IEPL 内网专线，晚高峰带宽与海外冷门地区覆盖较精简"
    ],
    suitableFor: ["预算极低的轻度用户体验", "需要一个永不过期不限时备用的多机场用户"],
    categories: ["budget", "beginner"],
    sources: ["https://jiediantuijian.shop/airport/feiv/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["不限时海量版在性价比榜中已单独归入「不限时按量计费」类别，不与月付混排。"],
    unverifiedFields: ["晚高峰优化线路跨省丢包率实测"]
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    tagline: "优化中转与专线兼顾 · ¥25/月起支持高并发大流量方案",
    description:
      "梯子云 LadderCloud 兼顾优化中转与专线传输，基础版 ¥25/月提供 125GB，海量专线版 ¥48/月提供 350GB（最高可选 500GB 级别大流量方案），支持 SS/Trojan/V2Ray 与多区流媒体。",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    startingPrice: 25,
    currency: "CNY",
    lineSummary: "优化中转 / 专线",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "中转基础版",
        price: 25,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 125,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "4 台设备",
        lineType: "优化中转 / 专线",
        verified: true,
        notes: "¥25/月起，125GB/月"
      },
      {
        name: "海量专线版",
        price: 48,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 350,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "1000 Mbps",
        deviceLimit: "6 台设备",
        lineType: "海量专线",
        verified: true,
        notes: "官方高阶档最高可达 500GB 流量方案"
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium"],
    advantages: [
      "中转与专线配合，适合大流量文件同步与长视频观看",
      "千兆端口上限，支持三大主流基础协议"
    ],
    disadvantages: [
      "起步月费为标准 ¥25 档，轻量极简需求可看更低门槛方案"
    ],
    suitableFor: ["每月流量消耗较大的视频观看与研发同步用户"],
    categories: ["streaming", "stable"],
    sources: ["https://jiediantuijian.shop/airport/laddercloud/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["套餐资料由参考站公开表格整理。"],
    unverifiedFields: ["最高 500GB 档位的具体当前定价与本地实测速度"]
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    tagline: "自研客户端优化线路 · ¥30/月起享 150GB 与 5–8 台设备并发",
    description:
      "浪网 WaveNet 主打自研客户端优化线路与 VLESS/Trojan 先进加密协议，入门 ¥30/月含 150GB 流量与 5 台设备并发，旗舰版 ¥58/月含 360GB 与 8 台设备支持，面向进阶与稳定优先人群。",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    startingPrice: 30,
    currency: "CNY",
    lineSummary: "自研客户端优化线路",
    clientSupport: ["WaveNet 自研客户端", ...DEFAULT_CLIENTS],
    plans: [
      {
        name: "自研优化版",
        price: 30,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 150,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "600 Mbps",
        deviceLimit: "5 台设备",
        lineType: "自研客户端优化线路",
        verified: true,
        notes: "¥30/月起，150GB/月"
      },
      {
        name: "自研旗舰版",
        price: 58,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 360,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "1000 Mbps",
        deviceLimit: "8 台设备",
        lineType: "自研优化千兆线路",
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
    deviceLimit: "5–8 台设备",
    aiSupport: ["ChatGPT Plus", "Claude 3.5 Sonnet", "Perplexity"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K"],
    advantages: [
      "提供自研客户端优化体验并保留通用协议兼容性",
      "5–8 台设备并发空间宽裕，覆盖德国等欧亚主流节点",
      "支持 VLESS 与 Trojan 加密协议"
    ],
    disadvantages: [
      "¥30/月起步价偏中高端，更适合重视稳定与省心操作的进阶用户"
    ],
    suitableFor: ["多设备办公人群", "喜欢自研简化客户端或欧洲/美亚全面节点的用户"],
    categories: ["premium", "stable", "streaming", "ai"],
    sources: ["https://jiediantuijian.shop/airport/wavenet/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["参数提取自参考站公开页面，未含本地三网连续实测。"],
    unverifiedFields: ["自研客户端当前支持的操作系统版本列表"]
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    slug: "lingdongcloud",
    tagline: "均衡优化节点 · ¥20/月起享 100GB 与 Trojan 稳定传输",
    description:
      "灵动云采用优化节点与 Trojan/Shadowsocks 协议，基础月付 ¥20 提供 100GB 流量，畅享月付 ¥36 提供 260GB，配置规则清晰直观，适合喜欢简单透明账单的中度日常用户。",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    startingPrice: 20,
    currency: "CNY",
    lineSummary: "优化节点",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "均衡基础版",
        price: 20,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 100,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "400 Mbps",
        deviceLimit: "4 台设备",
        lineType: "优化节点",
        verified: true,
        notes: "¥20/月起，100GB/月"
      },
      {
        name: "畅享月付版",
        price: 36,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 260,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "800 Mbps",
        deviceLimit: "6 台设备",
        lineType: "优化节点",
        verified: true
      }
    ],
    protocols: ["Trojan", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "YouTube 4K", "Disney+"],
    advantages: [
      "计费与套餐结构清晰（¥20/100GB、¥36/260GB）",
      "Trojan 加密传输稳定，日常流媒体与 AI 支持全面"
    ],
    disadvantages: [
      "日常促销优惠码相对较少，线路属优化节点而非高价纯内网专线"
    ],
    suitableFor: ["追求月付 20–36 元区间、配置简洁的日常用户"],
    categories: ["beginner", "budget", "streaming"],
    sources: ["https://jiediantuijian.shop/airport/lingdongcloud/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["资料由参考站提取整理，购买前建议月付验证本地网络表现。"],
    unverifiedFields: ["晚高峰实际丢包率"]
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    slug: "quanqiuyun",
    tagline: "深度中转优化 · ¥20/月起享 120GB 与 VLESS/Trojan 双协议",
    description:
      "全球云定位深度优化公网中转，经典版 ¥20/月含 120GB 流量，海量版 ¥38/月含 300GB 流量，结合 VLESS 与 Trojan 双协议提高节点可用率，支持专属优惠码 tt88。",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    couponCode: "tt88",
    startingPrice: 20,
    currency: "CNY",
    lineSummary: "中转优化",
    clientSupport: DEFAULT_CLIENTS,
    plans: [
      {
        name: "中转经典版",
        price: 20,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 120,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "500 Mbps",
        deviceLimit: "4 台设备",
        lineType: "中转优化",
        verified: true,
        notes: "约 ¥20/月起，120GB/月，优惠码 tt88"
      },
      {
        name: "中转海量版",
        price: 38,
        currency: "CNY",
        billingCycle: "monthly",
        trafficGb: 300,
        trafficPeriod: "monthly",
        defaultMultiplier: 1,
        portBandwidth: "800 Mbps",
        deviceLimit: "6 台设备",
        lineType: "中转优化",
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "深度优化中转架构，¥20/120GB 与 ¥38/300GB 实用均衡",
      "支持 VLESS 与 Trojan 双协议，可使用优惠码 tt88"
    ],
    disadvantages: [
      "相比纯内网专线延迟略高约 20ms 左右"
    ],
    suitableFor: ["注重视频流畅度且希望月付控制在 20–38 元的日常用户"],
    categories: ["beginner", "streaming"],
    sources: ["https://jiediantuijian.shop/airport/quanqiuyun/（2027-12-02 提取核对）"],
    lastVerified: "2027-12-02",
    testStatus: "official-data",
    hasReview: true,
    editorialNotes: ["基础价格与优惠码信息提取自参考站公开页面。"],
    unverifiedFields: ["三网实测延迟与优惠码 tt88 实时生效情况"]
  }
];

export function getAirportBySlug(slug: string): Airport | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}

export function getVerifiedAirports(): Airport[] {
  return AIRPORTS.filter((a) => a.testStatus !== "unverified");
}
