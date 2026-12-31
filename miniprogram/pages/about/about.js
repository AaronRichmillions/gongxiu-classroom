// 联系微信号：在这里改成团里的对外微信号
const CONTACT_WECHAT = ''

Page({
  onLoad() {
    wx.showShareMenu({
      withShareTicket: false,
      menus: ['shareAppMessage']
    })
  },

  copyContact() {
    if (!CONTACT_WECHAT) {
      wx.showToast({ title: '请先在代码里填联系微信', icon: 'none' })
      return
    }
    wx.setClipboardData({
      data: CONTACT_WECHAT,
      success() {
        wx.showToast({ title: '已复制', icon: 'success' })
      }
    })
  },

  enterLive() {
    wx.navigateTo({ url: '/pages/live/live' })
  },

  onShareAppMessage() {
    return {
      title: '学习课堂',
      path: '/pages/index/index'
    }
  }
})
