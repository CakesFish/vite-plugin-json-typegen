// 🎯 使用 vite-plugin-json-typegen 生成的类型定义

// 1. 导入 JSON 数据
import userData from '../data/user.json';
import productsData from '../data/products.json';

// 2. 导入类型定义
import type { User } from './types/user';
import type { Products } from './types/products';

// 3. 使用类型断言
const typedUserData = userData as User;
const typedProductsData = productsData as Products;

console.log('='.repeat(50));
console.log('🎯 使用类型断言获得类型安全！');
console.log('='.repeat(50));

// 用户数据 - 完全类型安全
console.log('👤 User Info:');
console.log(`Name: ${typedUserData.name}`);
console.log(`Email: ${typedUserData.email}`);
console.log(`Age: ${typedUserData.profile.age}`);
console.log(`Location: ${typedUserData.profile.location.city}, ${typedUserData.profile.location.country}`);
console.log(`Coordinates: ${typedUserData.profile.location.coordinates.lat}, ${typedUserData.profile.location.coordinates.lng}`);
console.log(`Active: ${typedUserData.isActive}`);
console.log(`Tags: ${typedUserData.tags.join(', ')}`);

console.log('\n📦 Projects:');
typedUserData.projects.forEach((project, index) => {
  console.log(`${index + 1}. ${project.name} (${project.status})`);
  console.log(`   Technologies: ${project.technologies.join(', ')}`);
});

console.log('\n⚙️ Settings:');
console.log(`Theme: ${typedUserData.settings.theme}`);
console.log(`Email notifications: ${typedUserData.settings.notifications.email}`);
console.log(`Profile visible: ${typedUserData.settings.privacy.profileVisible}`);

// 产品数据 - 完全类型安全
console.log('\n🛍️ Products:');
typedProductsData.forEach((product, index) => {
  console.log(`${index + 1}. ${product.name} - $${product.price}`);
  console.log(`   Category: ${product.category}`);
  console.log(`   In Stock: ${product.inStock}`);

  if (product.specifications.display) {
    console.log(`   Display: ${product.specifications.display.size} ${product.specifications.display.resolution}`);
  }

  console.log(`   Reviews: ${product.reviews.length} reviews`);
  if (product.reviews.length > 0) {
    const avgRating = product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length;
    console.log(`   Average Rating: ${avgRating.toFixed(1)}/5`);
  }
});

console.log('\n✨ 所有这些都有完整的 TypeScript 类型检查和智能提示！');
console.log('💡 使用简单的类型断言，透明且可控。');
