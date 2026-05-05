import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { stockList, indexData, cryptoAndGold } from '@/data/stockData'
import { Search, TrendingUp, TrendingDown, SlidersHorizontal, Star } from 'lucide-react'

export default function Market() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [market, setMarket] = useState('全部')
  const [sort, setSort] = useState<{ key: string; desc: boolean }>({ key: 'changePercent', desc: true })
  const [favorites, setFavorites] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('favorites') || '[]')
  })

  const markets = ['全部', '港股', '沪深', '美股', '数字货币', '贵金属']

  const allStocks = [...stockList, ...cryptoAndGold]

  const filtered = useMemo(() => {
    let data = [...allStocks]
    if (market === '数字货币') data = cryptoAndGold.filter(s => s.type === 'crypto')
    else if (market === '贵金属') data = cryptoAndGold.filter(s => s.type === 'gold')
    else if (market !== '全部') data = data.filter(s => s.market === market)
    if (search) {
      data = data.filter(s =>
        s.code.includes(search) || s.name.includes(search)
      )
    }
    data.sort((a, b) => {
      if (sort.key === 'changePercent') return sort.desc ? b.changePercent - a.changePercent : a.changePercent - b.changePercent
      if (sort.key === 'price') return sort.desc ? b.price - a.price : a.price - b.price
      return 0
    })
    return data
  }, [market, search, sort])

  const toggleFav = (code: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const newFavs = favorites.includes(code)
      ? favorites.filter(f => f !== code)
      : [...favorites, code]
    setFavorites(newFavs)
    localStorage.setItem('favorites', JSON.stringify(newFavs))
  }

  return (
    <div className="pb-16 md:pb-4 max-w-7xl mx-auto px-4 py-4 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="搜索股票代码或名称"
          className="w-full pl-9 pr-4 py-2.5 bg-muted rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#003366]/30" />
      </div>

      {/* Index Banner */}
      <div className="flex gap-3 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-1">
        {indexData.map(idx => (
          <div key={idx.nameEn} className="snap-start shrink-0 bg-card border rounded-lg px-4 py-2 min-w-[140px] cursor-pointer"
            onClick={() => navigate(`/stock/${idx.nameEn}`)}>
            <p className="text-xs text-muted-foreground">{idx.name}</p>
            <p className="text-base font-bold">{idx.value.toLocaleString()}</p>
            <span className={`text-xs ${idx.changePercent >= 0 ? 'text-up' : 'text-down'}`}>
              {idx.changePercent >= 0 ? '+' : ''}{idx.changePercent}%
            </span>
          </div>
        ))}
      </div>

      {/* Crypto & Gold Quick Access */}
      <div className="grid grid-cols-4 gap-2">
        {cryptoAndGold.map(c => (
          <button key={c.code} onClick={() => navigate(`/stock/${c.code}`)}
            className={`p-3 rounded-xl text-left transition-all hover:shadow-md ${
              c.type === 'crypto' ? 'bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200' : 'bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200'
            }`}>
            <div className="flex items-center justify-between">
              <span className="text-lg">{c.type === 'crypto' ? '₿' : '🥇'}</span>
              <span className={`text-xs ${c.changePercent >= 0 ? 'text-up' : 'text-down'}`}>
                {c.changePercent >= 0 ? '+' : ''}{c.changePercent}%
              </span>
            </div>
            <p className="text-xs font-medium mt-1">{c.name}</p>
            <p className="text-sm font-bold">${c.price.toLocaleString()}</p>
          </button>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {markets.map(m => (
          <button key={m} onClick={() => setMarket(m)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              market === m ? 'bg-[#003366] text-white' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}>
            {m}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex gap-3 items-center text-sm">
        <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
        {[{ key: 'changePercent', label: '涨跌幅' }, { key: 'price', label: '价格' }].map(s => (
          <button key={s.key} onClick={() => setSort(prev => ({ key: s.key, desc: prev.key === s.key ? !prev.desc : true }))}
            className={`flex items-center gap-0.5 ${sort.key === s.key ? 'text-[#003366] font-medium' : 'text-muted-foreground'}`}>
            {s.label}{sort.key === s.key && (sort.desc ? '▼' : '▲')}
          </button>
        ))}
      </div>

      {/* Stock List */}
      <div className="space-y-2">
        {filtered.map(stock => (
          <div key={stock.code}
            className="bg-card border rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-all cursor-pointer"
            onClick={() => navigate(`/stock/${stock.code}`)}>
            <div className="flex items-center gap-3">
              <button onClick={e => toggleFav(stock.code, e)}
                className="p-1 hover:bg-muted rounded-full transition-colors">
                <Star className={`w-4 h-4 ${favorites.includes(stock.code) ? 'fill-[#F5A623] text-[#F5A623]' : 'text-muted-foreground'}`} />
              </button>
              <div>
                <p className="font-semibold">{stock.name}</p>
                <p className="text-xs text-muted-foreground">{stock.code} · {stock.market}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-base font-bold">${stock.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
              <div className={`flex items-center gap-1 justify-end text-xs ${stock.changePercent >= 0 ? 'text-up' : 'text-down'}`}>
                {stock.changePercent >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                <span>{stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground">未找到匹配的股票</div>}
      </div>

      {/* My Favorites */}
      {favorites.length > 0 && (
        <div className="fixed bottom-16 md:bottom-4 right-4 z-30">
          <button onClick={() => navigate('/favorites')}
            className="w-12 h-12 bg-[#003366] rounded-full flex items-center justify-center shadow-lg hover:bg-[#002855] transition-colors">
            <Star className="w-5 h-5 text-white fill-white" />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">{favorites.length}</span>
            )}
          </button>
        </div>
      )}
    </div>
  )
}
