import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      titleEn: z.string().optional(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      // Chủ đề (category) — 1 bài chỉ thuộc 1 chủ đề, tự điền tay. Không điền thì
      // bài sẽ không xuất hiện trong trang Chủ đề/Categories.
      category: z.string().optional(),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      descriptionEn: z.string().optional(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const EBOOKS_PATH = "src/content/ebooks";

const ebooks = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${EBOOKS_PATH}` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      author: z.string().optional(),
      // description = bản tiếng Việt (mặc định). descriptionEn = bản tiếng Anh,
      // hiện khi xem ở /en/ebooks; nếu không có thì fallback dùng description.
      description: z.string().optional(),
      descriptionEn: z.string().optional(),
      // Đặt file ảnh bìa (vd. cover.jpg) cùng thư mục với index.md, hoặc dùng URL ngoài.
      cover: image().or(z.string()).optional(),
      // Để trống lúc mới thêm sách, điền link sau khi có.
      link: z.string().optional(),
      // Đặt true nếu sách KHÔNG thể chia sẻ link công khai (rủi ro bị nhà xuất
      // bản kiện bản quyền). Khi đó card sẽ ẩn nút link, thay bằng nút "Liên hệ
      // để nhận sách" (mailto tới social "mail" trong astro-paper.config.ts).
      // `link` lúc này có thể để trống hoặc dùng làm ghi chú riêng, không hiện ra ngoài.
      restricted: z.boolean().optional(),
      category: z.string().optional(),
      order: z.number().optional(),
      draft: z.boolean().optional(),
      lang: z.string().optional(),
    }),
});

export const RESOURCES_PATH = "src/content/resources";

const resources = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${RESOURCES_PATH}` }),
  schema: z.object({
    title: z.string(),
    url: z.string(),
    type: z.string(),
    source: z.string().optional(),
    description: z.string().optional(),
    descriptionEn: z.string().optional(),
    thumbnail: z.string().optional(),
    date: z.coerce.date().optional(),
    order: z.number().optional(),
    draft: z.boolean().optional(),
  }),
});

export const SURVEYS_PATH = "src/content/surveys";

const surveys = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${SURVEYS_PATH}` }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).optional(),
    year: z.number().optional(),
    venue: z.string().optional(),
    url: z.string(),
    topic: z.string(),
    order: z.number().optional(),
    note: z.string(),
    noteEn: z.string().optional(),
    // Marks the one to read first in its topic.
    start: z.boolean().optional(),
    // Node id on the research graph, or curriculum domain that lists it.
    graphId: z.string().optional(),
    domain: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

export const VIDEOS_PATH = "src/content/videos";

const videos = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${VIDEOS_PATH}` }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    // YouTube: dán link (watch / youtu.be / shorts / embed) hoặc chỉ video ID.
    youtube: z.string().optional(),
    // Video tự host: đường dẫn trong public/ (vd. "/videos/rl-il-bc.mp4") hoặc URL ngoài.
    // Dùng khi không có `youtube`.
    src: z.string().optional(),
    // Ảnh poster/thumbnail (tùy chọn). YouTube sẽ tự lấy thumbnail nếu bỏ trống.
    thumbnail: z.string().optional(),
    description: z.string().optional(),
    descriptionEn: z.string().optional(),
    date: z.coerce.date().optional(),
    order: z.number().optional(),
    draft: z.boolean().optional(),
    // Tên các playlist YouTube (bắt đầu bằng "RL") chứa video này — chủ đề của video.
    // Do scripts/sync-videos.mjs tự ghi đè mỗi lần đồng bộ, đừng sửa tay.
    playlists: z.array(z.string()).default([]),
    // true = file do script tạo; script được phép ẩn (draft) nếu video rời khỏi mọi playlist RL.
    synced: z.boolean().optional(),
  }),
});

export const RESEARCH_PATH = "src/content/research";

const research = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${RESEARCH_PATH}` }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).optional(),
    year: z.number().optional(),
    venue: z.string().optional(),
    abstract: z.string().optional(),
    arxiv: z.string().optional(),
    draft: z.boolean().optional(),
    // ── Graph fields ──────────────────────────────────────────────────────
    // Short label shown on the graph node (defaults to title if omitted).
    graphLabel: z.string().optional(),
    // 1–2 sentence blurb for tooltip / relationship panel.
    graphDescription: z.string().optional(),
    // Outgoing edges declared by this paper.
    graphEdges: z
      .array(z.object({ target: z.string(), label: z.string() }))
      .optional(),
    // Domain papers live only in a Curriculum Map, not the central Core-RL
    // graph. Set true to keep the detail page (research/[slug]) but exclude
    // the node + its edges from the central graph (avoids the sparse-star bloat).
    graphExclude: z.boolean().optional(),
  }),
});

export const CURRICULUM_PATH = "src/content/curriculum";

// Domain index files: one per curriculum folder (*/index.md).
const curriculum = defineCollection({
  loader: glob({ pattern: "*/index.md", base: `./${CURRICULUM_PATH}` }),
  schema: z.object({
    domain: z.string(),
    description: z.string(),
    descriptionEn: z.string().optional(),
    order: z.number().optional(),
    draft: z.boolean().optional(),
    stages: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        labelEn: z.string().optional(),
        items: z.array(
          z.object({
            ref: z.string(),
            after: z.array(z.string()).optional(),
          })
        ),
      })
    ),
  }),
});

// Domain-specific papers that live inside a curriculum folder, not in the
// central Core-RL graph. id = "<domain>/papers/<slug>" (Astro uses the
// path relative to the collection base as the id).
const curriculumPaper = defineCollection({
  loader: glob({
    pattern: "*/papers/*.{md,mdx}",
    base: `./${CURRICULUM_PATH}`,
  }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).optional(),
    year: z.number().optional(),
    venue: z.string().optional(),
    arxiv: z.string().optional(),
    abstract: z.string().optional(),
    graphLabel: z.string().optional(),
    graphDescription: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

export const OTHER_TOPICS_PATH = "src/content/other-topics";

// Other research topics: same shape as curriculum domain index files.
const otherTopics = defineCollection({
  loader: glob({ pattern: "*/index.md", base: `./${OTHER_TOPICS_PATH}` }),
  schema: z.object({
    domain: z.string(),
    description: z.string(),
    descriptionEn: z.string().optional(),
    order: z.number().optional(),
    draft: z.boolean().optional(),
    stages: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
          labelEn: z.string().optional(),
          items: z.array(
            z.object({
              ref: z.string(),
              after: z.array(z.string()).optional(),
            })
          ),
        })
      )
      .default([]),
  }),
});

// Domain-specific papers for other-topics folders — same shape as curriculumPaper.
const otherTopicsPaper = defineCollection({
  loader: glob({
    pattern: "*/papers/*.{md,mdx}",
    base: `./${OTHER_TOPICS_PATH}`,
  }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).optional(),
    year: z.number().optional(),
    venue: z.string().optional(),
    arxiv: z.string().optional(),
    abstract: z.string().optional(),
    graphLabel: z.string().optional(),
    graphDescription: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

// English body sidecar files: <slug>/_en.md  (underscore prefix excluded from `posts` glob).
// ID format: "<slug>/_en"
const postsEn = defineCollection({
  loader: glob({ pattern: "**/_en.{md,mdx}", base: `./src/content/posts` }),
  schema: z.unknown(),
});

export const collections = {
  posts,
  pages,
  ebooks,
  resources,
  videos,
  research,
  surveys,
  curriculum,
  curriculumPaper,
  otherTopics,
  otherTopicsPaper,
  postsEn,
};
