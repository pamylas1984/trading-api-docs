import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Anchored Trading API',
  description: 'Trading API Developer Guide for Anchored Finance',

  base: '/trading-api-docs/',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/trading-api-docs/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0f172a' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:site_name', content: 'Anchored Trading API Docs' }],
  ],

  themeConfig: {
    logo: '/trading-api-docs/logo.svg',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/MondayTrade/trading-api-docs' },
    ],

    sidebar: {
      '/zh/': [
        {
          text: '快速开始',
          items: [
            { text: '简介', link: '/zh/guide/introduction' },
            { text: '接入约定', link: '/zh/guide/conventions' },
          ],
        },
        {
          text: '鉴权',
          items: [
            { text: '请求头与权限', link: '/zh/authentication/headers' },
            { text: '签名算法', link: '/zh/authentication/signature' },
            { text: 'Node.js 签名示例', link: '/zh/authentication/nodejs-example' },
          ],
        },
        {
          text: 'API 接口',
          items: [
            { text: '接口概览', link: '/zh/api/overview' },
            { text: '行情接口', link: '/zh/api/market-data' },
            { text: '用户与资产', link: '/zh/api/user-assets' },
            { text: '订单接口', link: '/zh/api/orders' },
            { text: '现金出入金', link: '/zh/api/cash-operations' },
            { text: 'One Click 接口', link: '/zh/api/one-click' },
          ],
        },
        {
          text: '接入流程',
          items: [
            { text: '自行提交链上交易', link: '/zh/examples/self-submit' },
            { text: 'One Click 代发交易', link: '/zh/examples/one-click-flow' },
          ],
        },
        {
          text: '附录',
          items: [
            { text: '枚举值与约束', link: '/zh/api/enums' },
            { text: 'Demo Code', link: '/zh/examples/demo-code' },
          ],
        },
      ],
      '/en/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/en/guide/introduction' },
            { text: 'Conventions', link: '/en/guide/conventions' },
          ],
        },
        {
          text: 'Authentication',
          items: [
            { text: 'Headers & Permissions', link: '/en/authentication/headers' },
            { text: 'Signature Algorithm', link: '/en/authentication/signature' },
            { text: 'Node.js Signature Example', link: '/en/authentication/nodejs-example' },
          ],
        },
        {
          text: 'API Reference',
          items: [
            { text: 'Overview', link: '/en/api/overview' },
            { text: 'Market Data', link: '/en/api/market-data' },
            { text: 'User & Assets', link: '/en/api/user-assets' },
            { text: 'Orders', link: '/en/api/orders' },
            { text: 'Cash Operations', link: '/en/api/cash-operations' },
            { text: 'One Click', link: '/en/api/one-click' },
          ],
        },
        {
          text: 'Integration',
          items: [
            { text: 'Self-Submit On-Chain', link: '/en/examples/self-submit' },
            { text: 'One Click Flow', link: '/en/examples/one-click-flow' },
          ],
        },
        {
          text: 'Appendix',
          items: [
            { text: 'Enums & Constraints', link: '/en/api/enums' },
            { text: 'Demo Code', link: '/en/examples/demo-code' },
          ],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: '页面导航',
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',

    nav: [
      { text: '中文', link: '/zh/guide/introduction' },
      { text: 'English', link: '/en/guide/introduction' },
    ],
  },

  locales: {
    root: { label: 'English' },
    zh: { label: '中文' },
  },
})
