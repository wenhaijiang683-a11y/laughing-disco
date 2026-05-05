export interface Stock {
  code: string
  name: string
  nameEn: string
  price: number
  change: number
  changePercent: number
  volume: string
  turnover: string
  high: number
  low: number
  open: number
  prevClose: number
  market: string
  marketCap: string
  pe: string
  dividend: string
  week52High: number
  week52Low: number
}

export const cryptoAndGold = [
  { code: 'CBDC', name: '央行数字货币', price: 7.24, change: 0.02, changePercent: 0.28, market: '数字货币', type: 'crypto' },
  { code: 'BTC', name: '比特币', price: 67532.18, change: 1256.32, changePercent: 1.89, market: '数字货币', type: 'crypto' },
  { code: 'ETH', name: '以太坊', price: 3521.45, change: -45.23, changePercent: -1.27, market: '数字货币', type: 'crypto' },
  { code: 'XAU', name: '现货黄金', price: 2345.60, change: 12.80, changePercent: 0.55, market: '贵金属', type: 'gold' },
  { code: 'XAG', name: '现货白银', price: 28.35, change: 0.45, changePercent: 1.61, market: '贵金属', type: 'gold' },
]

export const indexData = [
  { name: '恒生指数', nameEn: 'HSI', value: 19876.45, change: 234.12, changePercent: 1.19 },
  { name: '恒生科技', nameEn: 'HSTECH', value: 4235.78, change: 35.67, changePercent: 0.85 },
  { name: '国企指数', nameEn: 'HSCEI', value: 6789.32, change: 52.18, changePercent: 0.77 },
  { name: '上证综合', nameEn: 'SSE', value: 3125.46, change: -8.23, changePercent: -0.26 },
  { name: '深证成指', nameEn: 'SZSE', value: 9876.54, change: 45.67, changePercent: 0.46 },
  { name: '纳斯达克', nameEn: 'NASDAQ', value: 16245.32, change: 128.56, changePercent: 0.80 },
]

