import { GuideItem } from "./articles";

export const EXTRA_GUIDES: GuideItem[] = [
  {
    slug: "windows-v2rayn",
    platform: "Windows",
    seoTitle: "Windows v2rayN 客户端安装、订阅导入与路由设置教程 - TiziNet.club",
    metaDescription:
      "Windows 电脑使用开源轻量客户端 v2rayN 导入机场订阅、切换 Xray/sing-box 内核与配置绕过大陆分流规则的详细教程。",
    h1: "Windows 端 v2rayN 安装与订阅导入教程",
    directAnswer:
      "v2rayN 是 Windows 上体积小巧、支持多核心切换的开源代理客户端。从 GitHub 官方下载包含内核的压缩包解压后，通过「订阅分组 → 添加」粘贴订阅链接并启用「绕过大陆」路由即可使用。",
    prerequisites: [
      "Windows 10/11 64 位系统，若提示缺少运行时请按官方说明安装 .NET Desktop Runtime。",
      "一条兼容 V2Ray / Shadowsocks / Trojan / VLESS 的机场订阅链接。"
    ],
    sections: [
      {
        id: "v2rayn-download",
        heading: "第一步：下载并解压带内核版本",
        paragraphs: [
          "前往 v2rayN GitHub Releases 页面，建议选择包含核心组件的压缩包（如 v2rayN-windows-64-With-Core.zip），将其解压到不含中文和空格的英文路径目录（例如 D:\\Tools\\v2rayN）。",
          "切勿直接在压缩包内双击运行，必须完整解压后再启动 v2rayN.exe。"
        ]
      },
      {
        id: "v2rayn-sub",
        heading: "第二步：添加订阅并更新节点列表",
        paragraphs: [
          "打开主界面后，点击顶部菜单「订阅分组」→「订阅分组设置」→「添加」，在别名栏填写机场名称（如微风网络或隐形人），在「可选地址 (Url)」粘贴你的订阅链接并确定。",
          "回到主界面点击顶部「订阅分组」→「更新全部订阅（不通过代理）」，即可看到所有节点。"
        ]
      },
      {
        id: "v2rayn-route",
        heading: "第三步：开启系统代理与绕过大陆分流",
        paragraphs: [
          "选中一个目标节点按回车键设为活动服务器；在底部状态栏将「系统代理」设为「自动配置系统代理」，并将「路由」切换为「绕过大陆(Whitelist)」，确保国内网站直连不耗费机场流量。"
        ]
      }
    ],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2", "tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["beginner", "budget"],
    sources: ["v2rayN GitHub 官方开源项目文档"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "windows-clash-tun",
    platform: "Windows",
    seoTitle: "Windows 开启 Clash Verge Rev TUN 虚拟网卡模式教程 - TiziNet.club",
    metaDescription:
      "详解如何在 Windows 下为 Clash Verge Rev 安装 Service Mode 服务模式并开启 TUN 虚拟网卡，接管终端、Docker 与桌面程序流量。",
    h1: "Windows 下 Clash Verge Rev 开启 TUN 模式教程",
    directAnswer:
      "在 Clash Verge Rev 中开启 TUN 模式需要先在设置中安装「服务模式（Service Mode）」，安装完成后打开「TUN 模式」开关即可让不支持系统代理的软件也按规则分流。",
    prerequisites: [
      "已在 Windows 安装 Clash Verge Rev 且成功导入可用订阅。",
      "当前 Windows 账户具备管理员授权能力（安装服务模式时需要）。"
    ],
    sections: [
      {
        id: "install-service",
        heading: "第一步：安装服务模式（Service Mode）",
        paragraphs: [
          "在 Clash Verge Rev 左侧进入「设置（Settings）」页面，找到「系统设置」下的「服务模式」选项，点击右侧的盾牌图标或安装按钮。",
          "系统会弹出 UAC 权限确认，点击允许后等待提示服务运行成功（图标变为绿色激活状态）。"
        ]
      },
      {
        id: "enable-tun",
        heading: "第二步：启用 TUN 模式并检查堆栈设置",
        paragraphs: [
          "回到主设置区打开「TUN 模式」开关，此时 Windows 网络适配器中会新增一张虚拟网卡（如 Meta / Mihomo）。",
          "一般保持默认系统堆栈（System 或 Mixed）即可；如果关闭了系统代理仅开 TUN 模式，浏览器和命令行依然可以正常走分流规则。"
        ]
      },
      {
        id: "tun-notice",
        heading: "常见冲突提醒",
        paragraphs: [
          "如果同时运行企业 VPN（如 EasyConnect 或 GlobalProtect），请暂时关闭 TUN 模式以免路由表相互覆盖；平时仅用浏览器时可只开系统代理降低后台开销。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["ai", "stable"],
    sources: ["Clash Verge Rev 服务模式与 TUN 配置文档"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "windows-terminal-proxy",
    platform: "Windows",
    seoTitle: "Windows PowerShell、CMD 与 Git/npm 终端代理设置教程 - TiziNet.club",
    metaDescription:
      "解决 Windows 命令行下 git clone、npm、pip 或 curl 无法连接的问题，提供 PowerShell 临时环境变量与 Git 独立代理命令。",
    h1: "Windows 命令行与 Git/npm 终端走代理设置教程",
    directAnswer:
      "Windows 命令行工具默认不读取系统代理。最直接的办法是在客户端开启 TUN 模式；若只想针对当前终端或 Git 单独走代理，可按客户端本地监听端口（常见为 7897 或 10808）设置环境变量。",
    prerequisites: [
      "确认代理客户端已运行，并在软件设置中查看「混合端口 / HTTP 端口」（例如 7897）。"
    ],
    sections: [
      {
        id: "ps-env",
        heading: "一、PowerShell 当前窗口临时代理",
        paragraphs: [
          "在 PowerShell 中执行以下两行命令即可让当前会话中的 curl、pip、npm 等工具通过本地端口 7897 连接（端口请以你客户端实际设置为准）："
        ],
        codeBlock: "$env:HTTP_PROXY=\"http://127.0.0.1:7897\"\n$env:HTTPS_PROXY=\"http://127.0.0.1:7897\""
      },
      {
        id: "git-proxy",
        heading: "二、仅针对 Git（GitHub）配置代理",
        paragraphs: [
          "如果只希望加速 GitHub 拉取而不影响国内 Gitee 等仓库，可以只对 github.com 配置局部代理，或全局设置后按需取消："
        ],
        codeBlock: "git config --global http.https://github.com.proxy http://127.0.0.1:7897\n# 如需取消：\ngit config --global --unset http.https://github.com.proxy"
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["ai", "premium"],
    sources: ["Git 官方配置文档与 Windows 环境变量规范"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "windows-wsl2-proxy",
    platform: "Windows",
    seoTitle: "WSL2（Ubuntu）复用 Windows 宿主代理网络配置教程 - TiziNet.club",
    metaDescription:
      "指导开发者在 Windows 11 WSL2 子系统中通过 mirrored 网络模式或宿主机网关 IP 访问本地代理端口。",
    h1: "WSL2（Ubuntu）复用 Windows 宿主代理配置教程",
    directAnswer:
      "在 Windows 11 新版 WSL2 中开启 networkingMode=mirrored（镜像网络模式）后，WSL2 可以直接使用 127.0.0.1 访问 Windows 代理客户端端口；若为旧版 NAT 模式，则需开启客户端「允许局域网连接」并指向宿主机网关 IP。",
    prerequisites: [
      "已安装 WSL2 及 Ubuntu 等发行版。",
      "Windows 端代理客户端已正常连接。"
    ],
    sections: [
      {
        id: "mirrored-mode",
        heading: "方法一：Windows 11 开启 Mirrored 镜像网络（推荐）",
        paragraphs: [
          "在 Windows 用户目录（C:\\Users\\你的用户名\\.wslconfig）中添加镜像网络设置并执行 wsl --shutdown 重启 WSL 后，WSL 内可直接设置 export https_proxy=http://127.0.0.1:7897。"
        ],
        codeBlock: "[wsl2]\nnetworkingMode=mirrored\nautoProxy=true"
      },
      {
        id: "nat-mode",
        heading: "方法二：传统 NAT 模式获取宿主机 IP",
        paragraphs: [
          "首先在 Windows 客户端开启「允许局域网连接（Allow LAN）」，并在 Windows 防火墙放行客户端；随后在 Ubuntu 内通过 ip route 读取默认网关并导出代理环境变量："
        ],
        codeBlock: "export HOST_IP=$(ip route show | grep -i default | awk '{ print $3 }')\nexport https_proxy=\"http://${HOST_IP}:7897\"\nexport http_proxy=\"http://${HOST_IP}:7897\""
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["ai", "stable"],
    sources: ["Microsoft Learn WSL 网络配置官方说明"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "windows-autostart-uwp",
    platform: "Windows",
    seoTitle: "Windows 客户端开机自启与 UWP 应用回环网络解除教程 - TiziNet.club",
    metaDescription:
      "说明如何配置代理客户端开机静默启动，以及解决 Microsoft Store 或微软系 UWP 应用在开启系统代理后无法联网的回环隔离限制。",
    h1: "Windows 开机自启与 UWP 应用回环限制解除教程",
    directAnswer:
      "Windows 系统出于沙盒安全限制默认禁止 UWP 应用访问本机回环地址（127.0.0.1），导致开启系统代理后部分微软商店应用断网。在 Clash Verge Rev 的设置中点击「UWP 工具」一键解除对应应用回环限制即可解决。",
    prerequisites: [
      "已安装 Clash Verge Rev 等带 UWP 回环豁免工具的客户端。"
    ],
    sections: [
      {
        id: "uwp-loopback",
        heading: "一、解除 UWP 应用回环网络限制",
        paragraphs: [
          "在 Clash Verge Rev 左侧点击「设置」→ 找到「UWP 工具」或「Loopback Exemption」，在弹出的窗口中勾选你需要联网的 UWP 应用（如 Microsoft Store、Windows Mail 等）或点击全选并保存。",
          "或者开启 TUN 模式后，UWP 应用流量会直接经由虚拟网卡转发，通常也能绕过系统代理回环限制。"
        ]
      },
      {
        id: "autostart-tips",
        heading: "二、开机自启与静默最小化",
        paragraphs: [
          "在客户端设置中同时勾选「开机自启（Auto Launch）」与「静默启动（Silent Start）」，这样开机后图标会自动驻留在右下角系统托盘，不弹窗打扰桌面操作。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["beginner"],
    sources: ["Windows AppContainer 网络隔离机制文档"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "macos-stash-surge",
    platform: "macOS",
    seoTitle: "macOS 端 Stash 与 Mihomo 配置文件导入及规则托管教程 - TiziNet.club",
    metaDescription:
      "介绍 macOS 苹果电脑用户除 Clash Verge Rev 外，如何使用原生设计客户端导入标准 Clash YAML 订阅并管理多机场配置。",
    h1: "macOS 端 Stash 与通用 Mihomo 配置导入要点",
    directAnswer:
      "macOS 用户若购买过 Stash（支持 iCloud 同步 iOS 配置）或使用开源 Mihomo 客户端，均可直接导入机场提供的标准 Clash 订阅链接。多机场用户可在策略组内并列挂载主力与备用机场订阅。",
    prerequisites: [
      "已安装 macOS 版 Stash 或 Clash Verge Rev 客户端。",
      "至少拥有一条 Clash 格式订阅链接。"
    ],
    sections: [
      {
        id: "import-yaml",
        heading: "一、导入远程托管配置文件",
        paragraphs: [
          "打开客户端的配置文件管理页，点击从 URL 下载配置并粘贴机场提供的 Clash 订阅地址。建议将自动更新周期设为 12 或 24 小时，及时同步新增与维护后的节点。"
        ]
      },
      {
        id: "multi-sub",
        heading: "二、主备双机场并存操作思路",
        paragraphs: [
          "只需在配置列表里分别导入主力（例如隐形人/灵猫）和备用（例如飞V不限时）两条订阅，日常保持主力处于选中激活状态；当主力临时维护时，双击切换到备用配置即可在 3 秒内恢复网络。"
        ]
      }
    ],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["premium", "stable"],
    sources: ["Mihomo 通用配置规范文档"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "macos-homebrew-git-proxy",
    platform: "macOS",
    seoTitle: "macOS Homebrew、Git 与命令行终端永久快捷代理教程 - TiziNet.club",
    metaDescription:
      "在 macOS Zsh 中编写 proxy / unproxy 快捷别名，一键让 Homebrew、Git、pip、npm 与 curl 走本地代理端口。",
    h1: "macOS Homebrew、Git 与 Zsh 终端快捷代理配置教程",
    directAnswer:
      "macOS 默认终端 Zsh 不会自动继承系统代理。最优雅的做法是在 ~/.zshrc 中定义 proxy 和 unproxy 两个函数，需要拉取 Homebrew 或 GitHub 时执行一次 proxy 即可。",
    prerequisites: [
      "macOS 代理客户端已开启，确认本地混合端口（例如 7897）。"
    ],
    sections: [
      {
        id: "zshrc-alias",
        heading: "一、在 ~/.zshrc 添加一键开关函数",
        paragraphs: [
          "打开终端运行 nano ~/.zshrc，在文件末尾追加以下内容并执行 source ~/.zshrc 使配置生效："
        ],
        codeBlock: "function proxy() {\n  export http_proxy=\"http://127.0.0.1:7897\"\n  export https_proxy=\"http://127.0.0.1:7897\"\n  export all_proxy=\"socks5://127.0.0.1:7897\"\n  echo \"Terminal proxy ON\"\n}\nfunction unproxy() {\n  unset http_proxy https_proxy all_proxy\n  echo \"Terminal proxy OFF\"\n}"
      },
      {
        id: "verify-cli",
        heading: "二、验证 Homebrew 与 Git 连通性",
        paragraphs: [
          "在终端输入 proxy 后，即可直接运行 brew update 或 git clone；若需恢复直连国内镜像，输入 unproxy 即可立即清除环境变量。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["ai", "premium"],
    sources: ["Homebrew 与 Zsh 环境变量配置说明"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "linux-desktop-clash",
    platform: "Linux",
    seoTitle: "Ubuntu/Debian 桌面端 Clash Verge Rev 安装配置教程 - TiziNet.club",
    metaDescription:
      "在 Ubuntu、Debian 或 Fedora 桌面环境下通过 .deb/.rpm/.AppImage 安装 Clash Verge Rev，并设置 GNOME/KDE 系统代理与 TUN 权限。",
    h1: "Linux 桌面端 Clash Verge Rev 安装与配置教程",
    directAnswer:
      "Ubuntu/Debian 用户可直接在 GitHub Releases 下载对应架构的 .deb 安装包使用 dpkg/apt 安装，随后导入 Clash 订阅并开启系统代理；若需开启 TUN 模式，同样在设置页安装 Service Mode 即可。",
    prerequisites: [
      "Ubuntu 22.04+/Debian 12+ 等主流桌面发行版。",
      "一条 Clash 格式订阅链接。"
    ],
    sections: [
      {
        id: "linux-install",
        heading: "第一步：安装 .deb 安装包",
        paragraphs: [
          "从 clash-verge-rev 官方 Releases 下载 amd64.deb 文件后，在下载目录终端执行以下安装命令，apt 会自动补全所需桌面依赖："
        ],
        codeBlock: "sudo apt update && sudo apt install ./Clash.Verge_*.deb"
      },
      {
        id: "linux-gnome",
        heading: "第二步：导入订阅并启用系统代理",
        paragraphs: [
          "启动应用后流程与 Windows/macOS 完全一致：在「订阅」粘贴链接导入激活 → 在「代理」选好节点 → 打开「系统代理」。部分不读取 GNOME gsettings 代理的软件建议改用 TUN 模式或终端 export 环境变量。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["ai", "stable"],
    sources: ["Clash Verge Rev Linux 发行版文档"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "linux-cli-singbox",
    platform: "Linux",
    seoTitle: "Linux 无桌面环境运行 sing-box 与 systemd 守护配置教程 - TiziNet.club",
    metaDescription:
      "在无图形界面的 Linux 终端下安装 sing-box 官方二进制包、放置 config.json 并使用 systemd 实现后台守护自启。",
    h1: "Linux 命令行运行 sing-box 与 systemd 守护教程",
    directAnswer:
      "在没有桌面环境的 Linux 主机上，可通过官方包仓库安装 sing-box，将转换好的 config.json 放入 /etc/sing-box/config.json，再通过 systemctl enable --now sing-box 实现后台常驻与开机自启。",
    prerequisites: [
      "熟悉基础 Linux 命令行与 systemd 管理。",
      "一份适用于 sing-box 的合法 config.json 配置文件。"
    ],
    sections: [
      {
        id: "singbox-check",
        heading: "一、安装并校验配置文件语法",
        paragraphs: [
          "按照 sing-box 官方文档完成安装并写入 /etc/sing-box/config.json 后，务必先执行一次语法检查再启动守护进程："
        ],
        codeBlock: "sudo sing-box check -c /etc/sing-box/config.json"
      },
      {
        id: "singbox-systemd",
        heading: "二、启动服务与查看运行日志",
        paragraphs: [
          "校验通过后使用 systemd 启动服务，并通过 journalctl 观察连接输出："
        ],
        codeBlock: "sudo systemctl enable --now sing-box\nsudo journalctl -u sing-box -f"
      }
    ],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["premium", "ai"],
    sources: ["sing-box 官方 Linux 安装文档（https://sing-box.sagernet.org/）"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "ios-apple-id-safety",
    platform: "iOS",
    seoTitle: "非大陆区 Apple ID 安全使用规范：App Store 切换与防锁机注意事项 - TiziNet.club",
    metaDescription:
      "详细说明 iPhone/iPad 下载 Shadowrocket 等海外区应用时如何仅在 App Store 切换账号，坚决避免在系统设置 iCloud 登录共享账号导致锁机。",
    h1: "iOS 非大陆区 Apple ID 安全使用与防锁机教程",
    directAnswer:
      "使用外区 Apple ID 下载软件时，唯一正确的入口是打开「App Store」右上角头像退出并登录；绝对不能在系统「设置」顶部的 Apple ID / iCloud 页面登录来历不明的账号，否则一旦对方开启查找手机即可远程锁机。",
    prerequisites: [
      "一台运行 iOS 或 iPadOS 的设备。"
    ],
    sections: [
      {
        id: "store-only",
        heading: "一、正确路径：仅在 App Store 内切换",
        paragraphs: [
          "1. 打开蓝色的「App Store」图标（不要进系统「设置」）。",
          "2. 点击右上角个人头像，滑动到底部点击「退出登录」。",
          "3. 输入外区 Apple ID 与密码登录，搜索并下载 Shadowrocket 等正版应用。",
          "4. 下载完成后建议立即退回自己的常用大陆区 Apple ID，不影响已下载软件的正常运行。"
        ]
      },
      {
        id: "never-icloud",
        heading: "二、安全底线：为什么不能登录共享 iCloud？",
        paragraphs: [
          "如果把他人账号登录到系统设置的 iCloud，设备控制权和「查找我的 iPhone」锁定权会绑定至该账号。最稳妥的方式是自行注册个人专属的海外区 Apple ID 并开启双重认证。"
        ]
      }
    ],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["beginner"],
    sources: ["Apple 官方账户安全与 App Store 使用说明"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "ios-shadowrocket-rules",
    platform: "iOS",
    seoTitle: "Shadowrocket（小火箭）规则分流与指定域名走固定节点教程 - TiziNet.club",
    metaDescription:
      "教你在 iOS 小火箭中确认 Config 规则模式，并手动添加一条自定义规则让 ChatGPT/Claude 等特定域名固定走日本或美国节点。",
    h1: "iOS 小火箭（Shadowrocket）规则分流与固定域名教程",
    directAnswer:
      "在小火箭首页将「全局路由」设为「配置（Config）」，然后进入底部「配置 → 编辑配置 → 规则」，即可新增 DOMAIN-SUFFIX 规则，把 openai.com 或 claude.ai 强制固定指向指定的稳定节点或策略组。",
    prerequisites: [
      "已在 iPhone 安装 Shadowrocket 并导入了可用机场节点。"
    ],
    sections: [
      {
        id: "config-mode",
        heading: "第一步：确认全局路由为「配置」",
        paragraphs: [
          "在 Shadowrocket 首页点击「全局路由（Global Routing）」，确认勾选的是「配置（Config）」。如果是「代理（Proxy）」，所有国内 App 流量都会绕远路并消耗套餐流量。"
        ]
      },
      {
        id: "add-custom-rule",
        heading: "第二步：为特定网站固定地区节点",
        paragraphs: [
          "点击底部菜单「配置」，点击当前正在使用的配置右侧的信息图标「i」→「编辑配置」→「规则」→ 右上角「+」。类型选择 DOMAIN-SUFFIX，输入域名（如 openai.com），策略选择具体的美国/日本节点或 AI 策略组即可。"
        ]
      }
    ],
    relatedGlossarySlugs: ["traffic-multiplier"],
    relatedTopicSlugs: ["ai", "streaming"],
    sources: ["Shadowrocket 规则配置格式参考"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "ios-shadowrocket-sub-update",
    platform: "iOS",
    seoTitle: "Shadowrocket 开启自动更新订阅与快速测速筛选教程 - TiziNet.club",
    metaDescription:
      "在 iOS 小火箭设置中开启打开 App 自动更新订阅与后台更新，并使用连通性测试筛选当前延迟最低的可用节点。",
    h1: "Shadowrocket 自动更新订阅与延迟测速教程",
    directAnswer:
      "进入 Shadowrocket 底部「设置 → 订阅」，开启「打开时更新」与「自动后台更新」，以后每次打开软件都会同步机场最新节点；回到首页点击「连通性测试」即可直观对比各地区响应时间。",
    prerequisites: [
      "已在 Shadowrocket 中通过 Subscribe 类型添加了机场订阅。"
    ],
    sections: [
      {
        id: "sub-auto",
        heading: "一、开启订阅自动更新",
        paragraphs: [
          "依次打开 Shadowrocket 底部「设置」→「订阅」，将「打开时更新（Update on Open）」开关打开；如果需要自动按最近测速结果排序，也可以按习惯调整节点排序选项。"
        ]
      },
      {
        id: "ping-test",
        heading: "二、正确理解连通性测试结果",
        paragraphs: [
          "回到首页点击节点列表上方的「连通性测试」，建议在设置中将测速方式设为「CONNECT」或 URL 测试而非纯 ICMP，这更能反映实际网页握手响应时间。数值显示绿色且不超时的节点即可优先选用。"
        ]
      }
    ],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["beginner", "stable"],
    sources: ["Shadowrocket 客户端设置说明"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "ios-ipad-multitask",
    platform: "iOS",
    seoTitle: "iPadOS 分屏办公使用 Shadowrocket 与并发设备数说明 - TiziNet.club",
    metaDescription:
      "指导 iPad 用户同步 iPhone 订阅配置、配合外接键盘与 Safari 分屏查阅资料，并说明多台苹果设备同时在线的并发计数规则。",
    h1: "iPadOS 分屏办公客户端配置与并发管理教程",
    directAnswer:
      "已购买过 Shadowrocket 的 Apple ID 可在 iPad 上免费下载使用，无需二次付费；配置方式与 iPhone 相同，但需留意手机+iPad+电脑同时在线是否超过机场套餐（如 3–6 台）的设备并发上限。",
    prerequisites: [
      "已购入 Shadowrocket 的同一 Apple ID 登录 iPad App Store。"
    ],
    sections: [
      {
        id: "ipad-sync",
        heading: "一、从 iPhone 快速同步或导出配置",
        paragraphs: [
          "除了在 iPad 上直接粘贴机场订阅链接外，你也可以在 iPhone 的小火箭首页点击订阅右侧信息图标，利用隔空投送（AirDrop）将订阅链接或配置文件直接发送到 iPad。"
        ]
      },
      {
        id: "device-count",
        heading: "二、注意同一家庭下的设备并发计数",
        paragraphs: [
          "部分机场按「同时在线不同外网 IP 数」或「活跃客户端并发数」计费。iPhone 走 5G 流量、iPad 连家里 Wi-Fi 同时访问代理时，可能会被记为 2 个并发接入，购买前请确认套餐支持 4–6 台设备以上。"
        ]
      }
    ],
    relatedGlossarySlugs: ["traffic-multiplier"],
    relatedTopicSlugs: ["premium", "beginner"],
    sources: ["Apple App Store 跨设备下载政策"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "android-clash-meta",
    platform: "Android",
    seoTitle: "Android Clash Meta (Mihomo) 订阅导入与基本使用教程 - TiziNet.club",
    metaDescription:
      "针对习惯 Clash 策略组规则的安卓用户，提供 Clash Meta for Android 下载渠道、配置导入与分流模式开启步骤。",
    h1: "Android 端 Clash Meta 客户端配置教程",
    directAnswer:
      "Android 端除了 sing-box 与 v2rayNG，也可从 GitHub MetaCubeX 仓库下载 Clash Meta for Android。点击「配置 → 新配置 → 从 URL 导入」粘贴机场 Clash 订阅并启动即可使用全部桌面同款策略组。",
    prerequisites: [
      "Android 8.0+ 手机，已获得机场提供的 Clash / Mihomo 订阅链接。"
    ],
    sections: [
      {
        id: "cmfa-import",
        heading: "第一步：从 URL 导入订阅配置",
        paragraphs: [
          "安装开源版 Clash Meta for Android 后，点击首页「配置」→ 右上角「+」→「从 URL 导入」，填入名称和订阅地址，建议将自动更新间隔设为 720 分钟（12 小时），点击右上角保存图标后选中该配置。"
        ]
      },
      {
        id: "cmfa-start",
        heading: "第二步：启动服务并切换节点",
        paragraphs: [
          "回到首页点击顶部「已停止 / 点击启动」按钮并授予 VPN 权限；随后进入「代理」页确认顶部模式为「规则模式」，在策略组中测试延迟并选择合适节点即可。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["beginner", "streaming"],
    sources: ["MetaCubeX ClashMetaForAndroid 开源项目文档"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "android-per-app-proxy",
    platform: "Android",
    seoTitle: "Android 分应用代理设置教程：国内软件直连与指定 App 代理 - TiziNet.club",
    metaDescription:
      "教你在安卓端利用客户端的「分应用代理（Per-App Proxy）」功能排除微信、支付宝和银行 App，彻底避免国内软件卡顿。",
    h1: "Android 分应用代理设置：精准控制哪些 App 走节点",
    directAnswer:
      "安卓系统原生 VPN API 支持按应用包名过滤流量。在 Clash Meta、sing-box 或 v2rayNG 设置中找到「访问控制 / 分应用代理」，切换为白名单或黑名单模式，将银行、支付与微信设为绕过直连即可。",
    prerequisites: [
      "Android 端已安装 v2rayNG、sing-box 或 Clash Meta for Android。"
    ],
    sections: [
      {
        id: "whitelist-vs-blacklist",
        heading: "一、白名单模式 vs 黑名单模式怎么选？",
        paragraphs: [
          "• 黑名单模式（绕过列表）：默认全部 App 走规则分流，仅把国内银行、微信、支付宝、高德地图等明确勾选绕过，适合绝大多数人。",
          "• 白名单模式（仅代理已选）：只有被勾选的 Chrome、YouTube、ChatGPT 等少数海外 App 才会经过客户端，其余全部直连，最省电且国内业务零干扰。"
        ]
      },
      {
        id: "setup-steps",
        heading: "二、在客户端中开启步骤",
        paragraphs: [
          "以 Clash Meta 为例：进入「设置 → 网络 → 访问控制模式」，选择「仅允许已选择的应用」或「仅不允许已选择的应用」，随后点击「访问控制应用列表」勾选相应 App 并重启代理开关生效。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["beginner", "budget"],
    sources: ["Android VpnService Builder API 公开技术说明"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "android-keep-alive",
    platform: "Android",
    seoTitle: "国产安卓系统（MIUI/ColorOS/OriginOS/鸿蒙）代理后台保活教程 - TiziNet.club",
    metaDescription:
      "解决安卓手机锁屏几分钟后机场代理自动断开的问题，涵盖后台锁定、电池无限制优化与常驻通知设置。",
    h1: "安卓手机锁屏断线怎么办：后台防杀保活配置教程",
    directAnswer:
      "国产手机系统出于省电机制会在锁屏后冻结后台 VPN 进程。只需完成「多任务卡片加锁 + 系统电池策略设为无限制 + 允许后台高耗电」三步，即可大幅减少锁屏断连。",
    prerequisites: [
      "运行 MIUI/HyperOS、ColorOS、OriginOS 或 HarmonyOS 的安卓手机。"
    ],
    sections: [
      {
        id: "battery-unrestricted",
        heading: "第一步：关闭省电优化与睡眠待机",
        paragraphs: [
          "长按桌面上的代理软件图标进入「应用信息」→「省电策略 / 耗电管理」，将其改为「无限制」或同时开启「允许后台活动」与「允许完全后台行为」。"
        ]
      },
      {
        id: "lock-recent",
        heading: "第二步：在多任务界面锁定应用卡片",
        paragraphs: [
          "上滑进入多任务后台切换界面，长按或下拉代理客户端卡片点击「锁定（小锁图标）」，防止一键清理内存时顺手把代理进程杀掉。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["stable", "beginner"],
    sources: ["Android 电池优化白名单通用设置指南"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "android-tv-box",
    platform: "Android",
    seoTitle: "Android TV / 电视盒子配置代理观看海外流媒体指南 - TiziNet.club",
    metaDescription:
      "介绍如何在支持 APK 安装的 Android TV / 电视盒子上部署适配遥控器的代理客户端，观看 YouTube 4K 或 Netflix。",
    h1: "Android TV 电视盒子配置代理与流媒体指南",
    directAnswer:
      "电视盒子因缺少手机触控操作，建议优先采用「同局域网电脑/软路由共享网关」，或直接给盒子安装专为 TV 遥控器优化的 sing-box / v2rayNG TV 版并开启仅代理海外流媒体 App 的白名单。",
    prerequisites: [
      "一台具备正常网络和外部 APK 安装权限的 Android TV / Google TV 设备。"
    ],
    sections: [
      {
        id: "tv-approach",
        heading: "一、两种接入方式对比",
        paragraphs: [
          "1. 盒子本机装客户端：适合不想改家里主路由的人，安装后使用遥控器或手机远程输入软件把订阅 URL 粘贴进去，并仅勾选 YouTube / Netflix 走代理。",
          "2. 局域网旁路网关：电视只把网关和 DNS 指向同局域网的一台主机或软路由，电视无需安装任何代理软件，4K 解码和后台内存占用更低。"
        ]
      },
      {
        id: "tv-traffic",
        heading: "二、电视端 4K 流量估算",
        paragraphs: [
          "电视大屏默认经常自动选择 4K 码率（每小时约 5–7GB），选购机场时建议优先关注 300GB–500GB 档位（如微风网络进阶版 500GB、飞猫云 350GB 或梯子云海量专线版）。"
        ]
      }
    ],
    relatedGlossarySlugs: ["traffic-multiplier"],
    relatedTopicSlugs: ["streaming", "premium"],
    sources: ["Android TV 网络扩展通用实践说明"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "router-openwrt-passwall",
    platform: "路由器",
    seoTitle: "OpenWrt 软路由基础分流思路与家庭设备统一接入注意事项 - TiziNet.club",
    metaDescription:
      "梳理 OpenWrt 旁路由 / 主路由配置机场订阅时的核心概念：国内 IP 列表更新、DNS 防污染及设备并发计数影响。",
    h1: "OpenWrt 软路由接入机场订阅的基础思路与注意事项",
    directAnswer:
      "在 OpenWrt 路由器上运行代理插件最大的好处是全家设备免装软件即可上网，但必须确保正确加载国内白名单（China IP/域名直连）、配置无污染 DNS，并确认不会因路由器多终端并发触发机场风控。",
    prerequisites: [
      "一台性能足够的 OpenWrt 路由器（建议 ARM64/x86 架构，支持硬件加密加速或较大内存）。"
    ],
    sections: [
      {
        id: "main-vs-side",
        heading: "一、主路由 vs 旁路由（网关模式）",
        paragraphs: [
          "新手家庭网络建议从「旁路由」开始实验：主路由器照常负责拨号和 Wi-Fi，只有把网关手动指向旁路由 IP 的手机或电视才会经过代理，即便配置出错也不会导致全家人断网。"
        ]
      },
      {
        id: "router-caveats",
        heading: "二、路由端常见坑点",
        paragraphs: [
          "1. 内存不足：千万不要在只有 64MB/128MB 闪存和内存的廉价硬路由上加载全量 GeoSite 规则，极易 OOM 死机。",
          "2. 规则滞后：记得定期更新路由插件内的 GeoIP/GeoSite 规则库。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy", "shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["stable", "streaming"],
    sources: ["OpenWrt 网络架构与旁路由配置通则"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "lan-sharing-proxy",
    platform: "通用配置",
    seoTitle: "局域网共享代理教程：Switch / PS5 复用电脑机场节点 - TiziNet.club",
    metaDescription:
      "不买软路由也能用！开启电脑客户端的「允许局域网连接」后，在游戏机或手机 Wi-Fi 高级设置填入电脑局域网 IP 和端口即可共享代理。",
    h1: "局域网共享代理教程：让游戏机与手机复用电脑节点",
    directAnswer:
      "在电脑端 Clash Verge Rev 打开「允许局域网连接（Allow LAN）」，查看电脑内网 IP（如 192.168.1.105）和端口（如 7897），然后在同一 Wi-Fi 下的 Switch、PS5 或手机网络设置中手动填入 HTTP 代理地址即可。",
    prerequisites: [
      "电脑与目标设备连接在同一个路由器局域网内。",
      "Windows 防火墙允许代理客户端接收局域网入站连接。"
    ],
    sections: [
      {
        id: "pc-allow-lan",
        heading: "第一步：电脑开启允许局域网并查 IP",
        paragraphs: [
          "在 Clash Verge Rev 设置中打开「允许局域网（Allow LAN）」开关，同时鼠标悬停或进入端口设置记住当前混合端口（如 7897）。然后在电脑终端运行 ipconfig（Mac 运行 ifconfig）记下当前局域网 IPv4 地址。"
        ]
      },
      {
        id: "console-setup",
        heading: "第二步：在 Switch / PS5 填入代理服务器",
        paragraphs: [
          "打开游戏机网络设置 → 修改当前 Wi-Fi 配置 → 代理服务器设为「使用」，服务器地址填入电脑的 192.168.x.x，端口填入 7897，保存后进行连接测试即可。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["streaming", "beginner"],
    sources: ["局域网 HTTP 代理共享标准配置说明"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "steam-epic-download-routing",
    platform: "通用配置",
    seoTitle: "Steam / Epic 游戏商店社区代理与下载直连分流设置教程 - TiziNet.club",
    metaDescription:
      "避免下载几十 GB 游戏包把机场月流量跑光！教你把 Steam 商店社区走代理、游戏安装包 CDN（steamcontent.com）强制直连。",
    h1: "Steam / Epic 商店代理与游戏下载直连分流教程",
    directAnswer:
      "默认规则下 Steam 商店页面往往走代理而下载 CDN 走直连；如果你开了全局模式或 TUN 模式，请务必检查规则中是否包含 DOMAIN-SUFFIX,steamcontent.com,DIRECT，避免百 GB 游戏安装包白白耗尽机场流量。",
    prerequisites: [
      "桌面端运行 Clash Verge Rev / Mihomo 或支持自定义分流规则的客户端。"
    ],
    sections: [
      {
        id: "check-rules",
        heading: "一、为什么下载游戏突然消耗巨量机场流量？",
        paragraphs: [
          "因为部分用户为了打不开 Steam 社区而开启了「全局（Global）」模式，或者导入的简陋订阅缺少游戏下载 CDN 直连规则，导致动辄 80GB 的游戏全走海外节点。"
        ]
      },
      {
        id: "add-direct-rule",
        heading: "二、确认直连规则覆盖下载服务器",
        paragraphs: [
          "请确保客户端处于「规则（Rule）」模式，并在日志/连接页面观察下载游戏时命中的规则是否为 DIRECT；若不是，可在配置 rules 顶部追加以下直连规则："
        ],
        codeBlock: "- DOMAIN-SUFFIX,steamcontent.com,DIRECT\n- DOMAIN-SUFFIX,dl.steam.clngaa.com,DIRECT\n- DOMAIN-SUFFIX,epicgames-download1.akamaized.net,DIRECT"
      }
    ],
    relatedGlossarySlugs: ["traffic-multiplier"],
    relatedTopicSlugs: ["budget", "stable"],
    sources: ["Mihomo 游戏下载 CDN 分流规则实践"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "dns-fakeip-vs-redir",
    platform: "通用配置",
    seoTitle: "Clash/Mihomo 中 Fake-IP 与 Redir-Host DNS 模式选择教程 - TiziNet.club",
    metaDescription:
      "对比 Clash 核心中 enhanced-mode 的 fake-ip 与 redir-host 两种 DNS 解析机制，说明何时适合用 Fake-IP、何时切换回 Redir-Host。",
    h1: "Fake-IP 与 Redir-Host 模式选择与切换教程",
    directAnswer:
      "Fake-IP 返回 198.18.0.1 保留段假 IP 给本地应用并交由代理内核远程解析，响应速度最快且防 DNS 泄露；Redir-Host 则先返回真实 IP，适合内网设备互访或部分反感假 IP 段的特殊软件。",
    prerequisites: [
      "了解客户端基本配置文件概念（YAML）。"
    ],
    sections: [
      {
        id: "fakeip-pros",
        heading: "一、为什么默认推荐 Fake-IP？",
        paragraphs: [
          "在开启 TUN 模式时，Fake-IP 几乎消除了本地 DNS 等待时间，同时因为域名直接随请求打包发给代理节点在远端解析，天然避开了本地 DNS 污染。"
        ]
      },
      {
        id: "when-redir",
        heading: "二、什么时候需要改回 Redir-Host 或添加 Fake-IP-Filter？",
        paragraphs: [
          "如果你在终端 ping 一个域名总是看到返回 198.18.x.x，或者某些游戏/局域网 NAS/企业内部系统因为拿到假 IP 而无法直连，把对应域名加入 fake-ip-filter 列表，或将 dns.enhanced-mode 切回 redir-host 即可解决。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["ai", "stable"],
    sources: ["Mihomo Wiki DNS 与 Fake-IP 官方文档"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "sub-failed-troubleshooting",
    platform: "排障教程",
    seoTitle: "机场订阅链接更新失败（超时/SSL报错/节点为空）排查教程 - TiziNet.club",
    metaDescription:
      "整理订阅更新失败的 5 大常见原因与解决顺序：关闭旧代理直连拉取、检查订阅格式转换、核对系统时间与备用域名。",
    h1: "机场订阅链接更新失败的 5 步快速排查教程",
    directAnswer:
      "遇到订阅导入失败或报错时，80% 的情况可通过以下三步解决：① 先关闭客户端的代理开关再点击更新订阅；② 确认复制的订阅格式与客户端匹配（如 Clash 客户端别填成 v2ray 通用链接）；③ 登录官网检查是否更换了新订阅域名。",
    prerequisites: [
      "持有待导入的机场订阅链接，并能打开服务商用户面板。"
    ],
    sections: [
      {
        id: "close-proxy-first",
        heading: "1. 更新订阅时先关闭系统代理或开启直连拉取",
        paragraphs: [
          "如果旧节点已经全部失效，而你又开着全局代理去更新订阅，请求就会卡在失效节点上超时。先关闭代理直连更新，或在客户端选择「不使用代理更新订阅」。"
        ]
      },
      {
        id: "check-format-and-time",
        heading: "2. 核对订阅格式与电脑系统时间",
        paragraphs: [
          "很多机场面板提供多种格式按钮（Clash、Shadowrocket、sing-box、通用），选错格式会导致「解析配置失败」或节点列表为空。此外，电脑系统时间偏差超过 2 分钟也会触发 SSL/TLS 握手报错或 V2Ray 验证失败。"
        ]
      }
    ],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["beginner"],
    sources: ["主流客户端订阅错误常见排查手册"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "node-timeout-diagnosis",
    platform: "排障教程",
    seoTitle: "节点全部超时或无法打开网页的 6 步排查教程 - TiziNet.club",
    metaDescription:
      "导入订阅后发现所有节点测速 timeout、或者显示已连接却依然打不开网站？按照系统时间、套餐余量、端口冲突与浏览器的顺序逐项排查。",
    h1: "节点全部超时或已连接打不开网页的 6 步排查教程",
    directAnswer:
      "遇到全部节点超时或连上却打不开网页，请按顺序核查：1）同步系统时间精确到秒；2）登录官网检查套餐流量是否用尽或已过期；3）关闭浏览器自带其它代理扩展（如旧版 SwitchyOmega 冲突）；4）尝试切换同机场下其它协议（如从 VLESS 切到 Trojan）。",
    prerequisites: [
      "本地物理网络（Wi-Fi 或有线宽带）可正常打开国内网站。"
    ],
    sections: [
      {
        id: "step-1-3",
        heading: "前三步：核对时间、余量与扩展冲突",
        paragraphs: [
          "• 系统时间：VMess / Trojan / TLS 协议对系统时钟高度敏感，Windows 请在「时间和语言」点击「立即同步」。",
          "• 流量余额：套餐到期或流量耗尽时订阅虽能更新，但所有节点握手均会被服务器拒接。",
          "• 扩展冲突：如果 Chrome 安装过其它 VPN 扩展或抓包工具（Fiddler/Charles），它们会抢占系统代理设置。"
        ]
      },
      {
        id: "step-4-6",
        heading: "后三步：换协议、换节点与禁用 QUIC 测试",
        paragraphs: [
          "如果只有部分地区节点超时，先切换到香港、日本或新加坡等其他节点；若遇到运营商对 UDP/QUIC 限速（如部分校园网使用 Hysteria2 超时），请切换到 TCP 承载的 Trojan、VLESS 或 Shadowsocks 节点。"
        ]
      }
    ],
    relatedGlossarySlugs: ["shadowsocks-trojan-hysteria2"],
    relatedTopicSlugs: ["beginner", "stable"],
    sources: ["跨境代理常见连通性故障诊断流程"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "browser-switchyomega",
    platform: "通用配置",
    seoTitle: "Chrome / Edge 配合代理扩展做浏览器精细化域名分流教程 - TiziNet.club",
    metaDescription:
      "不想开全局系统代理影响其它桌面软件？教你在 Chrome/Edge 安装兼容 Manifest V3 的代理切换扩展，仅让指定浏览器标签页走节点。",
    h1: "浏览器精细化分流：仅让 Chrome/Edge 走本地代理端口",
    directAnswer:
      "如果你只想让单个浏览器（或某个浏览器配置 Profile）走代理，而让微信电脑版、下载器等桌面软件完全直连，只需在客户端关闭「系统代理」，并在浏览器代理扩展中新建指向 127.0.0.1:7897 的情景模式即可。",
    prerequisites: [
      "桌面代理客户端处于运行状态且已知本地混合/HTTP 端口。"
    ],
    sections: [
      {
        id: "ext-setup",
        heading: "一、配置本地代理情景模式",
        paragraphs: [
          "在浏览器扩展商店安装支持代理规则切换的扩展（注意选择支持 Chrome Manifest V3 的维护版，如 ZeroOmega），新建一个名为 Proxy 的情景模式：协议选 HTTP 或 SOCKS5，服务器填 127.0.0.1，端口填客户端监听端口（如 7897）。"
        ]
      },
      {
        id: "auto-switch",
        heading: "二、配合 Auto Switch 自动切换规则",
        paragraphs: [
          "平时保持浏览器的「自动切换」模式，把需要代理的域名加入列表指向 Proxy，其余页面直接走「直接连接（Direct）」，这样即便关闭桌面端「系统代理」总开关，也不影响该浏览器正常查阅海外网页。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["ai", "beginner"],
    sources: ["Chromium Proxy API 与 ZeroOmega 配置说明"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  },
  {
    slug: "ai-client-routing-setup",
    platform: "通用配置",
    seoTitle: "为 ChatGPT、Claude 与 Cursor 单独配置固定国家策略组教程 - TiziNet.club",
    metaDescription:
      "避免 AI 账号因节点自动测速跳区触发封号！手把手教你在 Clash Verge Rev / Shadowrocket 中把 AI 策略组锁定为单一稳定国家节点。",
    h1: "为 ChatGPT、Claude 与 Cursor 配置固定国家策略组教程",
    directAnswer:
      "在 Clash Verge Rev 左侧「代理」页面找到名为「AI」「OpenAI」或「ChatGPT」的策略组，千万不要选择「自动选择（url-test）」，而是手动点击并固定勾选一个支持的美国、日本或新加坡节点。",
    prerequisites: [
      "已导入包含 AI 分流策略组的机场订阅配置。"
    ],
    sections: [
      {
        id: "why-pin-ai",
        heading: "一、为什么要锁定单一节点而不是自动选择？",
        paragraphs: [
          "「自动选择」每隔几分钟就会测速并可能把流量从日本切换到新加坡或美国。如果在同一个登录会话内出口国家频繁跳变，Anthropic（Claude）与 OpenAI 的风控系统极易判定账号存在异常共享或代理滥用。"
        ]
      },
      {
        id: "cursor-tun",
        heading: "二、Cursor / Windsurf 等桌面 AI IDE 特别提示",
        paragraphs: [
          "部分桌面编程 IDE 的插件或底层终端请求不完全遵循系统代理。如果发现网页能开 ChatGPT 但 Cursor 内模型连接失败，请在 Clash Verge Rev 中同时开启「TUN 模式」并将 AI 组固定为美国或日本节点。"
        ]
      }
    ],
    relatedGlossarySlugs: ["tun-mode-and-system-proxy"],
    relatedTopicSlugs: ["ai", "premium"],
    sources: ["AI 服务地区策略与 Mihomo 策略组使用规范"],
    publishedAt: "2027-12-02",
    updatedAt: "2027-12-02"
  }
];
