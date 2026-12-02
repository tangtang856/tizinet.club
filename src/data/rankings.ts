import {
  AIRPORTS,
  Airport,
  Plan,
  calcEffectiveGb,
  calcPerGbCny,
  formatCurrency
} from "./airports";

export interface OverallRankItem {
  rank: number;
  airport: Airport;
  representativePlan: Plan;
  score: number;
  breakdown: {
    transparency: number; // 公开资料完整度 (0-25)
    architecture: number; // 线路架构与协议栈 (0-30)
    billingFlex: number; // 计费灵活与入门性价比 (0-25)
    compatibility: number; // 客户端、并发与解锁覆盖 (0-20)
  };
  summaryReason: string;
}

export interface ValueRankItem {
  rank: number;
  airport: Airport;
  plan: Plan;
  effectiveGb: number;
  perGbCny: number;
  priceDisplay: string;
}

/**
 * 综合排行榜（公开可核验维度评分，不使用虚构测速结果）：
 * 总分 100 分：
 * 1. 线路架构与协议栈（30分）：IEPL/IPLC 纯专线 vs 优质中转 + 多协议冗余
 * 2. 资料与计费透明度（25分）：套餐档位、端口带宽、设备限制公开清晰度
 * 3. 月付灵活性与每GB成本（25分）：支持月付及每GB单价表现
 * 4. 并发、地区与生态兼容（20分）：设备并发上限、AI/流媒体公开支持与通用客户端兼容
 */
export function getOverallRanking(): OverallRankItem[] {
  const scoringMap: Record<
    string,
    {
      planIndex: number;
      breakdown: OverallRankItem["breakdown"];
      reason: string;
    }
  > = {
    breezenet: {
      planIndex: 0,
      breakdown: { transparency: 24, architecture: 28, billingFlex: 25, compatibility: 18 },
      reason: "IEPL/IPLC 专线结合 VLESS/SS/Trojan 三协议，¥8/月得 200GB 在同级专线中入门性价比极突出。"
    },
    yinxingren: {
      planIndex: 0,
      breakdown: { transparency: 24, architecture: 29, billingFlex: 21, compatibility: 19 },
      reason: "IEPL 纯专线 + Hysteria2/SS/Trojan 三协议，144GB 起步并支持 5–8 台设备与双 ISP 落地。"
    },
    lingmao: {
      planIndex: 0,
      breakdown: { transparency: 23, architecture: 28, billingFlex: 21, compatibility: 18 },
      reason: "纯正 IPLC 专线 ¥25/月起享 150GB，原生流媒体与 AI 解锁覆盖均衡。"
    },
    flashleap: {
      planIndex: 0,
      breakdown: { transparency: 23, architecture: 28, billingFlex: 21, compatibility: 18 },
      reason: "IPLC 纯专线直连定位，支持 SS/Trojan/V2Ray 三协议，¥24/月得 150GB。"
    },
    feimaoyun: {
      planIndex: 1,
      breakdown: { transparency: 23, architecture: 26, billingFlex: 24, compatibility: 17 },
      reason: "IEPL/IPLC 结合双线冗余中转，月付版 ¥16/350GB 单价低廉且支持年付折算低门槛。"
    },
    muguang: {
      planIndex: 0,
      breakdown: { transparency: 23, architecture: 26, billingFlex: 22, compatibility: 18 },
      reason: "专线节点搭配 VLESS 协议，¥20/月 120GB 并覆盖德国与亚太节点。"
    },
    kuajiecloud: {
      planIndex: 0,
      breakdown: { transparency: 22, architecture: 27, billingFlex: 22, compatibility: 18 },
      reason: "全专线架构搭配 SS/Trojan 轻量协议，¥20/月 120GB 配置平衡。"
    },
    wavenet: {
      planIndex: 0,
      breakdown: { transparency: 23, architecture: 26, billingFlex: 20, compatibility: 19 },
      reason: "自研客户端优化线路 + VLESS/Trojan 协议，支持 5–8 台设备与欧亚多地区节点。"
    },
    wuyou: {
      planIndex: 0,
      breakdown: { transparency: 23, architecture: 27, billingFlex: 21, compatibility: 17 },
      reason: "¥19/月即可体验真实 IPLC 专线 100GB 配额，适合轻量日常办公。"
    },
    laddercloud: {
      planIndex: 0,
      breakdown: { transparency: 22, architecture: 25, billingFlex: 21, compatibility: 18 },
      reason: "优化中转与专线结合，高阶档位可扩展至大流量方案，适合重度视频用户。"
    },
    quanqiuyun: {
      planIndex: 0,
      breakdown: { transparency: 22, architecture: 23, billingFlex: 22, compatibility: 18 },
      reason: "深度中转优化配合 VLESS/Trojan 双协议，¥20/月 120GB 实用均衡。"
    },
    lingdongcloud: {
      planIndex: 0,
      breakdown: { transparency: 22, architecture: 23, billingFlex: 22, compatibility: 17 },
      reason: "¥20/月 100GB 结构简洁透明，Trojan 加密传输稳定。"
    },
    firefly: {
      planIndex: 1,
      breakdown: { transparency: 22, architecture: 22, billingFlex: 23, compatibility: 17 },
      reason: "VLESS/Trojan 协议加持，标准月付 ¥16/160GB 与年付折算 ¥8/月灵活可选。"
    },
    feiv: {
      planIndex: 0,
      breakdown: { transparency: 22, architecture: 20, billingFlex: 25, compatibility: 16 },
      reason: "¥4.9/月极低试错门槛，并额外提供 ¥29/200GB 不限时流量包作防失联备用。"
    }
  };

  const items: OverallRankItem[] = [];
  for (const airport of AIRPORTS) {
    if (airport.testStatus === "unverified") continue;
    const cfg = scoringMap[airport.slug];
    if (!cfg) continue;
    const plan = airport.plans[cfg.planIndex] || airport.plans[0];
    const b = cfg.breakdown;
    const total = b.transparency + b.architecture + b.billingFlex + b.compatibility;
    items.push({
      rank: 0,
      airport,
      representativePlan: plan,
      score: total,
      breakdown: b,
      summaryReason: cfg.reason
    });
  }

  items.sort((a, b) => b.score - a.score);
  return items.map((item, idx) => ({ ...item, rank: idx + 1 }));
}