// 默认股票列表
const defaultStockList: Stock[] = [
  { code: '00700', name: '腾讯控股', nameEn: 'Tencent', price: 388.20, change: 8.20, changePercent: 2.16, volume: '1.2亿', turnover: '46.5亿', high: 391.00, low: 382.50, open: 385.00, prevClose: 380.00, market: '港股', marketCap: '3.72万亿', pe: '18.5', dividend: '0.80%', week52High: 420.00, week52Low: 310.00 },
  { code: '03690', name: '美团-W', nameEn: 'Meituan', price: 128.50, change: -0.65, changePercent: -0.50, volume: '8500万', turnover: '10.9亿', high: 130.00, low: 127.00, open: 129.00, prevClose: 129.15, market: '港股', marketCap: '8023亿', pe: '35.2', dividend: '0%', week52High: 145.00, week52Low: 95.00 },
  { code: '09988', name: '阿里巴巴', nameEn: 'Alibaba', price: 82.15, change: 1.05, changePercent: 1.29, volume: '1.5亿', turnover: '12.3亿', high: 83.50, low: 81.20, open: 81.50, prevClose: 81.10, market: '港股', marketCap: '1.68万亿', pe: '15.8', dividend: '1.20%', week52High: 95.00, week52Low: 65.00 },
  { code: '01810', name: '小米集团', nameEn: 'Xiaomi', price: 18.56, change: 0.32, changePercent: 1.75, volume: '2.1亿', turnover: '3.9亿', high: 18.80, low: 18.30, open: 18.40, prevClose: 18.24, market: '港股', marketCap: '4652亿', pe: '22.3', dividend: '0%', week52High: 21.00, week52Low: 14.50 },
  { code: '01299', name: '友邦保险', nameEn: 'AIA', price: 56.80, change: -0.40, changePercent: -0.70, volume: '4200万', turnover: '2.4亿', high: 57.50, low: 56.50, open: 57.00, prevClose: 57.20, market: '港股', marketCap: '6825亿', pe: '18.2', dividend: '1.50%', week52High: 65.00, week52Low: 50.00 },
  { code: '02318', name: '中国平安', nameEn: 'Ping An', price: 42.35, change: 0.55, changePercent: 1.32, volume: '6800万', turnover: '2.9亿', high: 42.80, low: 41.90, open: 42.00, prevClose: 41.80, market: '港股', marketCap: '7523亿', pe: '8.5', dividend: '3.20%', week52High: 50.00, week52Low: 35.00 },
  { code: '00883', name: '中国海洋石油', nameEn: 'CNOOC', price: 18.92, change: 0.28, changePercent: 1.50, volume: '1.8亿', turnover: '3.4亿', high: 19.10, low: 18.70, open: 18.70, prevClose: 18.64, market: '港股', marketCap: '8925亿', pe: '6.8', dividend: '5.60%', week52High: 21.00, week52Low: 15.00 },
  { code: '00005', name: '汇丰控股', nameEn: 'HSBC', price: 68.45, change: -0.25, changePercent: -0.36, volume: '3200万', turnover: '2.2亿', high: 69.00, low: 68.20, open: 68.60, prevClose: 68.70, market: '港股', marketCap: '1.25万亿', pe: '7.2', dividend: '4.80%', week52High: 72.00, week52Low: 58.00 },
  { code: '06060', name: '众安在线', nameEn: 'ZhongAn', price: 25.30, change: 1.20, changePercent: 4.98, volume: '1500万', turnover: '3800万', high: 25.80, low: 24.50, open: 24.60, prevClose: 24.10, market: '港股', marketCap: '372亿', pe: 'N/A', dividend: '0%', week52High: 30.00, week52Low: 20.00 },
  { code: '01024', name: '快手-W', nameEn: 'Kuaishou', price: 52.35, change: 1.85, changePercent: 3.66, volume: '7200万', turnover: '3.8亿', high: 53.00, low: 51.20, open: 51.50, prevClose: 50.50, market: '港股', marketCap: '2285亿', pe: 'N/A', dividend: '0%', week52High: 65.00, week52Low: 40.00 },
  { code: '002594', name: '比亚迪', nameEn: 'BYD', price: 245.80, change: 5.20, changePercent: 2.16, volume: '3800万', turnover: '9.3亿', high: 248.00, low: 242.00, open: 243.00, prevClose: 240.60, market: '沪深', marketCap: '7152亿', pe: '28.5', dividend: '0.60%', week52High: 280.00, week52Low: 200.00 },
  { code: '300750', name: '宁德时代', nameEn: 'CATL', price: 198.50, change: -2.30, changePercent: -1.15, volume: '5200万', turnover: '10.3亿', high: 202.00, low: 196.00, open: 200.00, prevClose: 200.80, market: '沪深', marketCap: '8725亿', pe: '22.8', dividend: '0.80%', week52High: 230.00, week52Low: 160.00 },
  { code: 'AAPL', name: '苹果', nameEn: 'Apple', price: 189.52, change: 2.18, changePercent: 1.16, volume: '5200万', turnover: '98.5亿', high: 190.00, low: 188.00, open: 188.50, prevClose: 187.34, market: '美股', marketCap: '2.95万亿', pe: '30.2', dividend: '0.50%', week52High: 199.62, week52Low: 164.08 },
  { code: 'NVDA', name: '英伟达', nameEn: 'NVIDIA', price: 875.28, change: 15.42, changePercent: 1.79, volume: '3800万', turnover: '332亿', high: 880.00, low: 868.00, open: 870.00, prevClose: 859.86, market: '美股', marketCap: '2.16万亿', pe: '72.5', dividend: '0.03%', week52High: 974.00, week52Low: 405.00 },
  { code: 'TSLA', name: '特斯拉', nameEn: 'Tesla', price: 175.34, change: -3.21, changePercent: -1.80, volume: '1.1亿', turnover: '193亿', high: 180.00, low: 173.00, open: 178.00, prevClose: 178.55, market: '美股', marketCap: '5578亿', pe: '42.8', dividend: '0%', week52High: 299.29, week52Low: 152.37 },
]

// 从localStorage读取管理后的股票列表（后台可编辑）
export function getStockList(): Stock[] {
  try {
    const saved = localStorage.getItem('admin_stocks')
    if (saved) return JSON.parse(saved)
    // 首次初始化
    localStorage.setItem('admin_stocks', JSON.stringify(defaultStockList))
  } catch { /* ignore */ }
  return defaultStockList
}

export const stockList = getStockList()

export const ipoList = [
  { name: '极氪智能', code: 'ZK01', sponsor: '高盛亚洲', issuePrice: '18-22', listingDate: '2025-01-28', startDate: '2025-01-15', endDate: '2025-01-22', status: '招股中' },
  { name: '菜鸟物流', code: 'CN02', sponsor: '中金公司', issuePrice: '8.5-10.5', listingDate: '2025-02-05', startDate: '2025-01-20', endDate: '2025-01-27', status: '待招股' },
  { name: '蜜雪冰城', code: 'MX03', sponsor: '摩根士丹利', issuePrice: '25-30', listingDate: '2025-02-12', startDate: '2025-01-28', endDate: '2025-02-04', status: '待招股' },
  { name: '地平线机器人', code: 'DX04', sponsor: '瑞银集团', issuePrice: '3.5-4.2', listingDate: '2025-01-20', startDate: '2025-01-08', endDate: '2025-01-15', status: '招股中' },
]

