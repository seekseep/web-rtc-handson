/**
 * リポジトリ内の主要ディレクトリを一元管理するモジュール。
 * scripts 配下の各スクリプトはここを参照してパスを組み立てる。
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * 教材ソース (README.md / sections/) のルート = リポジトリルート
 * (site/scripts/libs から 3 つ上)。ファイル走査・glob はこの ROOT 基準。
 */
export const ROOT = path.resolve(__dirname, '..', '..', '..');
/** Astro アプリのディレクトリ (site/)。 */
export const SITE_DIR = path.join(ROOT, 'site');

/**
 * リポジトリルートから ROOT までの POSIX 相対パス。ROOT がリポジトリルートなので空。
 */
export const REPO_SUBDIR = '';

export const DOCS_DIR = path.join(SITE_DIR, 'src', 'content', 'docs');
export const PUBLIC_DIR = path.join(SITE_DIR, 'public');
export const DOWNLOADS_DIR = path.join(PUBLIC_DIR, 'downloads');
