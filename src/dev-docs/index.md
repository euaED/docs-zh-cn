---
page: true
title: 开发者文档 (自动生成)
---

欢迎！这里汇总本仓库公开 API、函数与组件的自动化文档，并提供使用示例。

- API 文档在 `src/dev-docs/api`
- 组件文档在 `src/dev-docs/components`

## 快速开始

```bash
pnpm run docs
```

生成后可在本地通过 VitePress 站点浏览。

## 示例

### 使用 `generateUTMUrl`

```ts
import { generateUTMUrl } from '@/developers/components/utils'

const url = generateUTMUrl('https://example.com', '/developers/profile')
// https://example.com?utm_source=partnership&utm_medium=vuejs&utm_campaign=developers-profile
```

### 使用 `truncateTextFromArray`

```ts
import { truncateTextFromArray } from '@/developers/components/utils'

const text = truncateTextFromArray(['Vue', 'is', 'great'], 6)
// 'Vue is...'
```

### 组件文档入口

组件的 Props、Slots、Emits 与暴露方法在对应的 `.md` 文件中，例如：
- `src/dev-docs/components/src/about/team/TeamMember.md`
- `src/dev-docs/components/src/ecosystem/themes/ThemeProduct.md`