export const newsList = [
  { id: 1, title: '恒指收涨1.19% 科技股领涨', source: '财联社', time: '2小时前', category: '要闻', content: '港股今日收盘，恒生指数涨234.12点，涨幅1.19%，报19876.45点。科技股集体走强，腾讯控股涨2.16%...' },
  { id: 2, title: '腾讯控股发布2024年财报，净利润超预期', source: '华尔街见闻', time: '3小时前', category: '要闻', content: '腾讯控股公布2024年全年业绩，实现营业收入6800亿元，同比增长12%；净利润1800亿元，同比增长18%，超出市场预期...' },
  { id: 3, title: '美联储维持利率不变，全球市场反应积极', source: '新浪财经', time: '5小时前', category: '要闻', content: '美联储在最新议息会议上宣布维持基准利率不变，符合市场预期。鲍威尔表示通胀正在稳步下降...' },
  { id: 4, title: '南向资金今日净流入45亿港元', source: '东方财富', time: '7小时前', category: '公告', content: '据港交所披露，今日南向资金通过港股通净流入45.23亿港元，连续5个交易日保持净流入态势...' },
  { id: 5, title: '新能源汽车板块集体走强，比亚迪涨超2%', source: '证券时报', time: '8小时前', category: '研报', content: '新能源汽车板块今日表现活跃，比亚迪涨2.16%，理想汽车涨1.85%。机构认为行业景气度持续回升...' },
  { id: 6, title: '美团发布即时零售业务最新数据', source: '36氪', time: '10小时前', category: '公告', content: '美团宣布即时零售业务日订单量突破1000万单，同比增长50%。公司表示将继续加大投入...' },
  { id: 7, title: '港股通标的调整，5只新股纳入', source: '港交所公告', time: '12小时前', category: '公告', content: '深交所公告，港股通标的名单调整，5只新股纳入港股通标的，自2月1日起生效...' },
  { id: 8, title: '机构评级：给予腾讯"买入"评级，目标价420港元', source: '高盛研报', time: '1天前', category: '研报', content: '高盛发布研报维持腾讯控股"买入"评级，目标价上调至420港元，主要基于游戏业务复苏和AI业务增长...' },
]

export const studyList = [
  { id: 1, title: '港股入门：如何开通港股账户', type: '文章', readCount: 12500 },
  { id: 2, title: 'K线图基础知识详解', type: '视频', readCount: 8900 },
  { id: 3, title: '什么是窝轮和牛熊证', type: '文章', readCount: 6700 },
  { id: 4, title: '港股交易规则全解析', type: '视频', readCount: 11200 },
  { id: 5, title: '如何看懂财务报表', type: '文章', readCount: 9400 },
  { id: 6, title: '技术分析入门教程', type: '视频', readCount: 7800 },
]

export const glossary = [
  { term: '市盈率 (PE)', definition: '股票价格除以每股收益的比率，衡量股票估值水平' },
  { term: '市净率 (PB)', definition: '股票价格除以每股净资产的比率' },
  { term: '窝轮 (Warrant)', definition: '一种赋予持有人在特定时间内以特定价格买入或卖出标的资产权利的衍生工具' },
  { term: '牛熊证 (CBBC)', definition: '一种具有强制收回机制的结构性产品，追踪标的资产表现' },
  { term: '暗盘', definition: '新股上市前一个交易日，在场外市场进行的非正式交易' },
  { term: '港股通', definition: '内地投资者通过上海证券交易所或深圳证券交易所买卖香港联交所上市股票的机制' },
]

// ====== 以下为localStorage驱动的动态数据 ======
// 所有用户数据均从localStorage读取，不再硬编码任何虚假数据

export interface AdminUser {
  id: string
  name: string
  phone: string
  balance: number
  todayProfit: number
  regTime: string
  isOnline: boolean
  isRealName: boolean
  realName?: string
  idCard?: string
  address?: string
  bankCard?: string
  bankName?: string
  ip?: string
  location?: string
  device?: string
  loginTime?: string
}

// 从localStorage读取所有注册用户
export function getRegisteredUsers(): AdminUser[] {
  try {
    const users: AdminUser[] = []
    // 遍历localStorage中所有以reg_开头的key
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith('reg_')) {
        const phone = key.replace('reg_', '')
        const regData = JSON.parse(localStorage.getItem(key) || '{}')
        const userData = JSON.parse(localStorage.getItem('user_data') || '{}')
        // 查找该用户的所有相关信息
        const userId = userData.phone === phone ? userData.id : ('U' + phone.slice(-5))
        const balance = userData.phone === phone ? (userData.balance || 0) : 0
        const isRealName = userData.phone === phone ? (userData.isRealName || false) : false
        const isBankBound = userData.phone === phone ? (userData.isBankBound || false) : false
        
        users.push({
          id: userId,
          name: regData.name || '用户' + phone.slice(-4),
          phone: phone,
          balance: balance,
          todayProfit: 0,
          regTime: regData.regTime || new Date().toISOString().slice(0, 10),
          isOnline: userData.phone === phone,
          isRealName: isRealName,
          realName: isRealName ? regData.name : undefined,
          idCard: undefined,
          address: undefined,
          bankCard: isBankBound ? '已绑定' : undefined,
          bankName: undefined,
          ip: '-',
          location: '-',
          device: '-',
          loginTime: '-',
        })
      }
    }
    return users
  } catch {
    return []
  }
}

