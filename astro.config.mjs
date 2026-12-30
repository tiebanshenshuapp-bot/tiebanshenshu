// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const SITE = 'https://docs.tiebanshenshuapp.com';

const ORG_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': SITE + '/#org',
      name: '铁板神数',
      alternateName: ['Tieban Shenshu Community', '鐵板神數公開研究社群'],
      url: SITE + '/',
      logo: SITE + '/brand/logo.png',
      sameAs: ['https://github.com/tiebanshenshuapp-bot/tiebanshenshu'],
    },
    {
      '@type': 'WebSite',
      '@id': SITE + '/#website',
      url: SITE + '/',
      name: '铁板神数 · 公开研究知识库',
      description: '铁板神数：板上钉钉的断语，一字不易。四语文档讲清术语、源流、考刻定分与一万二千条条文体系，附免安装教学工具，逐条标注证据来源。',
      inLanguage: ['zh-Hans', 'zh-HK', 'zh-TW', 'en'],
      publisher: { '@id': SITE + '/#org' },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: SITE + '/?q={search_term_string}' },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

// 铁板神数全球知识库 · Astro + Starlight
// 采用成熟方案，不自造文档框架。
export default defineConfig({
  site: 'https://docs.tiebanshenshuapp.com',
  base: '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    starlight({
      // OWNER 明令：任何地方不要黑的、恐怖的。
      // Starlight 默认代码主题是 github-dark（深底），在宣纸站里就是一块块黑。
      // 强制浅色代码主题，代码块也用宣纸内页底 + 墨字。
      expressiveCode: {
        themes: ['github-light'],
        styleOverrides: {
          borderRadius: '3px',
          codeBackground: '#f7f1e3',
          codeFontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
          borderColor: '#e0d3ba',
          frames: {
            editorBackground: '#f7f1e3',
            terminalBackground: '#f7f1e3',
            titleBarBackground: '#f0e8d6',
          },
        },
      },
      // title / description 只接受字符串（Starlight 限制）。
      // 各语言的实际标题由每页 front matter 的 title 决定。
      title: '铁板神数',
      description: '铁板神数：板上钉钉的断语，一字不易。术语、源流、考刻定分与一万二千条条文体系，附免安装教学工具。',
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
            { label: '铁板神数', translations: { 'zh-HK': '鐵板神數', 'zh-TW': '鐵板神數', en: 'Tieban Shenshu' }, slug: 'tieban' },
            { label: '总览', translations: { 'zh-HK': '總覽', 'zh-TW': '總覽', en: 'Overview' }, slug: 'index' },
            { label: '上手指引', translations: { 'zh-HK': '上手指引', 'zh-TW': '上手指引', en: 'Getting started' }, slug: 'getting-started' },
            { label: '价格与授权', translations: { 'zh-HK': '價格與授權', 'zh-TW': '價格與授權', en: 'Pricing' }, slug: 'price' },
            { label: '术语索引', translations: { 'zh-HK': '術語索引', 'zh-TW': '術語索引', en: 'Glossary' }, slug: 'glossary' },
          ],
        },
        {
          label: '核心概念',
          translations: { 'zh-HK': '核心概念', 'zh-TW': '核心概念', en: 'Core concepts' },
          items: [
            { label: '怎么算', translations: { 'zh-HK': '怎麼算', 'zh-TW': '怎麼算', en: 'How it is calculated' }, slug: 'how-to-calculate' },
            { label: '考刻定分', translations: { 'zh-HK': '考刻定分', 'zh-TW': '考刻定分', en: 'Kaoke and dingfen' }, slug: 'kaoke' },
            { label: '六亲怎么看', translations: { 'zh-HK': '六親怎麼看', 'zh-TW': '六親怎麼看', en: 'Reading the six relations' }, slug: 'liuqin' },
            { label: '怎么取数', translations: { 'zh-HK': '怎麼取數', 'zh-TW': '怎麼取數', en: 'Deriving the numbers' }, slug: 'qishu' },
            { label: '12000 条是什么', translations: { 'zh-HK': '12000 條是什麼', 'zh-TW': '12000 條是什麼', en: 'The verse corpus' }, slug: 'tiaowen-12000' },
            { label: '命书怎么看', translations: { 'zh-HK': '命書怎麼看', 'zh-TW': '命書怎麼看', en: 'Reading a report' }, slug: 'reading-a-report' },
          ],
        },
        {
          label: '源流与判断',
          translations: { 'zh-HK': '研究與判斷', 'zh-TW': '研究與判斷', en: 'Research' },
          items: [
            { label: '为什么叫板上钉钉', translations: { 'zh-HK': '點解叫板上釘釘', 'zh-TW': '為什麼叫板上釘釘', en: 'Why "nailed to the plate"' }, slug: 'accuracy' },
            { label: '源流与传承', translations: { 'zh-HK': '源流與傳承', 'zh-TW': '源流與傳承', en: 'Lineage' }, slug: 'history' },
            { label: '历代批命名家', translations: { 'zh-HK': '歷代批命名家', 'zh-TW': '歷代批命名家', en: 'The masters' }, slug: 'masters' },
            { label: '皇极经世', translations: { 'zh-HK': '皇極經世', 'zh-TW': '皇極經世', en: 'Huangji Jingshi' }, slug: 'huangji-jingshi' },
            { label: '三大体系对比', translations: { 'zh-HK': '三大體系對比', 'zh-TW': '三大體系對比', en: 'System comparison' }, slug: 'comparison' },
            { label: '古籍名段选读', translations: { 'zh-HK': '古籍名段選讀', 'zh-TW': '古籍名段選讀', en: 'Classical readings' }, slug: 'gujimingduan' },
        {
          label: '问题指南',
          translations: { 'zh-HK': '問題指南', 'zh-TW': '問題指南', en: 'Problem guides' },
          items: [
            { label: '指南总目', translations: { 'zh-HK': '指南總目', 'zh-TW': '指南總目', en: 'Index' }, slug: 'guides' },
            { label: '出生时间不确定怎么办', translations: { 'zh-HK': '出生時間不確定怎麼辦', 'zh-TW': '出生時間不確定怎麼辦', en: 'Unknown birth time' }, slug: 'guides/unknown-birth-time' },
            { label: '排盘前要准备什么', translations: { 'zh-HK': '排盤前要準備什麼', 'zh-TW': '排盤前要準備什麼', en: 'Before you start' }, slug: 'guides/paipan-checklist' },
            { label: '为什么各站结果不同', translations: { 'zh-HK': '為什麼各站結果不同', 'zh-TW': '為什麼各站結果不同', en: 'Why results differ' }, slug: 'guides/why-different-results' },
            { label: '六亲怎么对', translations: { 'zh-HK': '六親怎麼對', 'zh-TW': '六親怎麼對', en: 'Checking kin' }, slug: 'guides/liuqin-how-to-check' },
            { label: '条文到底是什么', translations: { 'zh-HK': '條文到底是什麼', 'zh-TW': '條文到底是什麼', en: 'What is a verse' }, slug: 'guides/what-is-tiaowen' },
            { label: '与八字怎么选', translations: { 'zh-HK': '與八字怎麼選', 'zh-TW': '與八字怎麼選', en: 'Tieban vs BaZi' }, slug: 'guides/tieban-vs-bazi' },
          ],
        },
        {
          label: '古籍导读',
          translations: { 'zh-HK': '古籍導讀', 'zh-TW': '古籍導讀', en: 'Classics guide' },
          items: [
            { label: '导读总目', translations: { 'zh-HK': '導讀總目', 'zh-TW': '導讀總目', en: 'Index' }, slug: 'classics' },
            { label: '皇极经世', translations: { 'zh-HK': '皇極經世', 'zh-TW': '皇極經世', en: 'Huangji Jingshi' }, slug: 'classics/huangji-jingshi' },
            { label: '渔樵问对', translations: { 'zh-HK': '漁樵問對', 'zh-TW': '漁樵問對', en: 'Yujiao Wendui' }, slug: 'classics/yujiao-wendui' },
            { label: '伊川击壤集', translations: { 'zh-HK': '伊川擊壤集', 'zh-TW': '伊川擊壤集', en: 'Yichuan Jishi' }, slug: 'classics/yichuan-jishi' },
            { label: '太玄经', translations: { 'zh-HK': '太玄經', 'zh-TW': '太玄經', en: 'Taixuanjing' }, slug: 'classics/taixuanjing' },
            { label: '周易', translations: { 'zh-HK': '周易', 'zh-TW': '周易', en: 'Zhouyi' }, slug: 'classics/zhouyi' },
            { label: '京氏易传', translations: { 'zh-HK': '京氏易傳', 'zh-TW': '京氏易傳', en: 'Jingshi Yizhuan' }, slug: 'classics/jingshi-yizhuan' },
            { label: '火珠林', translations: { 'zh-HK': '火珠林', 'zh-TW': '火珠林', en: 'Huozhulin' }, slug: 'classics/huozhu-lin' },
            { label: '渊海子平', translations: { 'zh-HK': '淵海子平', 'zh-TW': '淵海子平', en: 'Yuanhai Ziping' }, slug: 'classics/yuanhai-ziping' },
            { label: '三命通会', translations: { 'zh-HK': '三命通會', 'zh-TW': '三命通會', en: 'Sanming Tonghui' }, slug: 'classics/sanming-tonghui' },
            { label: '滴天髓', translations: { 'zh-HK': '滴天髓', 'zh-TW': '滴天髓', en: 'Ditiansui' }, slug: 'classics/ditiansui' },
            { label: '穷通宝鉴', translations: { 'zh-HK': '窮通寶鑑', 'zh-TW': '窮通寶鑑', en: 'Qiongtong Baojian' }, slug: 'classics/qiongtong-baojian' },
            { label: '四库总目·术数类', translations: { 'zh-HK': '四庫總目·術數類', 'zh-TW': '四庫總目·術數類', en: 'Siku Shushu' }, slug: 'classics/siku-shushu' },
            { label: '古今图书集成', translations: { 'zh-HK': '古今圖書集成', 'zh-TW': '古今圖書集成', en: 'Gujin Tushu Jicheng' }, slug: 'classics/gujin-tushu-jicheng' },
          ],
        },
            { label: '研究方法', translations: { 'zh-HK': '研究方法', 'zh-TW': '研究方法', en: 'Research methods' }, slug: 'research-methods' },
            { label: '常见问题', translations: { 'zh-HK': '常見問題', 'zh-TW': '常見問題', en: 'FAQ' }, slug: 'faq' },
          ],
        },
        {
          label: '在线工具',
          translations: { 'zh-HK': '線上工具', 'zh-TW': '線上工具', en: 'Online tools' },
          items: [
            // 这两页是 public/ 下的静态页，只有一份（中文），
            // 没有 /en/tools/ 这样的多语言版本。
            // Starlight 会给站内相对 link 自动加语言前缀，导致英文页面上
            // 的侧边栏指向 /en/tools/（404）。用完整 URL 绕开加前缀逻辑。
            { label: '四柱排盘', translations: { 'zh-HK': '四柱排盤', 'zh-TW': '四柱排盤', en: 'Four Pillars chart' }, link: SITE + '/paipan/' },
            { label: '七件教学工具', translations: { 'zh-HK': '七件教學工具', 'zh-TW': '七件教學工具', en: 'Seven teaching tools' }, link: SITE + '/tools/' },
          ],
        },
      ],
      // 保持东方出版物的克制用色
      customCss: ['./src/styles/custom.css'],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/tiebanshenshuapp-bot/tiebanshenshu' },
        // 顶栏给一个显眼的官网入口。当前站是免费公开研究内容，
        // 完整命书/考刻定分在官网 —— 让访客知道下一步去哪，
        // 而不是读完就走。
        // 注意：Starlight 的 social 链接 schema 不支持 translations（会被 strip），
        // 所以这里的 label 只是默认值，三语由下面 head 里的脚本按页面语言替换。
        {
          icon: 'external',
          label: '官方网站 · 完整版',
          attrs: { 'data-tb-social-site': '1' },
          href: 'https://tiebanshenshuapp.com?utm_source=docs&utm_medium=header&utm_campaign=tieban_community',
        },
      ],
      head: [
        {
          // [NAV-I18N 20261230] 顶栏官网入口的三语标签。
          // Starlight 的 social schema 不透传自定义属性，也 strip 掉 translations，
          // 所以按 href 精确定位后改写可见文本 —— 只改这一个链接，不动别的。
          tag: 'script',
          content: `(function(){
  function run(){
    var loc = document.documentElement.lang || '';
    var labelByLang = {
      'zh-HK': '官方網站 · 完整版',
      'zh-TW': '官方網站 · 完整版',
      'en': 'Official site · full version'
    };
    var want = labelByLang[loc];
    if (!want) return;                       // 简中保持配置里的原文
    var links = document.querySelectorAll('a[href*="tiebanshenshuapp.com"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if ((a.getAttribute('href') || '').indexOf('utm_medium=header') === -1) continue;
      // 结构是 <a class="sl-flex"><svg/><span>标签</span></a>，
      // 直接写 a.textContent 会把图标一起抹掉，必须只改那个纯文本子节点。
      var target = null;
      for (var k = 0; k < a.children.length; k++) {
        var ch = a.children[k];
        if (ch.tagName === 'SPAN' && ch.children.length === 0 && (ch.textContent || '').trim()) { target = ch; break; }
      }
      if (target) { target.textContent = want; continue; }
      if (a.children.length === 0 && (a.textContent || '').trim()) a.textContent = want;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();`,
        },
        {
          // [SEO-STRUCTURED-DATA 20261230] 给每个页面注入 BreadcrumbList；有 FAQ 的页面再加 FAQPage。
          // 为什么放客户端：Starlight 的 head 是静态字符串，构建期拿不到当前页数据；
          // JSON-LD 不要求服务端渲染，脚本注入同样可被搜索引擎读取。
          tag: 'script',
          content: `(function(){
  if (typeof document === 'undefined') return;
  function run(){
    var origin = location.origin;
    var parts = location.pathname.split('/').filter(Boolean);
    // 用页面自己的中文标题作为末级名；中间层用页面 <title> 里的分隔片段或映射表
    var pageTitle = (document.title || '').split('|')[0].split('·')[0].trim();
    // [SEO-BREADCRUMB-I18N 20261230] 面包屑必须跟页面语言一致。
    // 原先三语页面包屑仍输出简体名（「zh-tw / guides / 研究知识库」），既不是中文名也不是英文名。
    var LOCLES = ['zh-hk', 'zh-tw', 'en'];
    var loc = LOCLES.indexOf(parts[0]) > -1 ? parts.shift() : '';
    var ROOTS = { '': '研究知识库', 'zh-hk': '研究知識庫', 'zh-tw': '研究知識庫', 'en': 'Research library' };
    var MAPS = {
      '': {
        'classics': '古籍导读', 'duipan': '三本对照', 'tools': '在线工具',
        'paipan': '四柱排盘', 'kaoke': '考刻定分', 'liuqin': '六亲覆按',
        'qishu': '取数之法', 'tiaowen-12000': '一万二千条', 'glossary': '术语索引',
        'comparison': '三大体系对比', 'history': '源流与传承', 'masters': '历代批命名家',
        'research-methods': '研究方法', 'accuracy': '为什么叫板上钉钉',
        'getting-started': '上手指引', 'faq': '常见问题', 'price': '价格与授权',
        'tieban': '铁板神数', 'reading-a-report': '命书怎么看', 'guides': '问题指南',
        'huangji-jingshi': '皇极经世', 'yujiao-wendui': '渔樵问对',
        'yichuan-jishi': '伊川击壤集', 'taixuanjing': '太玄经', 'zhouyi': '周易',
        'jingshi-yizhuan': '京氏易传', 'huozhu-lin': '火珠林',
        'yuanhai-ziping': '渊海子平', 'sanming-tonghui': '三命通会',
        'ditiansui': '滴天髓', 'qiongtong-baojian': '穷通宝鉴',
        'siku-shushu': '四库总目·术数类', 'gujin-tushu-jicheng': '古今图书集成'
      },
      'zh-tw': {
        'classics': '古籍導讀', 'duipan': '三本對照', 'tools': '線上工具',
        'paipan': '四柱排盤', 'kaoke': '考刻定分', 'liuqin': '六親覆按',
        'qishu': '取數之法', 'tiaowen-12000': '一萬二千條', 'glossary': '術語索引',
        'comparison': '三大體系對比', 'history': '源流與傳承', 'masters': '歷代批命名家',
        'research-methods': '研究方法', 'accuracy': '為什麼叫板上釘釘',
        'getting-started': '上手指引', 'faq': '常見問題', 'price': '價格與授權',
        'tieban': '鐵板神數', 'reading-a-report': '命書怎麼看', 'guides': '問題指南',
        'huangji-jingshi': '皇極經世', 'yujiao-wendui': '漁樵問對',
        'yichuan-jishi': '伊川擊壤集', 'taixuanjing': '太玄經', 'zhouyi': '周易',
        'jingshi-yizhuan': '京氏易傳', 'huozhu-lin': '火珠林',
        'yuanhai-ziping': '淵海子平', 'sanming-tonghui': '三命通會',
        'ditiansui': '滴天髓', 'qiongtong-baojian': '窮通寶鑑',
        'siku-shushu': '四庫總目·術數類', 'gujin-tushu-jicheng': '古今圖書集成'
      },
      'zh-hk': {
        'classics': '古籍導讀', 'duipan': '三本對照', 'tools': '線上工具',
        'paipan': '四柱排盤', 'kaoke': '考刻定分', 'liuqin': '六親覆按',
        'qishu': '取數之法', 'tiaowen-12000': '一萬二千條', 'glossary': '術語索引',
        'comparison': '三大體系對比', 'history': '源流與傳承', 'masters': '歷代批命名家',
        'research-methods': '研究方法', 'accuracy': '點解叫板上釘釘',
        'getting-started': '上手指引', 'faq': '常見問題', 'price': '價格與授權',
        'tieban': '鐵板神數', 'reading-a-report': '命書點睇', 'guides': '問題指南',
        'huangji-jingshi': '皇極經世', 'yujiao-wendui': '漁樵問對',
        'yichuan-jishi': '伊川擊壤集', 'taixuanjing': '太玄經', 'zhouyi': '周易',
        'jingshi-yizhuan': '京氏易傳', 'huozhu-lin': '火珠林',
        'yuanhai-ziping': '淵海子平', 'sanming-tonghui': '三命通會',
        'ditiansui': '滴天髓', 'qiongtong-baojian': '窮通寶鑑',
        'siku-shushu': '四庫總目·術數類', 'gujin-tushu-jicheng': '古今圖書集成'
      },
      'en': {
        'classics': 'Classics', 'duipan': 'Three-text comparison', 'tools': 'Tools',
        'paipan': 'Four Pillars chart', 'kaoke': 'Kaoke and dingfen', 'liuqin': 'Six relations',
        'qishu': 'Deriving the numbers', 'tiaowen-12000': 'The verse corpus', 'glossary': 'Glossary',
        'comparison': 'System comparison', 'history': 'Lineage', 'masters': 'The masters',
        'research-methods': 'Research methods', 'accuracy': 'Why "nailed to the plate"',
        'getting-started': 'Getting started', 'faq': 'FAQ', 'price': 'Pricing',
        'tieban': 'Tieban Shenshu', 'reading-a-report': 'Reading a report', 'guides': 'Practical guides',
        'huangji-jingshi': 'Huangji Jingshi', 'yujiao-wendui': 'Yujiao Wendui',
        'yichuan-jishi': 'Yichuan Jishi', 'taixuanjing': 'Taixuanjing', 'zhouyi': 'Zhouyi',
        'jingshi-yizhuan': 'Jingshi Yizhuan', 'huozhu-lin': 'Huozhulin',
        'yuanhai-ziping': 'Yuanhai Ziping', 'sanming-tonghui': 'Sanming Tonghui',
        'ditiansui': 'Ditiansui', 'qiongtong-baojian': 'Qiongtong Baojian',
        'siku-shushu': 'Siku Shushu', 'gujin-tushu-jicheng': 'Gujin Tushu Jicheng'
      }
    };
    var MAP = MAPS[loc] || MAPS[''];
    var crumbs = [{"@type":"ListItem","position":1,"name":ROOTS[loc] || ROOTS[''],
                   "item": origin + '/' + (loc ? loc + '/' : '')}];
    var acc = origin + (loc ? '/' + loc : '');
    for (var i = 0; i < parts.length; i++) {
      acc += '/' + parts[i];
      var key = decodeURIComponent(parts[i]);
      var nm = MAP[key] || (i === parts.length - 1 && pageTitle ? pageTitle : key);
      crumbs.push({"@type":"ListItem","position":i+2,"name":nm,"item":acc + "/"});
    }
    var bl = {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":crumbs};
    var s1 = document.createElement('script');
    s1.type = 'application/ld+json';
    s1.textContent = JSON.stringify(bl);
    document.head.appendChild(s1);

    // FAQPage：抓正文里的「常见问题」小节
    var main = document.querySelector('.sl-markdown-content') || document.querySelector('main');
    if (!main) return;
    // 兜底：找页面里所有 h3，只在「常见问题」之后的才算问答
    var all = main.querySelectorAll('h2, h3');
    var qa = [];
    var inFaq = false;
    for (var j = 0; j < all.length; j++) {
      var el = all[j];
      var txt = (el.textContent || '').trim();
      if (el.tagName === 'H2') {
        var low = txt.toLowerCase();
        inFaq = (txt.indexOf('常见问题') > -1 || txt.indexOf('常見問題') > -1
                 || low === 'common questions' || low === 'faq' || low.indexOf('frequently asked') > -1);
        continue;
      }
      if (!inFaq) continue;
      // h3 是问题，后续到下一个 h2/h3 之前是答案
      // 关键：Starlight 把每个标题包在 <div class="sl-heading-wrapper"> 里，标题的
      // nextElementSibling 只是那个「Section titled …」锚点链接，真正的正文在 wrapper 外面。
      // 所以必须从 wrapper 开始向后走，否则抓到的全是锚点文字。
      var q = txt;
      var ans = '';
      var wrap = el.closest ? (el.closest('.sl-heading-wrapper') || el) : el;
      var m2 = wrap.nextElementSibling;
      while (m2) {
        var cls = ' ' + (m2.className || '') + ' ';
        if (cls.indexOf('sl-heading-wrapper') > -1) break;   // 下一节开始
        if (cls.indexOf('sl-anchor-link') > -1) { m2 = m2.nextElementSibling; continue; }
        if (m2.tagName === 'H2' || m2.tagName === 'H3') break;
        ans += (m2.textContent || '').trim() + ' ';
        m2 = m2.nextElementSibling;
      }
      ans = ans.trim();
      if (q && q.length > 3 && ans.length > 15) {
        qa.push({"@type":"Question","name":q,
                 "acceptedAnswer":{"@type":"Answer","text":ans.slice(0,600)}});
      }
    }
    if (qa.length >= 3) {
      var fp = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":qa};
      var s2 = document.createElement('script');
      s2.type = 'application/ld+json';
      s2.textContent = JSON.stringify(fp);
      document.head.appendChild(s2);
    }

    // [SEO-ARTICLE 20261230] 内容型页面补 Article。
    // 为什么：BreadcrumbList 只说明「在哪」，Article 才说明「这是什么、谁写的、何时改的」。
    // 只给 guides/ 与 classics/ 下的叶子页，索引页与工具页不给（否则 Article 与 CollectionPage 语义打架）。
    // 注意：这里不能用正则字面量 —— 本段整体是模板字符串，\/ 会被吃掉转义，正则直接碎裂。
    var rawPath = location.pathname;
    var segs0 = rawPath.split('/').filter(Boolean);
    if (segs0.length > 0 && (segs0[0] === 'zh-hk' || segs0[0] === 'zh-tw' || segs0[0] === 'en')) segs0.shift();
    var isLeaf = segs0.length === 2 && (segs0[0] === 'guides' || segs0[0] === 'classics');
    if (isLeaf) {
      var h1el = main.querySelector('h1');
      var headline = h1el ? (h1el.textContent || '').trim() : pageTitle;
      var md = document.querySelector('meta[name="description"]');
      var desc = md ? (md.getAttribute('content') || '') : '';
      var art = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": origin + location.pathname + '#article',
        "headline": headline.slice(0, 110),
        "url": origin + location.pathname,
        "mainEntityOfPage": {"@type": "WebPage", "@id": origin + location.pathname},
        "inLanguage": (document.documentElement.lang || 'zh-Hans'),
        "isPartOf": {"@id": origin + "/#website"},
        "publisher": {"@id": origin + "/#org"},
        "author": {"@type": "Organization", "name": "铁板神数公开研究社群",
                   "url": origin + "/"}
      };
      if (desc) art.description = desc;
      // document.lastModified 取的是 HTTP Last-Modified，GitHub Pages 上等于部署时间
      if (document.lastModified) {
        var d = new Date(document.lastModified);
        if (!isNaN(d.getTime())) art.dateModified = d.toISOString();
      }
      var s3 = document.createElement('script');
      s3.type = 'application/ld+json';
      s3.textContent = JSON.stringify(art);
      document.head.appendChild(s3);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();`,
        },
        {
          // [DOCS-REPO-LINK] CTA 卡片里的 GitHub 行样式
          tag: 'style',
          content: '.tb-cta-repo{margin:.6rem 0 0;font-size:.82rem;opacity:.78}'
                 + '.tb-cta-repo a{text-decoration:none;border-bottom:1px solid currentColor}'
                 + '.tb-cta-repo a:hover{opacity:1}',
        },
        {
          // [DOCS-CTA-20261215] 全站转化入口：文章读完直达试算/价格。
          // 为什么：Bing 搜索「铁板神数」本站排第 1，但每篇文章 0 个出口，
          // 流量 100% 漏光。这里在正文末尾追加一张卡片，改一处覆盖全部 65 页。
          tag: 'script',
          attrs: { defer: true },
          content: `(function () {
  function init() {
    /* 容器：标准 Starlight 文章 -> 内容面板 -> main -> 自定义应用页兜底。
       /paipan/ 与 /tools/ 是独立应用页（main.pp-wrap / #app），
       不吃 Starlight 模板；全站流量最大的排盘页若没有出口，流量照样漏光。 */
    var main = document.querySelector('.sl-markdown-content') ||
               document.querySelector('main .content-panel') ||
               document.querySelector('main');
    if (main && main.tagName === 'MAIN' &&
        (main.className || '').indexOf('pp-wrap') > -1) {
      main = document.querySelector('#app') || document.body;
    }
    if (!main) main = document.body;
    if (!main || main.querySelector('.tb-cta-card')) return;

    var lang = (document.documentElement.lang || 'zh-CN').toLowerCase();
    var txt;
    if (lang.indexOf('en') === 0) {
      txt = {
        lead: 'Want the full folio, calibrated to your own birth moment?',
        a: 'Choose a volume', b: 'How the chart works', c: 'Sample folio',
        repo: 'Source & citations on GitHub'
      };
    } else if (lang.indexOf('hk') > -1 || lang.indexOf('tw') > -1 || lang.indexOf('hant') > -1) {
      txt = {
        lead: '想用自己生辰走一次考時定刻？先看排盤方法，條文對得上再結緣。',
        a: '看三檔結緣價', b: '排盤怎麼做', c: '命書樣卷',
        repo: '出處與考據在 GitHub'
      };
    } else {
      txt = {
        lead: '想用自己生辰走一次考刻定分？先看排盘方法，条文对得上再请正式命书。',
        a: '看三档价格', b: '排盘怎么做', c: '命书样卷',
        repo: '出处与考据在 GitHub'
      };
    }

    var U = 'https://tiebanshenshuapp.com';
    var q = '?utm_source=docs&utm_medium=article_cta&utm_campaign=tieban_community';
    var d = document.createElement('div');
    d.className = 'tb-cta-card';
    /* 注意：/trial 已被 301 到 /products（OWNER 取消免费试算）。
       所以第一颗按钮直接指 /products，文案也用「请卷」而不再说「免费试算」,
       否则文案与落地页不符，点进去的人会觉得被骗。 */
    d.innerHTML =
      '<p class="tb-cta-lead">' + txt.lead + '</p>' +
      '<p class="tb-cta-btns">' +
        '<a class="tb-cta-b" href="' + U + '/products' + q + '">' + txt.a + '</a>' +
        '<a class="tb-cta-b tb-cta-2" href="' + U + '/paipan' + q + '">' + txt.b + '</a>' +
        '<a class="tb-cta-b tb-cta-2" href="' + U + '/sample-book' + q + '">' + txt.c + '</a>' +
      '</p>' +
      '<p class="tb-cta-repo">' +
        '<a href="https://github.com/tiebanshenshuapp-bot/tiebanshenshu' +
           '?utm_source=docs&utm_medium=article_cta&utm_campaign=repo_star">' +
           '<svg height="14" width="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" ' +
             'style="vertical-align:-2px;margin-right:4px">' +
             '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 ' +
             '0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 ' +
             '1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 ' +
             '0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 ' +
             '2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 ' +
             '3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>' +
           '</svg>' + txt.repo + '</a>' +
      '</p>';
    main.appendChild(d);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();`,
        },
        {
          tag: 'meta',
          attrs: { name: 'author', content: 'Tieban Shenshu Community' },
        },
        // 社交分享预览图。没有这张图时，任何人把链接贴到微信 / X / Discord
        // 都是一张白卡，点击率断崖式下跌。
        { tag: 'meta', attrs: { property: 'og:image', content: SITE + '/brand/social-preview.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1280' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '640' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: '铁板神数公开研究知识库' } },
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
        { tag: 'meta', attrs: { property: 'og:site_name', content: '铁板神数 · 公开研究知识库' } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'zh_CN' } },
        { tag: 'meta', attrs: { property: 'og:locale:alternate', content: 'zh_HK' } },
        { tag: 'meta', attrs: { property: 'og:locale:alternate', content: 'zh_TW' } },
        { tag: 'meta', attrs: { property: 'og:locale:alternate', content: 'en_US' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: SITE + '/brand/social-preview.png' } },
        // JSON-LD：不是为了富摘要，是为了让 ChatGPT / Perplexity 这类
        // AI 抓取时能读到结构化的「这是什么站、谁做的、有多少内容」。
        // 本站核心卖点是「证据层级」，这正是 AI 最需要又最缺的信息。
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify(ORG_JSON_LD),
        },
        {
          // Pagefind 首次搜索要现场下载 215KB（含 55KB WASM）并编译，
          // 跨境网络下用户要等约 3.5 秒才看到结果。空闲时提前预热。
          tag: 'script',
          attrs: { 'data-pagefind-preload': 'true' },
          content: `(function () {
  var B = '/pagefind/';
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
