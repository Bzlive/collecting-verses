export default {
  pages: [
    'pages/home/index',
    'pages/interact/index',
    'pages/mine/index'
  ],
  window: {
    navigationBarTitleText: '采诗集',
    navigationBarBackgroundColor: '#ffffff',
    backgroundTextStyle: 'light',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#6b7280',
    selectedColor: '#111827',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页',
        iconPath: 'assets/tabbar/home.png',
        selectedIconPath: 'assets/tabbar/home-active.png'
      },
      {
        pagePath: 'pages/interact/index',
        text: '互动',
        iconPath: 'assets/tabbar/interact.png',
        selectedIconPath: 'assets/tabbar/interact-active.png'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的',
        iconPath: 'assets/tabbar/mine.png',
        selectedIconPath: 'assets/tabbar/mine-active.png'
      }
    ]
  },
  subPackages: [
    {
      root: "pages/category",
      pages: [
        "index"
      ]
    },
    {
      root: "pages/detail",
      pages: [
        "index"
      ]
    },
    {
      root: "pages/search",
      pages: [
        "index"
      ]
    },
    {
      root: "pages/my",
      pages: [
        "footprints/index",
        "favorites/index"
      ]
    }
  ]
}
