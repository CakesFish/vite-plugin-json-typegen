import { defineConfig } from 'vite';

// 使用 require 和类型断言来避免 ESM/CommonJS 冲突
const jsonTypegen = require('../dist/index').default;

export default defineConfig({
  plugins: [
    // 🎯 批量配置方式 - 推荐使用
    jsonTypegen({
      sources: [
        {
          source: './data/user.json',
          output: './src/types/user.d.ts',
          typeName: 'User'
        },
        {
          source: './data/products.json',
          output: './src/types/products.d.ts',
          typeName: 'Products'
        },
        {
          source: 'https://jsonplaceholder.typicode.com/users/1',
          output: './src/types/remote-user.d.ts',
          typeName: 'RemoteUser'
        }
      ],
      watch: true
    }) as any // 类型断言避免类型检查错误
  ]
});
