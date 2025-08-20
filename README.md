# vite-plugin-json-typegen

[English](#english) | [中文](#中文)

---

## English

A Vite plugin that automatically generates TypeScript type definitions from JSON files.

### What it does

This plugin reads your JSON files (local or remote) and automatically generates TypeScript type definitions, so you get full type safety and IntelliSense when working with JSON data.

### Installation

```bash
npm install vite-plugin-json-typegen --save-dev
```

### Basic Usage

Add to your `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import jsonTypegen from 'vite-plugin-json-typegen';

export default defineConfig({
  plugins: [
    jsonTypegen({
      sources: [
        {
          source: './data/user.json',        // JSON file path or URL
          output: './src/types/user.d.ts',   // Output type file
          typeName: 'User'                   // Type name
        }
      ]
    })
  ]
});
```

### Use the generated types

```typescript
import userData from './data/user.json';
import type { User } from './types/user';

const user = userData as User;
console.log(user.name); // Full TypeScript support!
```

### Multiple files

```typescript
jsonTypegen({
  sources: [
    { source: './data/user.json', output: './types/user.d.ts', typeName: 'User' },
    { source: './data/products.json', output: './types/products.d.ts', typeName: 'Products' },
    { source: 'https://api.example.com/data.json', output: './types/api.d.ts', typeName: 'ApiData' }
  ]
})
```

### Example

**Input JSON:**
```json
{
  "id": 1,
  "name": "John",
  "tags": ["developer", "typescript"]
}
```

**Generated TypeScript:**
```typescript
export interface User {
  id: number;
  name: string;
  tags: string[];
}
```

---

## 中文

一个自动从 JSON 文件生成 TypeScript 类型定义的 Vite 插件。

### 主要功能

这个插件读取你的 JSON 文件（本地或远程），自动生成 TypeScript 类型定义，让你在使用 JSON 数据时获得完整的类型安全和智能提示。

### 安装

```bash
npm install vite-plugin-json-typegen --save-dev
```

### 基本使用

在 `vite.config.ts` 中添加：

```typescript
import { defineConfig } from 'vite';
import jsonTypegen from 'vite-plugin-json-typegen';

export default defineConfig({
  plugins: [
    jsonTypegen({
      sources: [
        {
          source: './data/user.json',        // JSON 文件路径或 URL
          output: './src/types/user.d.ts',   // 输出类型文件
          typeName: 'User'                   // 类型名称
        }
      ]
    })
  ]
});
```

### 使用生成的类型

```typescript
import userData from './data/user.json';
import type { User } from './types/user';

const user = userData as User;
console.log(user.name); // 完整的 TypeScript 支持！
```

### 多个文件

```typescript
jsonTypegen({
  sources: [
    { source: './data/user.json', output: './types/user.d.ts', typeName: 'User' },
    { source: './data/products.json', output: './types/products.d.ts', typeName: 'Products' },
    { source: 'https://api.example.com/data.json', output: './types/api.d.ts', typeName: 'ApiData' }
  ]
})
```

### 示例

**输入 JSON:**
```json
{
  "id": 1,
  "name": "张三",
  "tags": ["开发者", "typescript"]
}
```

**生成的 TypeScript:**
```typescript
export interface User {
  id: number;
  name: string;
  tags: string[];
}
```

## License

MIT
