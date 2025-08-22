export const defaultLayout = 'normal'

export const defaultPrimaryColor = '#316C72'

// 控制 LayoutSetting 组件是否可见
export const layoutSettingVisible = true

export const naiveThemeOverrides = {
  common: {
    primaryColor: '#316C72FF',
    primaryColorHover: '#316C72E3',
    primaryColorPressed: '#2B4C59FF',
    primaryColorSuppl: '#316C72E3',
  },
}

export const basePermissions = [
  {
    code: 'Home',
    name: '首页',
    type: 'MENU',
    icon: 'i-fe:home',
    order: 0,
    enable: true,
    show: true,
    keepAlive: true,
    path: '/',
    children: [],
  },
  {
    code: 'System',
    name: '系统管理',
    type: 'MENU',
    icon: 'i-fe:settings',
    order: 1,
    enable: true,
    show: true,
    children: [
      {
        code: 'UserManagement',
        name: '用户管理',
        type: 'MENU',
        path: '/system/user',
        icon: 'i-fe:users',
        order: 1,
        enable: true,
        show: true,
      },
      {
        code: 'RoleManagement',
        name: '角色管理',
        type: 'MENU',
        path: '/system/role',
        icon: 'i-fe:shield',
        order: 2,
        enable: true,
        show: true,
      },
    ],
  },
  {
    code: 'ExternalLink',
    name: '外链示例',
    type: 'MENU',
    icon: 'i-fe:external-link',
    order: 98,
    enable: true,
    show: true,
    children: [
      {
        code: 'VueDocs',
        name: 'Vue 文档',
        type: 'MENU',
        path: 'https://cn.vuejs.org/',
        icon: 'i-simple-icons:vue-dot-js',
        order: 1,
        enable: true,
        show: true,
      },
      {
        code: 'NaiveUI',
        name: 'Naive UI',
        type: 'MENU',
        path: 'https://www.naiveui.com/zh-CN/os-theme',
        icon: 'i-simple-icons:naiveui',
        order: 2,
        enable: true,
        show: true,
      },
    ],
  },
]
