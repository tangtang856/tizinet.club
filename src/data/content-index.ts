import { BLOG_ARTICLES, BlogArticle, GUIDES, GuideItem } from "./articles";
import { BLOG_BATCH_1 } from "./blog-batch-1";
import { BLOG_BATCH_2 } from "./blog-batch-2";
import { BLOG_BATCH_3 } from "./blog-batch-3";
import { BLOG_BATCH_4 } from "./blog-batch-4";
import { EXTRA_GUIDES } from "./guides-extra";

export const ALL_GUIDES: GuideItem[] = [...GUIDES, ...EXTRA_GUIDES];

export const ALL_BLOG_ARTICLES: BlogArticle[] = [
  ...BLOG_ARTICLES,
  ...BLOG_BATCH_1,
  ...BLOG_BATCH_2,
  ...BLOG_BATCH_3,
  ...BLOG_BATCH_4
];
