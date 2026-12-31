/**
 * 配置文件
 * 只有一个固定直播间；换场次不用改代码，在保利威后台换内容即可
 */
module.exports = {
  // 直播入口（固定）
  // A 方案根治：live.hbhjayy.top 已由 CNAME 改为 A 记录指向自有服务器，
  // 服务器反代保利威源站，hostname 天然合法，无需 referrer meta / polyv-fix.js 等 hack。
  // 该域名已配置到微信「业务域名」，鉴权仍由保利威自行处理，小程序不参与
  polyv: {
    watchUrl: 'https://live.hbhjayy.top/watch/7962928'
  }
}
