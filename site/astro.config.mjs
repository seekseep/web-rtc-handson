import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import handsonKit from 'handson-kit';

const repoUrl = 'https://github.com/seekseep/web-rtc-handson';

export default defineConfig({
  site: 'https://seekseep.github.io',
  base: '/web-rtc-handson',
  trailingSlash: 'always',
  integrations: [
    starlight({
      plugins: [
        handsonKit({
          repo: repoUrl,
          zipRoot: 'app',
          // handsondo.dev にも同じ教材があるので、検索エンジンにはそちらを本物と伝える
          canonicalSite: 'https://handsondo.dev',
        }),
      ],
      title: 'リアルタイムお絵かきハンズオン',
      description:
        'PeerJS でブラウザ同士を直接つなぎ、2 つの端末でいっしょに絵を描くツールを作る',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      sidebar: [
        { label: 'はじめに', link: '/' },
        // 章 = セクション。各章配下の節（レクチャー）は autogenerate が NN- 順に並べる。
        {
          label: '01. 準備',
          items: [{ autogenerate: { directory: '01-introduction' } }],
        },
        {
          label: '02. 簡単なリアルタイム通信',
          items: [{ autogenerate: { directory: '02-connect' } }],
        },
        {
          label: '03. リアルタイム通信の仕組み',
          items: [{ autogenerate: { directory: '03-how-it-works' } }],
        },
        {
          label: '04. お絵描きアプリを作る',
          items: [{ autogenerate: { directory: '04-drawing' } }],
        },
        {
          label: '05. アプリの設計',
          items: [{ autogenerate: { directory: '05-design' } }],
        },
        {
          label: '06. 付録',
          items: [{ autogenerate: { directory: '06-extra' } }],
        },
      ],
    }),
  ],
});
