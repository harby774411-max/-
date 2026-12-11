import { Product, SkinType } from '../types';
import { SkinTestResult } from './skinTestScoring';

const typeLabels: Record<string, string> = {
  dry: 'البشرة الجافة', oily: 'البشرة الدهنية', combination: 'البشرة المختلطة', normal: 'البشرة العادية',
};

export interface SkinRecommendation {
  product: Product;
  score: number;
  reason: string;
}

export function getSkinRecommendations(products: Product[], result: SkinTestResult): SkinRecommendation[] {
  const desiredType = result.primaryType as SkinType;
  return products
    .filter((product) => product.published !== false && product.stock > 0)
    .map((product) => {
      const supportedTypes = product.skinTypes || (product.skinType ? [product.skinType] : []);
      const supportsType = supportedTypes.includes('all') || supportedTypes.includes(desiredType);
      if (!supportsType) return null;
      let score = supportedTypes.includes(desiredType) ? 5 : 3;
      if (result.sensitivity && supportedTypes.includes('sensitive')) score += 2;
      if (result.dehydration && ['hydration', 'barrier_repair'].includes(String(product.goal))) score += 2;
      if (desiredType === 'oily' && ['cleansing', 'glow'].includes(String(product.goal))) score += 1;
      if (desiredType === 'dry' && ['hydration', 'barrier_repair'].includes(String(product.goal))) score += 2;
      const reason = result.dehydration && ['hydration', 'barrier_repair'].includes(String(product.goal))
        ? 'قد يناسب احتياجك للترطيب ودعم حاجز البشرة وفق إجاباتك.'
        : `مصنّف في كتالوج وِد ليتناسب مع ${typeLabels[desiredType] || 'نوع بشرتك'}.`;
      return { product, score, reason };
    })
    .filter((recommendation): recommendation is SkinRecommendation => Boolean(recommendation))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
}
