/*
 * 推荐商品数据。index.html 读取这里的 SITE_DATA 渲染「推荐商品」。
 *
 * 每一条都必须是：
 *   1. 真实在售的淘宝 / 天猫商品；
 *   2. link 用淘宝联盟后台「推广」生成的推广链接，推广位挂在网站媒体 bijia.phiotdr.com 下面；
 *   3. price 填当天在商品页看到的价格，recorded 填记录日期。
 *
 * 字段：
 *   category  品类：安全帽 / 防护手套 / 反光背心 / 安全鞋 / 其他
 *   title     商品标题（可以精简，不要改变商品本身的意思）
 *   shop      店铺名，可加「· 天猫」
 *   price     参考价（数字，元）
 *   recorded  价格记录日期，如 "2026-12-02"
 *   image     商品主图地址（img.alicdn.com 开头）
 *   reason    推荐理由，一两句，只写能核实的内容（执行标准、材质、规格、适用场景）
 *   link      推广链接（https:// 开头）
 *
 * 缺少 title 或 https 推广链接的条目会被跳过，不会显示。
 */
window.SITE_DATA = {
  updated: "",
  products: []
};
