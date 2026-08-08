// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	// 站点部署在 Cloudflare Workers，canonical / sitemap 指向自定义域名
	site: 'https://rd.leolee0812.site',
	integrations: [
		starlight({
			title: '反应扩散 · 一个公式长出自然界的花纹',
			// 全站中文，用 root 语言覆盖默认英文
			defaultLocale: 'root',
			locales: {
				root: { label: '简体中文', lang: 'zh-CN' },
			},
			description: '在浏览器里实时跑 Gray-Scott 反应扩散模型，两个滑块长出珊瑚纹、斑马纹、迷宫纹',
			social: [
				{ icon: 'github', label: 'GitHub 原仓库', href: 'https://github.com/keijiro/RDSystem' },
			],
			customCss: ['./src/styles/custom.css'],
			// Cloudflare Web Analytics：手动注入 beacon，统计数据进 CF 后台
			// token 用 leolee0812.site zone 的 site_token（不是后台展示的 site tag）
			head: [
				{
					tag: 'script',
					attrs: {
						defer: true,
						src: 'https://static.cloudflareinsights.com/beacon.min.js',
						'data-cf-beacon': '{"token": "48701f7045fb436d9e1a677adce6b2e6"}',
					},
				},
			],
			// 正文以二级标题分节，目录只抓 h2/h3
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			// 侧边栏按内容实际结构填写
			sidebar: [
				{ label: '← 回实时演化画布', link: '/' },
				{ label: '原理与参数手册', slug: 'guide' },
			],
		}),
	],
});
