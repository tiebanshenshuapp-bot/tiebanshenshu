// 知识库对外数据源：/feed.json
//
// 目的：让官网首页能实时读取本知识库的最新内容，做到「网站里有仓库」。
// 官网读这个 JSON 渲染卡片，仓库一更新、官网当天就变 —— 不需要人工同步。
//
// 只输出公开字段（标题 / 描述 / 路径 / 更新分组），不含任何正文或内部信息。

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://docs.tiebanshenshuapp.com';

// 各语言版本的 URL 前缀
const PREFIX: Record<string, string> = {
  root: '',
  'zh-hk': 'zh-hk/',
  'zh-tw': 'zh-tw/',
  en: 'en/',
};

// 侧边栏顺序即阅读顺序，用它决定「推荐先读哪几篇」
const ORDER = [
  'index',
  'getting-started',
  'glossary',
  'how-to-calculate',
  'kaoke',
  'liuqin',
  'qishu',
  'tiaowen-12000',
  'reading-a-report',
  'accuracy',
  'history',
  'huangji-jingshi',
  'comparison',
  'research-methods',
  'faq',
];

export const GET: APIRoute = async () => {
  const entries = await getCollection('docs');

  // 只看简体根 locale（其余语言是同一批内容的本地化版本）
  const root = entries.filter((e) => !e.id.includes('/'));

  const articles = root
    .map((e) => {
      const slug = e.id.replace(/\.mdx?$/, '');
      const url = slug === 'index' ? `${SITE}/` : `${SITE}/${slug}/`;
      return {
        slug,
        title: e.data.title ?? '',
        description: e.data.description ?? '',
        url,
        // 用文件修改时间做排序依据，构建时可读
        updated: e.data.lastUpdated
          ? new Date(e.data.lastUpdated).toISOString().slice(0, 10)
          : null,
        order: ORDER.indexOf(slug) === -1 ? 999 : ORDER.indexOf(slug),
      };
    })
    .sort((a, b) => a.order - b.order);

  const payload = {
    name: '铁板神数 · 公开研究知识库',
    site: SITE,
    generated: new Date().toISOString().slice(0, 10),
    counts: {
      topics: root.length,
      languages: 4,
      pages: entries.length,
      tools: 7,
    },
    articles: articles.map(({ order, ...rest }) => rest),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      // 允许官网跨域读取（都是自有域名，但显式声明更稳妥）
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=1800',
    },
  });
};