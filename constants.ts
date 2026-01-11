
import { SiteTypeOption, PageRangeOption, FunctionalFeature, AdditionalOption, DeadlineType } from './types';

export const SITE_TYPES: SiteTypeOption[] = [
  { id: 'corporate', label: 'コーポレートサイト', description: '会社紹介、サービス案内などの一般的な企業サイト。', basePrice: 250000 },
  { id: 'service', label: 'サービスサイト', description: '特定の製品やサービスに特化したプロモーション・紹介サイト。', basePrice: 200000 },
  { id: 'lp', label: 'ランディングページ', description: '1ページ完結型の広告・販売用特化ページ。', basePrice: 150000 },
  { id: 'ec', label: 'ECサイト', description: '商品販売、カート機能、決済機能を備えたオンラインショップ。', basePrice: 400000 },
  { id: 'portal', label: 'ポータルサイト', description: '情報検索、記事配信、多機能なコンテンツサイト。', basePrice: 500000 },
  { id: 'matching', label: 'マッチングサイト', description: '会員間での取引、チャット、予約管理などが必要なシステム。', basePrice: 600000 },
];

export const PAGE_RANGES: PageRangeOption[] = [
  { id: '1-3', label: '1～3ページ', avgPages: 2, isRange: false },
  { id: '4-9', label: '4～9ページ', avgPages: 7, isRange: false },
  { id: '10-19', label: '10～19ページ', avgPages: 15, isRange: false },
  { id: '20-50', label: '20～50ページ', avgPages: 35, isRange: false },
  { id: '50+', label: '50ページ以上', avgPages: 60, isRange: true },
  { id: 'undecided', label: '未定', avgPages: 10, isRange: true },
];

export const CORE_PRICES = {
  TOP_PAGE: 25000,
  SUB_PAGE: 15000,
  CMS: 50000,
  MOBILE: 30000, // 追加費用（基本は込みだが、非対応の場合の減額想定用）
  PHOTO: 50000,
};

export const FUNCTIONAL_FEATURES: FunctionalFeature[] = [
  { id: 'contact', label: 'お問い合わせフォーム', description: '標準的なメール送信フォーム。自動返信付き。', price: 30000 },
  { id: 'search', label: 'サイト内検索', description: 'キーワードからコンテンツを検索する機能。', price: 50000 },
  { id: 'member', label: '会員登録・ログイン', description: 'マイページ、ログイン情報の管理機能。', price: 100000 },
  { id: 'payment', label: '決済機能', description: 'クレジットカード等のオンライン決済。', price: 150000 },
  { id: 'reservation', label: '予約システム', description: 'カレンダーからの予約受付・管理機能。', price: 150000 },
];

export const ADDITIONAL_OPTIONS: AdditionalOption[] = [
  { id: 'logo', label: 'ロゴ制作', description: 'ブランドイメージに合わせたロゴデザイン。', price: 50000 },
  { id: 'writing', label: '原稿・コピー作成', description: 'プロのライターによる取材と執筆代行。', price: 80000 },
  { id: 'multilingual', label: '多言語対応', description: '英語など他言語版の制作（翻訳費別）。', price: 100000 },
  { id: 'seo', label: '内部SEO対策', description: '検索エンジン最適化のためのタグ調整や構成案。', price: 50000 },
  { id: 'ads', label: '広告運用サポート', description: 'リスティング広告などの設定・代行（初期費用）。', price: 50000 },
];

export const DEADLINES: { id: DeadlineType; label: string; multiplier: number }[] = [
  { id: 'standard', label: '標準（2～3ヶ月）', multiplier: 1.0 },
  { id: 'urgent', label: '特急（1ヶ月以内）', multiplier: 1.3 },
  { id: 'super-urgent', label: '超特急（2週間以内）', multiplier: 1.5 },
];
