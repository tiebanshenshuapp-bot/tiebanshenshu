// Starlight 内容集合定义（Astro 5+ 必需）
import { defineCollection } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // [STARLIGHT-I18N-ZHHK 20261230]
  // Starlight 只随包提供 zh-CN / zh-TW 的 UI 字符串，没有 zh-HK。
  // 站点声明了 zh-hk locale 之后，港版页面的「上一页 / 下一页 / 本页内容 / 搜索」
  // 会整体回落到 zh-CN，简体字混进繁体页里。
  // 这里注册 i18n 集合，用 src/content/i18n/zh-HK.json 覆盖那一份。
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};