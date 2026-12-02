import {
  AIRPORTS,
  Airport,
  Plan,
  calcEffectiveGb,
  calcPerGbCny,
  formatCurrency,
  toCny
} from "./airports";

export interface OverallRankItem {
  rank: number;
  airport: Airport;
  representativePlan: Plan;
  score: number;
  breakdown: {
    transparency: number; // 公开资料完整度 (0-25)
    architecture: number; // 线路架构与容灾 (0-30)
    billingFlex: number; // 计费灵活与月付门槛 (0-25)
    compatibility: number; // 协议与客户端兼容性 (0-20)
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
 * 1. 线路架构与容灾能力（30分）：IEPL 专线 / CN2 GIA + 自动换IP / 多入口冗余
 * 2. 资料与计费透明度（25分）：官网公开可查、无隐藏倍率或倍率清晰
 * 3. 付费灵活度与入门门槛（25分）：支持月付或按量、低试错成本
 * 4. 协议与客户端兼容性（20分）：主流开源客户端通用订阅、多协议支持
 *
 * 注：testStatus === "unverified" 的品牌不参与自动排序。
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
    "just-my-socks": {
      planIndex: 0,
      breakdown: { transparency: 24, architecture: 26, billingFlex: 23, compatibility: 17 },
      reason: "官方直营透明度高、IP 被封自动更换机制降低维护门槛，月付约 ¥42.6 得 500GB CN2 GIA。"
    },
    flowercloud: {
      planIndex: 1,
      breakdown: { transparency: 21, architecture: 28, billingFlex: 21, compatibility: 18 },
      reason: "全线 IEPL 专线与 BGP 多入口，Lite 月付 ¥39/150GB 门槛在专线品牌中较为友好。"
    },
    wgetcloud: {
      planIndex: 0,
      breakdown: { transparency: 21, architecture: 28, billingFlex: 18, compatibility: 19 },
      reason: "BGP + IEPL / GA 专线配合动态限速与分组机制，Trojan 核心与自研+通用客户端兼备。"
    },
    "tag-vpn": {
      planIndex: 2,
      breakdown: { transparency: 20, architecture: 27, billingFlex: 16, compatibility: 16 },
      reason: "覆盖 100+ 国家及丰富原生/家宽 IP，支持 Full Cone UDP；主要短板在于月付起步价偏高。"
    },
    mojie: {
      planIndex: 0,
      breakdown: { transparency: 19, architecture: 17, billingFlex: 25, compatibility: 18 },
      reason: "不限时按量计费且 1:1 无倍率，入门 ¥14.9 试错成本极低；但以公网中转为主而非 IEPL 专线。"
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
 * 严格区分「月付/周期循环套餐」与「不限时按量套餐」，不把两者直接混排。
 * 未核实套餐 (verified === false 或 testStatus === "unverified") 坚决剔除。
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
 * 低预算排行榜：筛选已核实、单次支付 <= ¥60 或月均 <= ¥45 的入门方案
 */
export function getBudgetRanking(): ValueRankItem[] {
  const items: ValueRankItem[] = [];
  for (const airport of AIRPORTS) {
    if (airport.testStatus === "unverified") continue;
    for (const plan of airport.plans) {
      if (!plan.verified) continue;
      const priceCny = toCny(plan.price, plan.currency);
      const perGb = calcPerGbCny(plan);
      if (perGb === null) continue;
      const monthlyEq =
        plan.billingCycle === "annual"
          ? priceCny / 12
          : plan.billingCycle === "quarterly"
          ? priceCny / 3
          : priceCny;
      if (priceCny <= 60 || monthlyEq <= 45) {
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
  items.sort((a, b) => toCny(a.plan.price, a.plan.currency) - toCny(b.plan.price, b.plan.currency));
  return items.map((item, i) => ({ ...item, rank: i + 1 }));
}

export interface StabilityRankItem {
  rank: number;
  airport: Airport;
  lineArchitecture: string;
  redundancyMechanism: string;
  historyNote: string;
}

/**
 * 稳定性排行：严格依据公开线路架构与容灾机制，不使用虚构测速延迟。
 */
export function getStabilityRanking(): StabilityRankItem[] {
  const orderedSlugs: Array<{
    slug: string;
    lineArchitecture: string;
    redundancyMechanism: string;
    historyNote: string;
  }> = [
    {
      slug: "wgetcloud",
      lineArchitecture: "BGP 多线入口 + IEPL 国际内网专线 / GA 加速",
      redundancyMechanism: "用户分组隔离 + 单节点约 200Mbps 动态限速防止晚高峰抢占",
      historyNote: "成立于 2021 年，专注商务稳定路线（本地实测延迟尚未采集）"
    },
    {
      slug: "flowercloud",
      lineArchitecture: "多省 BGP 智能中转 + 全线 IEPL 国际专线",
      redundancyMechanism: "订阅开关防探测机制 + 多组专线入口热备",
      historyNote: "成立于 2021 年左右，一线专线品牌（本地实测延迟尚未采集）"
    },
    {
      slug: "just-my-socks",
      lineArchitecture: "多运营商 CN2 GIA / CMI+NTT 直连优化",
      redundancyMechanism: "IP 被阻断后后台自动秒级切换新 IP，免人工运维",
      historyNote: "BandwagonHost 官方直营多年（不含内网 IEPL，直连受骨干网波动影响）"
    },
    {
      slug: "tag-vpn",
      lineArchitecture: "IEPL 专线 + BGP 中转（Full Cone UDP）",
      redundancyMechanism: "全球 100+ 地区多落地节点冗余，单个地区故障可快速切换",
      historyNote: "约成立于 2016 年，老牌多节点服务商（本地实测延迟尚未采集）"
    },
    {
      slug: "mojie",
      lineArchitecture: "公网隧道中转 + 直连节点",
      redundancyMechanism: "主备节点切换，适合作为主力专线之外的低成本备用防失联方案",
      historyNote: "公网中转在特殊时期抗抖动能力通常弱于 IEPL 专线（尚未实测）"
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
        historyNote: cfg.historyNote
      };
    })
    .filter((x): x is StabilityRankItem => x !== null);
}
