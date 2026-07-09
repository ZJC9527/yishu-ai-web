import Link from "next/link";

const groups = [
  {
    title: "占问工具",
    items: [
      ["六爻占问", "/tools/liuyao", "已开放"],
      ["梅花易数", "/tools/meihua", "V1"],
      ["塔罗占问", "/tools/tarot", "V1"],
    ],
  },
  {
    title: "命理工具",
    items: [
      ["八字命书", "/tools/bazi", "V1"],
      ["紫微斗数", "/tools/ziwei", "V1"],
      ["奇门遁甲", "/tools/qimen", "V1"],
    ],
  },
  {
    title: "内容",
    items: [
      ["报告样例", "/#reports", ""],
      ["方法论", "/#method", ""],
      ["免责声明", "/#disclaimer", ""],
    ],
  },
];

export function AppHeader() {
  return (
    <aside className="app-sidebar">
      <Link href="/" className="sidebar-brand">
        <span className="brand-seal">易</span>
        <span>
          <strong>易数解惑</strong>
          <small>AI Metaphysics Studio</small>
        </span>
      </Link>

      <nav className="sidebar-nav">
        <Link href="/" className="sidebar-home">首页</Link>
        {groups.map((group) => (
          <div className="sidebar-group" key={group.title}>
            <p>{group.title}</p>
            {group.items.map(([label, href, tag]) => (
              <Link href={href} key={href} className="sidebar-link">
                <span>{label}</span>
                {tag ? <em>{tag}</em> : null}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-note">
        <strong>V1 内测版</strong>
        <p>先跑通 Web 平台体验，再迁移微信小程序。</p>
      </div>
    </aside>
  );
}
