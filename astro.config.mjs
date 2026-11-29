// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// 铁板神数全球知识库 · Astro + Starlight
// 采用成熟方案，不自造文档框架。
export default defineConfig({
  site: 'https://tiebanshenshuapp-bot.github.io',
  base: '/tiebanshenshu',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    starlight({
      // title / description 只接受字符串（Starlight 限制）。
      // 各语言的实际标题由每页 front matter 的 title 决定。
      title: '铁板神数 · 公开研究知识库',
      description: '铁板神数公开研究资料：术语索引、历史源流、研究方法与免费在线排盘工具。',
      // 内置 Pagefind 全文搜索（含中文分词）
      pagefind: true,
      // 内置深浅色切换
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
        'zh-hk': { label: '繁體中文（香港）', lang: 'zh-HK' },
        'zh-tw': { label: '正體中文（台灣）', lang: 'zh-TW' },
        en: { label: 'English', lang: 'en' },
      },
      // 侧边栏（按语言分别定义，保持结构一致）
      sidebar: [
        {
          label: '开始使用',
          translations: { 'zh-HK': '開始使用', 'zh-TW': '開始使用', en: 'Getting started' },
          items: [
            { label: '总览', translations: { 'zh-HK': '總覽', 'zh-TW': '總覽', en: 'Overview' }, slug: 'index' },
            { label: '上手指引', translations: { 'zh-HK': '上手指引', 'zh-TW': '上手指引', en: 'Getting started' }, slug: 'getting-started' },
            { label: '术语索引', translations: { 'zh-HK': '術語索引', 'zh-TW': '術語索引', en: 'Glossary' }, slug: 'glossary' },
          ],
        },
        {
          label: '核心概念',
          translations: { 'zh-HK': '核心概念', 'zh-TW': '核心概念', en: 'Core concepts' },
          items: [
            { label: '怎么算', translations: { 'zh-HK': '怎麼算', 'zh-TW': '怎麼算', en: 'How it is calculated' }, slug: 'how-to-calculate' },
            { label: '考刻定分', translations: { 'zh-HK': '考刻定分', 'zh-TW': '考刻定分', en: 'Kaoke and dingfen' }, slug: 'kaoke' },
            { label: '12000 条是什么', translations: { 'zh-HK': '12000 條是什麼', 'zh-TW': '12000 條是什麼', en: 'The verse corpus' }, slug: 'tiaowen-12000' },
            { label: '命书怎么看', translations: { 'zh-HK': '命書怎麼看', 'zh-TW': '命書怎麼看', en: 'Reading a report' }, slug: 'reading-a-report' },
          ],
        },
        {
          label: '研究与判断',
          translations: { 'zh-HK': '研究與判斷', 'zh-TW': '研究與判斷', en: 'Research' },
          items: [
            { label: '准不准', translations: { 'zh-HK': '準不準', 'zh-TW': '準不準', en: 'Is it accurate' }, slug: 'accuracy' },
            { label: '源流与争议', translations: { 'zh-HK': '源流與爭議', 'zh-TW': '源流與爭議', en: 'History' }, slug: 'history' },
            { label: '皇极经世', translations: { 'zh-HK': '皇極經世', 'zh-TW': '皇極經世', en: 'Huangji Jingshi' }, slug: 'huangji-jingshi' },
            { label: '三大体系对比', translations: { 'zh-HK': '三大體系對比', 'zh-TW': '三大體系對比', en: 'System comparison' }, slug: 'comparison' },
            { label: '研究方法', translations: { 'zh-HK': '研究方法', 'zh-TW': '研究方法', en: 'Research methods' }, slug: 'research-methods' },
            { label: '常见问题', translations: { 'zh-HK': '常見問題', 'zh-TW': '常見問題', en: 'FAQ' }, slug: 'faq' },
          ],
        },
        {
          label: '在线工具',
          translations: { 'zh-HK': '線上工具', 'zh-TW': '線上工具', en: 'Online tools' },
          items: [
            { label: '四柱排盘（免费）', translations: { 'zh-HK': '四柱排盤（免費）', 'zh-TW': '四柱排盤（免費）', en: 'Four Pillars chart (free)' }, link: '/paipan/' },
            { label: '七件教学工具', translations: { 'zh-HK': '七件教學工具', 'zh-TW': '七件教學工具', en: 'Seven teaching tools' }, link: '/tools/' },
          ],
        },
      ],
      // 保持东方出版物的克制用色
      customCss: ['./src/styles/custom.css'],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/tiebanshenshuapp-bot/tiebanshenshu' },
      ],
      head: [
        {
          tag: 'meta',
          attrs: { name: 'author', content: 'Tieban Shenshu Community' },
        },
        {
          // Pagefind 首次搜索要现场下载 215KB（含 55KB WASM）并编译，
          // 跨境网络下用户要等约 3.5 秒才看到结果。空闲时提前预热。
          tag: 'script',
          attrs: { 'data-pagefind-preload': 'true' },
          content: `(function () {
  var B = '/tiebanshenshu/pagefind/';
  function warm() {
    import(B + 'pagefind.js').then(function (m) {
      if (m && m.options) { m.options({ basePath: B }); }
      if (m && m.init) { return m.init(); }
    }).catch(function () { /* 预热失败不影响正常搜索 */ });
  }
  if ('requestIdleCallback' in window) {
    requestIdleCallback(warm, { timeout: 4000 });
  } else {
    window.addEventListener('load', function () { setTimeout(warm, 2000); });
  }
})();`,
        },
      ],
    }),
  ],
});