import type { Plugin } from 'vite';
import { promises as fs } from 'fs';
import { resolve, dirname, extname, basename } from 'path';
import { generateTypeDefinition } from './typeGenerator.js';
import { downloadJsonFile } from './downloader.js';

/**
 * 单个 JSON 文件的配置选项
 */
export interface JsonFileConfig {
  /**
   * JSON 文件的源地址，可以是本地路径或远程 URL
   */
  source: string;

  /**
   * 生成的 .d.ts 文件的输出路径
   */
  output: string;

  /**
   * 生成的类型名称，默认为文件名
   */
  typeName?: string;
}

/**
 * 插件配置选项（批量配置）
 */
export interface JsonTypegenOptions {
  /**
   * JSON 文件配置数组
   */
  sources: JsonFileConfig[];

  /**
   * 是否在开发模式下监听文件变化，默认为 true
   */
  watch?: boolean;
}

/**
 * 插件配置选项（单个文件配置，向后兼容）
 */
export interface JsonTypegenSingleOptions extends JsonFileConfig {
  /**
   * 是否在开发模式下监听文件变化，默认为 true
   */
  watch?: boolean;
}

// 函数重载声明
export default function jsonTypegen(options: JsonTypegenOptions): Plugin;
export default function jsonTypegen(options: JsonTypegenSingleOptions): Plugin;

// 函数实现
export default function jsonTypegen(options: JsonTypegenOptions | JsonTypegenSingleOptions): Plugin {
  // 检查是否为单个文件配置（向后兼容）
  const isSingleConfig = 'source' in options;

  let sources: JsonFileConfig[];
  let watch: boolean;

  if (isSingleConfig) {
    // 单个文件配置转换为数组格式
    const singleOptions = options as JsonTypegenSingleOptions;
    sources = [{
      source: singleOptions.source,
      output: singleOptions.output,
      typeName: singleOptions.typeName
    }];
    watch = singleOptions.watch ?? true;
  } else {
    // 批量配置
    const batchOptions = options as JsonTypegenOptions;
    sources = batchOptions.sources;
    watch = batchOptions.watch ?? true;
  }

  return {
    name: 'vite-plugin-json-typegen',

    async buildStart() {
      await generateAllTypes();
    },

    async handleHotUpdate(ctx) {
      if (watch) {
        // 检查是否有任何源文件被修改
        for (const config of sources) {
          if (isLocalFile(config.source)) {
            const sourcePath = resolve(process.cwd(), config.source);
            if (ctx.file === sourcePath) {
              await generateTypesForConfig(config);
              console.log(`[json-typegen] Types regenerated for ${config.source}`);
              break;
            }
          }
        }
      }
    },

    async configureServer(server) {
      if (watch) {
        // 为所有本地文件添加监听
        for (const config of sources) {
          if (isLocalFile(config.source)) {
            const sourcePath = resolve(process.cwd(), config.source);
            server.watcher.add(sourcePath);
          }
        }
      }
    }
  };

  async function generateAllTypes() {
    for (const config of sources) {
      await generateTypesForConfig(config);
    }
  }

  async function generateTypesForConfig(config: JsonFileConfig) {
    try {
      let jsonContent: any;
      let actualTypeName = config.typeName;

      if (isLocalFile(config.source)) {
        // 处理本地文件
        const sourcePath = resolve(process.cwd(), config.source);
        const content = await fs.readFile(sourcePath, 'utf-8');
        jsonContent = JSON.parse(content);

        if (!actualTypeName) {
          actualTypeName = getTypeNameFromPath(sourcePath);
        }
      } else {
        // 处理远程文件
        const downloadedContent = await downloadJsonFile(config.source);
        jsonContent = JSON.parse(downloadedContent);

        if (!actualTypeName) {
          actualTypeName = getTypeNameFromUrl(config.source);
        }
      }

      // 生成简单的类型定义
      const typeDefinition = generateTypeDefinition(jsonContent, actualTypeName);

      // 确保输出目录存在
      const outputPath = resolve(process.cwd(), config.output);
      await fs.mkdir(dirname(outputPath), { recursive: true });

      // 写入类型定义文件
      await fs.writeFile(outputPath, typeDefinition, 'utf-8');

      console.log(`[json-typegen] Generated types: ${config.output}`);
    } catch (error) {
      console.error(`[json-typegen] Error generating types for ${config.source}:`, error);
    }
  }
}

function isLocalFile(path: string): boolean {
  return !path.startsWith('http://') && !path.startsWith('https://');
}

function getTypeNameFromPath(filePath: string): string {
  const name = basename(filePath, extname(filePath));
  return toPascalCase(name);
}

function getTypeNameFromUrl(url: string): string {
  const urlObj = new URL(url);
  const pathname = urlObj.pathname;
  const name = basename(pathname, extname(pathname));
  return toPascalCase(name);
}

function toPascalCase(str: string): string {
  return str
    .replace(/[-_\s]+(.)?/g, (_, char) => char ? char.toUpperCase() : '')
    .replace(/^(.)/, (char) => char.toUpperCase());
}
