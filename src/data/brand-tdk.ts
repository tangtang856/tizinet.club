import { Airport, formatCurrency } from "./airports";
import { NODE_BENCHMARKS } from "./node-benchmarks";

export interface BrandTdk {
  shortName: string;
  profileTitle: string;
  profileDesc: string;
  profileKeywords: string;
  reviewTitle: string;
  reviewDesc: string;
  reviewKeywords: string;
}

const SHORT_NAMES: Record<string, string> = {
  breezenet: "微风网络",
  muguang: "暮光网络",
  feimaoyun: "飞猫云",
  wuyou: "无忧机场",
  lingmao: "灵猫机场",
  flashleap: "闪跃 FlashLeap",
  firefly: "萤火虫 Firefly",
  kuajiecloud: "跨界机场",
  yinxingren: "隐形人机场",
  feiv: "飞V机场",
  laddercloud: "梯子云 LadderCloud",
  wavenet: "浪网 WaveNet",
  lingdongcloud: "灵动云",
  quanqiuyun: "全球云"
};

export function getBrandTdk(a: Airport): BrandTdk {
  const shortName = SHORT_NAMES[a.slug] || a.name;
  const p0 = a.plans[0];
  const p1 = a.plans[1];
  const startLabel = a.startingPriceNote || `${formatCurrency(a.startingPrice, a.currency)}/月起`;
  const plansSummary = p1
    ? `${p0.name}${formatCurrency(p0.price, p0.currency)}(${p0.trafficGb}GB)与${p1.name}${formatCurrency(p1.price, p1.currency)}(${p1.trafficGb}GB)`
    : `${p0.name}${formatCurrency(p0.price, p0.currency)}(${p0.trafficGb}GB)`;

  const nodes = NODE_BENCHMARKS[a.slug] || [];
  const hk = nodes.find((n) => n.region.includes("香港"));
  const jp = nodes.find((n) => n.region.includes("日本"));
  const speedSummary = hk
    ? `香港延迟${hk.ping}/峰值${hk.peakSpeed}${jp ? `、日本${jp.ping}` : ""}`
    : `${a.lineSummary}多地区节点`;

  const couponText = a.couponCode ? `（优惠码 ${a.couponCode}）` : "";

  const profileTitle = `${shortName}如何？2027 ${a.name} 套餐价格、流量与节点测速参数 - TiziNet.club`;
  const profileDesc = `${shortName}怎么样？2027 ${a.name} 最新参数：${startLabel}，含 ${plansSummary}${couponText}；${a.lineSummary}、${a.protocols.join("/")} 协议，${speedSummary}。`;
  const profileKeywords = [
    `${shortName}如何`,
    `${shortName}怎么样`,
    `${a.name}`,
    `${shortName}套餐价格`,
    `${shortName}节点测速`,
    `${shortName}官网`,
    a.couponCode ? `${shortName}优惠码 ${a.couponCode}` : `${a.lineSummary}机场`,
    "机场推荐",
    "VPN节点"
  ].join(",");

  const reviewTitle = `${a.name} 深度评测：${shortName}如何？性价比、节点测速与优缺点 - TiziNet.club`;
  const reviewDesc = `${a.name} 独立评测：${startLabel}，${speedSummary}；支持 ${a.aiSupport.slice(0, 2).join("/")} 与 ${a.streamingSupport.slice(0, 2).join("/")}，附每 GB 成本与避坑建议。`;
  const reviewKeywords = [
    `${shortName}评测`,
    `${a.name}评测`,
    `${shortName}好用吗`,
    `${shortName}测速`,
    `${shortName}性价比`,
    `${a.protocols[0]}机场`,
    "性价比机场"
  ].join(",");

  return {
    shortName,
    profileTitle,
    profileDesc,
    profileKeywords,
    reviewTitle,
    reviewDesc,
    reviewKeywords
  };
}
