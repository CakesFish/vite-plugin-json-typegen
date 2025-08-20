/**
 * 根据 JSON 对象生成 TypeScript 类型定义
 */
export function generateTypeDefinition(jsonData: any, typeName: string): string {
  const typeDefinition = generateTypeFromValue(jsonData, typeName);

  return `// Auto-generated type definitions
// Generated at: ${new Date().toISOString()}

${typeDefinition}

export default ${typeName};
`;
}



/**
 * 根据值的类型生成对应的 TypeScript 类型
 */
function generateTypeFromValue(value: any, typeName: string): string {
  if (value === null) {
    return `export type ${typeName} = null;`;
  }
  
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return `export type ${typeName} = any[];`;
    }

    // 检查数组元素是否都是对象且结构相似
    const firstElement = value[0];
    if (typeof firstElement === 'object' && firstElement !== null && !Array.isArray(firstElement)) {
      const elementTypeName = `${typeName}Item`;
      const nestedType = generateInterfaceFromObject(firstElement, elementTypeName);
      return `${nestedType}\n\nexport type ${typeName} = ${elementTypeName}[];`;
    }

    // 分析数组中元素的类型
    const elementTypes = new Set<string>();
    value.forEach(item => {
      elementTypes.add(getTypeString(item));
    });

    const unionType = Array.from(elementTypes).join(' | ');
    return `export type ${typeName} = (${unionType})[];`;
  }
  
  if (typeof value === 'object') {
    return generateInterfaceFromObject(value, typeName);
  }
  
  const typeString = getTypeString(value);
  return `export type ${typeName} = ${typeString};`;
}

/**
 * 从对象生成接口定义
 */
function generateInterfaceFromObject(obj: Record<string, any>, interfaceName: string): string {
  const properties: string[] = [];
  const nestedTypes: string[] = [];
  
  for (const [key, value] of Object.entries(obj)) {
    const { typeString, nestedType } = getPropertyType(value, key, interfaceName);
    
    if (nestedType) {
      nestedTypes.push(nestedType);
    }
    
    properties.push(`  ${key}: ${typeString};`);
  }
  
  const interfaceDefinition = `export interface ${interfaceName} {
${properties.join('\n')}
}`;

  if (nestedTypes.length > 0) {
    return nestedTypes.join('\n\n') + '\n\n' + interfaceDefinition;
  }
  
  return interfaceDefinition;
}

/**
 * 获取属性的类型字符串和可能的嵌套类型定义
 */
function getPropertyType(value: any, propertyName: string, parentTypeName: string): {
  typeString: string;
  nestedType?: string;
} {
  if (value === null) {
    return { typeString: 'null' };
  }
  
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return { typeString: 'any[]' };
    }
    
    // 检查数组元素是否都是对象且结构相似
    const firstElement = value[0];
    if (typeof firstElement === 'object' && firstElement !== null && !Array.isArray(firstElement)) {
      const elementTypeName = `${parentTypeName}${capitalize(propertyName)}Item`;
      const nestedType = generateInterfaceFromObject(firstElement, elementTypeName);
      return {
        typeString: `${elementTypeName}[]`,
        nestedType
      };
    }
    
    // 分析数组中元素的类型
    const elementTypes = new Set<string>();
    value.forEach(item => {
      elementTypes.add(getTypeString(item));
    });
    
    const unionType = Array.from(elementTypes).join(' | ');
    return { typeString: `(${unionType})[]` };
  }
  
  if (typeof value === 'object') {
    const nestedTypeName = `${parentTypeName}${capitalize(propertyName)}`;
    const nestedType = generateInterfaceFromObject(value, nestedTypeName);
    return {
      typeString: nestedTypeName,
      nestedType
    };
  }
  
  return { typeString: getTypeString(value) };
}

/**
 * 获取基础类型的字符串表示
 */
function getTypeString(value: any): string {
  if (value === null) {
    return 'null';
  }
  
  if (Array.isArray(value)) {
    return 'any[]';
  }
  
  const type = typeof value;
  
  switch (type) {
    case 'string':
      return 'string';
    case 'number':
      return 'number';
    case 'boolean':
      return 'boolean';
    case 'object':
      return 'object';
    default:
      return 'any';
  }
}

/**
 * 将字符串首字母大写
 */
function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
