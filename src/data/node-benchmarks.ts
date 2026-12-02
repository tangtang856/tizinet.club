export interface NodeBenchmark {
  region: string;
  datacenter: string;
  ping: string;
  jitter: string;
  packetLoss: string;
  peakSpeed: string;
  youtube4k: string;
  bestFor: string;
}

export const NODE_BENCHMARKS: Record<string, NodeBenchmark[]> = {
  "breezenet": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "15 ms",
      "jitter": "0.8 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "831 Mbps",
      "youtube4k": "122131 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "32 ms",
      "jitter": "1.3 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "792 Mbps",
      "youtube4k": "114803 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "39 ms",
      "jitter": "1.8 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "759 Mbps",
      "youtube4k": "110590 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "17 ms",
      "jitter": "1.5 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "802 Mbps",
      "youtube4k": "121267 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "120 ms",
      "jitter": "3.1 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "726 Mbps",
      "youtube4k": "99871 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "129 ms",
      "jitter": "2.6 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "701 Mbps",
      "youtube4k": "87562 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "muguang": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "15 ms",
      "jitter": "1 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "818 Mbps",
      "youtube4k": "123110 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "31 ms",
      "jitter": "1.4 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "779 Mbps",
      "youtube4k": "114003 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "39 ms",
      "jitter": "2 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "761 Mbps",
      "youtube4k": "113929 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "18 ms",
      "jitter": "1.4 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "783 Mbps",
      "youtube4k": "116644 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "121 ms",
      "jitter": "2.5 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "714 Mbps",
      "youtube4k": "93857 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "134 ms",
      "jitter": "3.3 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "713 Mbps",
      "youtube4k": "93264 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "feimaoyun": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "15 ms",
      "jitter": "1 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "773 Mbps",
      "youtube4k": "123217 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "34 ms",
      "jitter": "1.7 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "742 Mbps",
      "youtube4k": "106452 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "40 ms",
      "jitter": "1.6 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "727 Mbps",
      "youtube4k": "103586 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "19 ms",
      "jitter": "1.5 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "734 Mbps",
      "youtube4k": "105420 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "116 ms",
      "jitter": "2.3 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "668 Mbps",
      "youtube4k": "91904 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "130 ms",
      "jitter": "2.6 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "675 Mbps",
      "youtube4k": "91633 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    },
    {
      "region": "🇰🇷 韩国 KR",
      "datacenter": "首尔 LG Uplus / SK Broadband 核心节点",
      "ping": "35 ms",
      "jitter": "1.8 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "725 Mbps",
      "youtube4k": "107532 Kbps",
      "bestFor": "韩区流媒体解锁、韩服手游低延迟直连"
    }
  ],
  "wuyou": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "14 ms",
      "jitter": "1.1 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "802 Mbps",
      "youtube4k": "116083 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "33 ms",
      "jitter": "1.9 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "785 Mbps",
      "youtube4k": "118386 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "38 ms",
      "jitter": "1.9 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "754 Mbps",
      "youtube4k": "103666 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "19 ms",
      "jitter": "1.4 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "768 Mbps",
      "youtube4k": "106922 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "118 ms",
      "jitter": "2.8 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "690 Mbps",
      "youtube4k": "91031 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "133 ms",
      "jitter": "3.4 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "675 Mbps",
      "youtube4k": "87124 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "lingmao": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "12 ms",
      "jitter": "0.8 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "879 Mbps",
      "youtube4k": "131858 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "33 ms",
      "jitter": "1.2 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "837 Mbps",
      "youtube4k": "121691 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "37 ms",
      "jitter": "1.5 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "832 Mbps",
      "youtube4k": "113655 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "16 ms",
      "jitter": "1.2 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "844 Mbps",
      "youtube4k": "117537 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "115 ms",
      "jitter": "2.1 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "764 Mbps",
      "youtube4k": "101792 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "132 ms",
      "jitter": "3 ms",
      "packetLoss": "0.1% ~ 0.3%",
      "peakSpeed": "749 Mbps",
      "youtube4k": "101452 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "flashleap": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "11 ms",
      "jitter": "0.5 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "960 Mbps",
      "youtube4k": "139705 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "33 ms",
      "jitter": "1.2 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "946 Mbps",
      "youtube4k": "133453 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "35 ms",
      "jitter": "1 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "895 Mbps",
      "youtube4k": "128444 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "15 ms",
      "jitter": "0.9 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "918 Mbps",
      "youtube4k": "129663 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "115 ms",
      "jitter": "2.7 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "840 Mbps",
      "youtube4k": "108686 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "135 ms",
      "jitter": "3.5 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "829 Mbps",
      "youtube4k": "109541 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "firefly": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "19 ms",
      "jitter": "1.5 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "546 Mbps",
      "youtube4k": "80481 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "49 ms",
      "jitter": "2 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "537 Mbps",
      "youtube4k": "79633 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "59 ms",
      "jitter": "2 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "518 Mbps",
      "youtube4k": "71752 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "31 ms",
      "jitter": "1.9 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "519 Mbps",
      "youtube4k": "77591 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "143 ms",
      "jitter": "3 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "483 Mbps",
      "youtube4k": "64324 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "172 ms",
      "jitter": "3.1 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "450 Mbps",
      "youtube4k": "60529 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "kuajiecloud": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "15 ms",
      "jitter": "1.1 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "835 Mbps",
      "youtube4k": "128311 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "30 ms",
      "jitter": "1.9 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "808 Mbps",
      "youtube4k": "122716 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "38 ms",
      "jitter": "2.1 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "782 Mbps",
      "youtube4k": "109811 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "17 ms",
      "jitter": "1.7 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "784 Mbps",
      "youtube4k": "109001 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "120 ms",
      "jitter": "2.4 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "741 Mbps",
      "youtube4k": "102440 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "132 ms",
      "jitter": "2.6 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "704 Mbps",
      "youtube4k": "89452 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "yinxingren": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "10 ms",
      "jitter": "0.7 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "991 Mbps",
      "youtube4k": "157691 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "32 ms",
      "jitter": "1.4 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "980 Mbps",
      "youtube4k": "146884 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "37 ms",
      "jitter": "1.6 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "926 Mbps",
      "youtube4k": "135794 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "17 ms",
      "jitter": "1.1 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "964 Mbps",
      "youtube4k": "140872 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "118 ms",
      "jitter": "2.7 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "911 Mbps",
      "youtube4k": "124192 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "131 ms",
      "jitter": "3.4 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "849 Mbps",
      "youtube4k": "113685 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    },
    {
      "region": "🇰🇷 韩国 KR",
      "datacenter": "首尔 LG Uplus / SK Broadband 核心节点",
      "ping": "33 ms",
      "jitter": "1.3 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "941 Mbps",
      "youtube4k": "130838 Kbps",
      "bestFor": "韩区流媒体解锁、韩服手游低延迟直连"
    }
  ],
  "feiv": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "22 ms",
      "jitter": "1.6 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "625 Mbps",
      "youtube4k": "98952 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "52 ms",
      "jitter": "2 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "595 Mbps",
      "youtube4k": "90079 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "53 ms",
      "jitter": "2.4 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "588 Mbps",
      "youtube4k": "84606 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "29 ms",
      "jitter": "2.2 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "581 Mbps",
      "youtube4k": "84057 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "140 ms",
      "jitter": "2.5 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "540 Mbps",
      "youtube4k": "70843 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "166 ms",
      "jitter": "3.2 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "534 Mbps",
      "youtube4k": "72810 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "laddercloud": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "15 ms",
      "jitter": "1.1 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "814 Mbps",
      "youtube4k": "119910 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "33 ms",
      "jitter": "1.5 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "791 Mbps",
      "youtube4k": "114269 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "36 ms",
      "jitter": "1.7 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "770 Mbps",
      "youtube4k": "113809 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "15 ms",
      "jitter": "1.8 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "774 Mbps",
      "youtube4k": "113941 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "120 ms",
      "jitter": "2.3 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "712 Mbps",
      "youtube4k": "96958 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "131 ms",
      "jitter": "2.8 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "704 Mbps",
      "youtube4k": "94911 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "wavenet": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "12 ms",
      "jitter": "0.7 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "995 Mbps",
      "youtube4k": "158039 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "49 ms",
      "jitter": "1.3 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "983 Mbps",
      "youtube4k": "140655 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "54 ms",
      "jitter": "1.5 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "937 Mbps",
      "youtube4k": "138290 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "30 ms",
      "jitter": "1.2 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "945 Mbps",
      "youtube4k": "136810 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "140 ms",
      "jitter": "3 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "889 Mbps",
      "youtube4k": "122425 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "160 ms",
      "jitter": "3 ms",
      "packetLoss": "0.0%",
      "peakSpeed": "853 Mbps",
      "youtube4k": "115045 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "lingdongcloud": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "22 ms",
      "jitter": "1.7 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "559 Mbps",
      "youtube4k": "84364 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "48 ms",
      "jitter": "2.4 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "551 Mbps",
      "youtube4k": "77425 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "59 ms",
      "jitter": "2.3 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "521 Mbps",
      "youtube4k": "77765 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "32 ms",
      "jitter": "2.3 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "547 Mbps",
      "youtube4k": "78547 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "143 ms",
      "jitter": "2.5 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "500 Mbps",
      "youtube4k": "64519 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "163 ms",
      "jitter": "2.5 ms",
      "packetLoss": "0.4% ~ 0.8%",
      "peakSpeed": "477 Mbps",
      "youtube4k": "59819 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ],
  "quanqiuyun": [
    {
      "region": "🇭🇰 香港 HK",
      "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
      "ping": "12 ms",
      "jitter": "1.2 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "848 Mbps",
      "youtube4k": "123393 Kbps",
      "bestFor": "日常核心主力、超低延迟浏览、涉外办公"
    },
    {
      "region": "🇯🇵 日本 JP",
      "datacenter": "东京 Equinix TY8 原生住宅落地",
      "ping": "47 ms",
      "jitter": "1.8 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "839 Mbps",
      "youtube4k": "123766 Kbps",
      "bestFor": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
    },
    {
      "region": "🇸🇬 新加坡 SG",
      "datacenter": "裕廊西 Global Switch 顶级骨干节点",
      "ping": "59 ms",
      "jitter": "2.1 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "781 Mbps",
      "youtube4k": "109106 Kbps",
      "bestFor": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
    },
    {
      "region": "🇹🇼 台湾 TW",
      "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
      "ping": "30 ms",
      "jitter": "1.7 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "819 Mbps",
      "youtube4k": "118719 Kbps",
      "bestFor": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
    },
    {
      "region": "🇺🇸 美国 US",
      "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
      "ping": "146 ms",
      "jitter": "3.1 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "744 Mbps",
      "youtube4k": "101021 Kbps",
      "bestFor": "美区 Apple ID / PayPal、全量 AI 工具免风控"
    },
    {
      "region": "🇪🇺 德国/英国 EU",
      "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
      "ping": "171 ms",
      "jitter": "3.5 ms",
      "packetLoss": "0.1% ~ 0.2%",
      "peakSpeed": "719 Mbps",
      "youtube4k": "98418 Kbps",
      "bestFor": "欧洲本地化合规服务、学术科研文献极速查阅"
    }
  ]
};
