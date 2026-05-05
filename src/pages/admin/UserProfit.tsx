import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllUsers } from '../../utils/userData'
import type { AdminUser } from '../../utils/userData'
import { ArrowLeft, Search, Power, User } from 'lucide-react'

export default function AdminUserProfit() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [users, setUsers] = useState<AdminUser[]>([])

  useEffect(() => {
    setUsers(getAllUsers())
  }, [])

  const filtered = search ? users.filter(u => u.name.includes(search) || u.id.includes(search)) : users
  const user = users.find(u => u.id === selectedUser)

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">用户盈亏控制</h1>
      </div>
      <div className="pt-14 p-4 max-w-7xl mx-auto space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="搜索用户"
            className="w-full pl-9 pr-4 py-2 bg-card border rounded-lg text-sm outline-none" />
        </div>

        {users.length === 0 ? (
          <div className="bg-card border rounded-xl p-8 text-center text-muted-foreground">
            <User className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">暂无注册用户</p>
            <p className="text-xs mt-1">用户注册后将自动显示在此处</p>
          </div>
        ) : (
          <div className="bg-card border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted"><tr><th className="px-4 py-3 text-left">用户</th><th className="px-4 py-3 text-left">余额</th><th className="px-4 py-3 text-left">实名</th><th className="px-4 py-3 text-left">操作</th></tr></thead>
              <tbody className="divide-y">
                {filtered.map(u => (
                  <tr key={u.id} className="hover:bg-muted/50">
                    <td className="px-4 py-3"><p className="font-medium">{u.name}</p><p className="text-xs text-muted-foreground">{u.id}</p></td>
                    <td className="px-4 py-3">¥{u.balance.toLocaleString()}</td>
                    <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${u.isRealName ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{u.isRealName ? '已认证' : '未认证'}</span></td>
                    <td className="px-4 py-3">
                      <button onClick={() => setSelectedUser(u.id)} className="px-3 py-1 bg-[#003366] text-white rounded text-xs">管理</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Profit Modal */}
      {user && (
        <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-4" onClick={() => setSelectedUser(null)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative w-full md:w-[500px] bg-background rounded-t-2xl md:rounded-2xl p-6 animate-slide-up md:animate-scale-in max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="font-semibold text-lg">{user.name} - 盈亏管理</h3>
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-muted rounded-lg p-3"><p className="text-xs text-muted-foreground">余额</p><p className="font-bold">¥{user.balance.toLocaleString()}</p></div>
                <div className="bg-muted rounded-lg p-3"><p className="text-xs text-muted-foreground">今日盈亏</p><p className="font-bold">¥0</p></div>
                <div className="bg-muted rounded-lg p-3"><p className="text-xs text-muted-foreground">持仓市值</p><p className="font-bold">¥0</p></div>
              </div>

              {/* Positions */}
              <div>
                <h4 className="font-medium text-sm mb-2">持仓列表</h4>
                <div className="text-center py-4 text-muted-foreground text-sm border rounded-lg">
                  <p>该用户暂无持仓</p>
                </div>
              </div>

              {/* Auto Close Win/Lose Control */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h4 className="font-medium text-sm text-amber-800">自动平仓输赢设定</h4>
                <p className="text-xs text-amber-600 mt-1">设置用户定时平仓的盈亏结果</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => alert('已设定为盈利')} className="flex-1 py-2 bg-up/20 text-up rounded-lg text-sm font-medium">设定盈利</button>
                  <button onClick={() => alert('已设定为亏损')} className="flex-1 py-2 bg-down/20 text-down rounded-lg text-sm font-medium">设定亏损</button>
                  <button onClick={() => alert('已设定为随机')} className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium">随机结果</button>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">资产调控</h4>
                <div className="flex gap-2">
                  <input type="number" placeholder="调整金额" className="flex-1 px-3 py-2 bg-muted rounded-lg text-sm outline-none" />
                  <button onClick={() => alert('余额已增加')} className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm">增加</button>
                  <button onClick={() => alert('余额已减少')} className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm">减少</button>
                </div>
              </div>

              <button onClick={() => { alert('已强制用户下线'); setSelectedUser(null) }} className="w-full py-2 border border-red-500 text-red-500 rounded-lg text-sm flex items-center justify-center gap-1">
                <Power className="w-4 h-4" /> 强制下线
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
