export default function App() {
  return (
    <div>
      <HeroPanel totalPages={0} />
    </div>
  );
}

type HeroPanelProps = {
  total?: number;
  totalPages?: number;
};

function HeroPanel({ total = 0, totalPages }: HeroPanelProps) {
  const onPageChange = (page: number) => {
    console.log('page change to', page);
  };

  return (
    <div>
      <div className="card">
        <div style={{ marginBottom: 8, fontSize: 14, color: '#888' }}>
          已上传小说
        </div>
        <div className="count">{total}</div>
      </div>
      <button>上传小说</button>
      {totalPages && totalPages > 1 && onPageChange && (
        <div className="card" style={{ marginTop: 16 }}>
          分页内容：{totalPages} 页
        </div>
      )}
      <div className="buggy-text">
        如果你看到按钮后面有一个多余的 "0"，说明 bug 复现了。
      </div>
    </div>
  );
}