/**
 * 性价比排行榜：
 * 严格区分「月付循环套餐」「年付折算套餐」与「不限时按量套餐」，不混排。
 */
export function getValueRankings(): {
  monthlyPlans: ValueRankItem[];
  longCyclePlans: ValueRankItem[];
  payAsYouGoPlans: ValueRankItem[];
} {
  const monthly: ValueRankItem[] = [];
  const longCycle: ValueRankItem[] = [];
  const payg: ValueRankItem[] = [];

  for (const airport of AIRPORTS) {
    if (airport.testStatus === "unverified") continue;
    for (const plan of airport.plans) {
      const perGb = calcPerGbCny(plan);
      if (perGb === null) continue;
      const entry: ValueRankItem = {
        rank: 0,
        airport,
        plan,
        effectiveGb: calcEffectiveGb(plan),
        perGbCny: perGb,
        priceDisplay: formatCurrency(plan.price, plan.currency)
      };
      if (plan.billingCycle === "monthly") {
        monthly.push(entry);
      } else if (plan.billingCycle === "pay-as-you-go") {
        payg.push(entry);
      } else {
        longCycle.push(entry);
      }
    }
  }

  const sortAndRank = (arr: ValueRankItem[]) =>
    arr
      .sort((a, b) => a.perGbCny - b.perGbCny)
      .map((item, i) => ({ ...item, rank: i + 1 }));

  return {
    monthlyPlans: sortAndRank(monthly),
    longCyclePlans: sortAndRank(longCycle),
    payAsYouGoPlans: sortAndRank(payg)
  };
}

/**
 * 低预算排行榜：筛选已核实、月付 <= ¥20 或年付折算月均 <= ¥10 或不限时低门槛包
 */
export function getBudgetRanking(): ValueRankItem[] {
  const items: ValueRankItem[] = [];
  for (const airport of AIRPORTS) {
    if (airport.testStatus === "unverified") continue;
    for (const plan of airport.plans) {
      if (!plan.verified) continue;
      const perGb = calcPerGbCny(plan);
      if (perGb === null) continue;
      const monthlyEq =
        plan.billingCycle === "annual"
          ? plan.price / 12
          : plan.billingCycle === "quarterly"
          ? plan.price / 3
          : plan.price;
      if (
        (plan.billingCycle === "monthly" && plan.price <= 20) ||
        (plan.billingCycle === "annual" && monthlyEq <= 10) ||
        (plan.billingCycle === "pay-as-you-go" && plan.price <= 30)
      ) {
        items.push({
          rank: 0,
          airport,
          plan,
          effectiveGb: calcEffectiveGb(plan),
          perGbCny: perGb,
          priceDisplay: formatCurrency(plan.price, plan.currency)
        });
      }
    }
  }
  items.sort((a, b) => a.plan.price - b.plan.price);
  return items.map((item, i) => ({ ...item, rank: i + 1 }));
}

export interface StabilityRankItem {
  rank: number;
  airport: Airport;
  lineArchitecture: string;
  redundancyMechanism: string;
  note: string;
}

