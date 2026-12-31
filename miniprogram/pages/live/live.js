const config = require('../../utils/config.js')

Page({
  data: {
    watchUrl: config.polyv.watchUrl
  },

  onLoad() {
    wx.showShareMenu({
      withShareTicket: false,
      menus: ['shareAppMessage']
    })
  },

  onShareAppMessage() {
    return {
      title: '学习课堂',
      path: '/pages/index/index'
    }
  },

  onWebError(e) {
    console.warn('直播间加载失败', e && e.detail)
  }
})
