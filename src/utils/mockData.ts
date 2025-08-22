/**
 * 模拟数据
 * 用于替代后端API调用
 */

import dayjs from 'dayjs'

// 用户相关模拟数据
export const mockUsers = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    phone: '13800138000',
    status: 1,
    createTime: '2024-01-01 10:00:00',
    remark: '系统管理员',
  },
  {
    id: 2,
    username: 'user1',
    email: 'user1@example.com',
    phone: '13800138001',
    status: 1,
    createTime: '2024-01-02 10:00:00',
    remark: '普通用户1',
  },
  {
    id: 3,
    username: 'user2',
    email: 'user2@example.com',
    phone: '13800138002',
    status: 0,
    createTime: '2024-01-03 10:00:00',
    remark: '普通用户2',
  },
]

// 角色相关模拟数据
export const mockRoles = [
  {
    id: 1,
    name: '超级管理员',
    code: 'SUPER_ADMIN',
    status: 1,
    createTime: '2024-01-01 10:00:00',
    description: '拥有所有权限',
  },
  {
    id: 2,
    name: '普通管理员',
    code: 'ADMIN',
    status: 1,
    createTime: '2024-01-02 10:00:00',
    description: '拥有部分管理权限',
  },
  {
    id: 3,
    name: '普通用户',
    code: 'USER',
    status: 1,
    createTime: '2024-01-03 10:00:00',
    description: '基础用户权限',
  },
]

// 任务相关模拟数据
export const mockTasks = [
  {
    _id: '1',
    type: '0',
    content: '完成项目文档编写',
    notes: '需要详细的技术文档\n包含API接口说明\n用户使用手册',
    deadLine: dayjs().add(3, 'day').format('YYYY-MM-DD HH:mm'),
    state: '1',
  },
  {
    _id: '2',
    type: '1',
    content: '健身锻炼',
    notes: '每周三次，每次30分钟\n跑步或游泳\n注意热身',
    deadLine: dayjs().add(1, 'day').format('YYYY-MM-DD HH:mm'),
    state: '0',
  },
  {
    _id: '3',
    type: '2',
    content: '学习新技术',
    notes: 'Vue3 + TypeScript\nPinia状态管理\nUnoCSS样式',
    deadLine: dayjs().add(7, 'day').format('YYYY-MM-DD HH:mm'),
    state: '0',
  },
  {
    _id: '4',
    type: '0',
    content: '代码审查',
    notes: '检查代码质量\n确保符合规范\n优化性能',
    deadLine: dayjs().add(2, 'day').format('YYYY-MM-DD HH:mm'),
    state: '2',
  },
]

// 诗句数据
export const mockVerses = [
  { author: '苏轼', verse: '人生如逆旅，我亦是行人' },
  { author: '辛弃疾', verse: '醉里挑灯看剑，梦回吹角连营' },
  { author: '李白', verse: '天生我材必有用，千金散尽还复来' },
  { author: '杜甫', verse: '会当凌绝顶，一览众山小' },
  { author: '王维', verse: '行到水穷处，坐看云起时' },
  { author: '白居易', verse: '同是天涯沦落人，相逢何必曾相识' },
  { author: '李清照', verse: '寻寻觅觅，冷冷清清，凄凄惨惨戚戚' },
  { author: '陆游', verse: '纸上得来终觉浅，绝知此事要躬行' },
]

// 系统信息
export const mockSystemInfo = {
  name: 'Vue Admin Template',
  version: '1.0.0',
  description: 'Vue3 + Naive UI 后台管理模板',
  author: 'Template Author',
  lastUpdate: dayjs().format('YYYY-MM-DD HH:mm:ss'),
}

// 模拟API响应格式
export const createMockResponse = (data: any, success = true) => {
  return {
    code: success ? 0 : 1,
    message: success ? '操作成功' : '操作失败',
    data,
    timestamp: Date.now(),
  }
}

// 模拟分页数据
export const createMockPagination = (data: any[], page: number, pageSize: number, total: number) => {
  return {
    code: 0,
    message: '获取成功',
    data: {
      list: data,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    },
    timestamp: Date.now(),
  }
}

// 模拟延迟
export const mockDelay = (ms: number = 500) => {
  return new Promise(resolve => setTimeout(resolve, ms))
} 