/**
 * 稳定性架构排行：依据公开线路等级（IEPL/IPLC 纯专线 -> 专线+中转 -> 优化中转/自研线路）
 * 与多协议容灾能力排序，不虚构实测延迟。
 */
export function getStabilityRanking(): StabilityRankItem[] {
  const orderedSlugs: Array<{
    slug: string;
    lineArchitecture: string;
    redundancyMechanism: string;
    note: string;
  }> = [
    {
      slug: "yinxingren",
      lineArchitecture: "IEPL 纯专线内网传输（千兆主力档）",
      redundancyMechanism: "Shadowsocks / Trojan / Hysteria2 三协议备份 + 双 ISP 落地",
      note: "支持 5–8 台设备并发，本地三网延迟尚未实测"
    },
    {
      slug: "breezenet",
      lineArchitecture: "IEPL/IPLC 专线网络",
      redundancyMechanism: "VLESS / Shadowsocks / Trojan 三协议冗余切换",
      note: "起步 ¥8/200GB，高峰期热门节点可能偶发排队（尚未实测）"
    },
    {
      slug: "flashleap",
      lineArchitecture: "IPLC 纯专线直连",
      redundancyMechanism: "Shadowsocks / Trojan / V2Ray 多协议支持",
      note: "500–1000 Mbps 端口规格，本地延迟尚未实测"
    },
    {
      slug: "lingmao",
      lineArchitecture: "纯正 IPLC 专线 + 原生 IP 落地",
      redundancyMechanism: "V2Ray / Shadowsocks 双协议支持",
      note: "4–6 台设备并发，本地延迟尚未实测"
    },
    {
      slug: "kuajiecloud",
      lineArchitecture: "全专线架构",
      redundancyMechanism: "Shadowsocks / Trojan 双轻量协议切换",
      note: "500–1000 Mbps 端口，本地延迟尚未实测"
    },
    {
      slug: "wavenet",
      lineArchitecture: "自研客户端优化线路",
      redundancyMechanism: "自研客户端调度 + VLESS / Trojan 双协议",
      note: "5–8 台设备并发，覆盖德国等 7 国节点"
    },
    {
      slug: "wuyou",
      lineArchitecture: "IPLC 专线",
      redundancyMechanism: "Shadowsocks / V2Ray 双协议支持",
      note: "基础版 400 Mbps 端口上限，本地延迟尚未实测"
    },
    {
      slug: "muguang",
      lineArchitecture: "专线节点网络架构",
      redundancyMechanism: "VLESS / Shadowsocks 双协议支持",
      note: "500–800 Mbps 端口，本地延迟尚未实测"
    },
    {
      slug: "feimaoyun",
      lineArchitecture: "IEPL/IPLC + 优质双线中转",
      redundancyMechanism: "双线冗余入口智能调度 + SS/V2Ray/Trojan 三协议",
      note: "月付 350GB 档性价比高，本地延迟尚未实测"
    },
    {
      slug: "laddercloud",
      lineArchitecture: "优化中转 / 专线结合",
      redundancyMechanism: "SS / Trojan / V2Ray 三协议切换",
      note: "高阶支持大容量流量，本地延迟尚未实测"
    },
    {
      slug: "quanqiuyun",
      lineArchitecture: "深度优化中转架构",
      redundancyMechanism: "VLESS / Trojan 双协议互备",
      note: "官方资料提示相比纯内网专线延迟略高（尚未实测）"
    },
    {
      slug: "lingdongcloud",
      lineArchitecture: "优化节点架构",
      redundancyMechanism: "Trojan / Shadowsocks 双协议支持",
      note: "400–800 Mbps 端口规格，本地延迟尚未实测"
    },
    {
      slug: "firefly",
      lineArchitecture: "优质线路",
      redundancyMechanism: "VLESS / Trojan 现代协议双选",
      note: "适合轻中度用网，本地延迟尚未实测"
    },
    {
      slug: "feiv",
      lineArchitecture: "优化线路（含不限时备用包）",
      redundancyMechanism: "Trojan / V2Ray 双协议 + ¥29 不限时备用",
      note: "定位低预算试错与防失联备用，抗高峰预期弱于纯专线"
    }
  ];

  return orderedSlugs
    .map((cfg, idx) => {
      const airport = AIRPORTS.find((a) => a.slug === cfg.slug);
      if (!airport || airport.testStatus === "unverified") return null;
      return {
        rank: idx + 1,
        airport,
        lineArchitecture: cfg.lineArchitecture,
        redundancyMechanism: cfg.redundancyMechanism,
        note: cfg.note
      };
    })
    .filter((x): x is StabilityRankItem => x !== null);
}
