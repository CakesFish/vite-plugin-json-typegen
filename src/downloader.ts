/**
 * 从远程 URL 下载 JSON 文件内容
 */
export async function downloadJsonFile(url: string): Promise<string> {
  try {
    console.log(`[json-typegen] Downloading JSON from: ${url}`);

    // 动态导入 node-fetch
    const { default: fetch } = await import('node-fetch');
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const contentType = response.headers.get('content-type');
    if (contentType && !contentType.includes('application/json') && !contentType.includes('text/plain')) {
      console.warn(`[json-typegen] Warning: Content-Type is ${contentType}, expected JSON`);
    }
    
    const content = await response.text();
    
    // 验证内容是否为有效的 JSON
    try {
      JSON.parse(content);
    } catch (parseError) {
      throw new Error(`Downloaded content is not valid JSON: ${parseError}`);
    }
    
    console.log(`[json-typegen] Successfully downloaded JSON (${content.length} characters)`);
    return content;
    
  } catch (error) {
    console.error(`[json-typegen] Failed to download JSON from ${url}:`, error);
    throw error;
  }
}

/**
 * 检查 URL 是否有效
 */
export function isValidUrl(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

/**
 * 检查是否为支持的远程协议
 */
export function isSupportedRemoteUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}
