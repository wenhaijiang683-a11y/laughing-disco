import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Shield, Clock } from 'lucide-react'

const logs = [
  { id: 1, admin: 'whxj', action: '审核通过实名认证', target: 'U10002', time: '2026-05-15 14:30', module: '实名审核' },
  { id: 2, admin: 'whxj', action: '修改腾讯控股行情价格 380→388.20', target: '00700', time: '2026-05-15 14:25', module: '行情控盘' },
  { id: 3, admin: 'whxj', action: '强制平仓用户U10001腾讯控股持仓', target: 'U10001', time: '2026-05-15 14:20', module: '盈亏控制' },
  { id: 4, admin: 'whxj', action: '审核通过充值订单 R20260506001', target: 'U10001', time: '2026-05-15 14:15', module: '充值审核' },
  { id: 5, admin: 'whxj', action: '强制下线用户U10002', target: 'U10002', time: '2026-05-15 14:10', module: '用户管理' },
  { id: 6, admin: 'whxj', action: '修改系统主题设置为深色模式', target: '-', time: '2026-05-15 14:05', module: '系统设置' },
  { id: 7, admin: 'whxj', action: '发布资讯：恒指收涨1.19%', target: '-', time: '2026-05-15 14:00', module: '资讯管理' },
  { id: 8, admin: 'whxj', action: '关闭充值功能', target: '-', time: '2026-05-15 13:55', module: '系统设置' },
]

export default function AdminLogs() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">管理员日志</h1>
      </div>
      <div className="p-4 max-w-7xl mx-auto">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-600" />
          <p className="text-sm text-amber-800">管理员日志不可删除、不可修改，永久留存</p>
        </div>

        <div className="bg-card border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left">时间</th>
                <th className="px-4 py-3 text-left">操作人</th>
                <th className="px-4 py-3 text-left">模块</th>
                <th className="px-4 py-3 text-left">操作内容</th>
                <th className="px-4 py-3 text-left">对象</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {logs.map(log => (
                <tr key={log.id} className="hover:bg-muted/50">
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {log.time}
                  </td>
                  <td className="px-4 py-3 font-medium">{log.admin}</td>
                  <td className="px-4 py-3"><span className="text-xs px-2 py-0.5 bg-[#003366]/10 text-[#003366] rounded-full">{log.module}</span></td>
                  <td className="px-4 py-3">{log.action}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{log.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