// 兼容旧代码的adminUsers导出（动态获取）
export const adminUsers = getRegisteredUsers()

// 持仓 - 从localStorage读取，默认空数组
export function getPositions() {
  try {
    const saved = localStorage.getItem('user_positions')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}
export const positions = getPositions()

// 资金流水 - 从localStorage读取，默认空数组
export function getCapitalFlow() {
  try {
    const saved = localStorage.getItem('user_capital_flow')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}
export const capitalFlow = getCapitalFlow()

// 充值记录 - 从localStorage读取，默认空数组
export interface RechargeRecord {
  id: number
  amount: number
  method: string
  status: string
  time: string
}
export function getRechargeRecords(): RechargeRecord[] {
  try {
    const saved = localStorage.getItem('user_recharge_records')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}
export const rechargeRecords = getRechargeRecords()

// 保存充值记录
export function saveRechargeRecord(record: Omit<RechargeRecord, 'id'>) {
  const records = getRechargeRecords()
  const newRecord = { ...record, id: Date.now() }
  records.unshift(newRecord)
  localStorage.setItem('user_recharge_records', JSON.stringify(records))
  return newRecord
}

// 提现记录 - 从localStorage读取，默认空数组
export interface WithdrawRecord {
  id: number
  amount: number
  bank: string
  status: string
  time: string
}
export function getWithdrawRecords(): WithdrawRecord[] {
  try {
    const saved = localStorage.getItem('user_withdraw_records')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}
export const withdrawRecords = getWithdrawRecords()

// 保存提现记录
export function saveWithdrawRecord(record: Omit<WithdrawRecord, 'id'>) {
  const records = getWithdrawRecords()
  const newRecord = { ...record, id: Date.now() }
  records.unshift(newRecord)
  localStorage.setItem('user_withdraw_records', JSON.stringify(records))
  return newRecord
}

// 银行卡 - 从localStorage读取，默认空数组
export interface BankCard {
  id: number
  bank: string
  cardNo: string
  isDefault: boolean
}
export function getBankCards(): BankCard[] {
  try {
    const saved = localStorage.getItem('user_bank_cards')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

// 保存银行卡
export function saveBankCard(card: Omit<BankCard, 'id'>) {
  const cards = getBankCards()
  const newCard = { ...card, id: Date.now() }
  cards.push(newCard)
  localStorage.setItem('user_bank_cards', JSON.stringify(cards))
  return newCard
}

export const pointsProducts = [
  { id: 1, name: '腾讯视频月卡', points: 500, stock: 100 },
  { id: 2, name: '网易云音乐年卡', points: 800, stock: 50 },
  { id: 3, name: '瑞幸咖啡券', points: 200, stock: 200 },
  { id: 4, name: '京东50元卡', points: 600, stock: 80 },
]

export const quickReplies = [
  '您好，请问有什么可以帮您？',
  '请提供您的账户信息以便查询',
  '充值服务时间为09:00-22:00',
  '审核预计需要1-2个工作日',
  '请上传清晰的转账凭证',
  '您的申请已通过审核',
  '非常抱歉，您的申请被驳回',
  '请确认您的银行卡信息是否正确',
  '如有疑问请随时联系客服',
  '感谢您的配合，祝您投资顺利',
]

export const rejectReasons = [
  '身份信息不清晰，请重新上传',
  '身份证已过期，请使用有效证件',
  '银行卡与实名信息不一致',
  '转账凭证不清晰，请重新上传',
  '充值金额与转账金额不符',
  '提现金额超过可提现余额',
  '银行卡信息有误，请核对后重新提交',
  '其他原因，请联系客服咨询',
]

export function generateChartData(type: string) {
  const data = []
  const base = 380
  const points = type === '1D' ? 240 : type === '1W' ? 35 : type === '1M' ? 30 : 60
  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.48) * 4
    const price = base + change + Math.sin(i / 10) * 5
    data.push({
      time: i,
      price: parseFloat(price.toFixed(2)),
      open: parseFloat((price - Math.random() * 2).toFixed(2)),
      high: parseFloat((price + Math.random() * 2).toFixed(2)),
      low: parseFloat((price - Math.random() * 2).toFixed(2)),
      close: parseFloat(price.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000
    })
  }
  return data
}
