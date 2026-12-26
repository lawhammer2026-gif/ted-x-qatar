import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCountdown,
  filterAndSortProducts,
  formatCurrency,
  getEffectivePrice,
  getProductPriceForCurrency,
  slugifyProductId,
  validateInquiryInput,
  validateProductInput,
} from './catalog';
import type { Product } from '../types';

const sampleProducts: Product[] = [
  {
    id: 'gpu-1',
    name: 'NVIDIA GeForce RTX 5070 12GB',
    nameAr: 'بطاقة رسوميات RTX 5070',
    brand: 'ASUS',
    model: 'RTX 5070 12GB',
    category: 'gpu',
    specs: ['12GB GDDR7', 'PCIe 5.0'],
    specsAr: ['12 جيجابايت GDDR7'],
    priceIqd: 1599000,
    priceQar: 4450,
    discountPercent: 10,
    contactForPrice: false,
    isReferencePrice: true,
    availability: 'in_stock',
    imageUrl: '/img/gpu.jpg',
    description: 'High performance GPU',
    descriptionAr: 'بطاقة رسوميات عالية الأداء',
    isBestSeller: true,
    isNewArrival: false,
    createdAtMs: 1000,
  },
  {
    id: 'cpu-1',
    name: 'AMD Ryzen 5 7600X',
    nameAr: 'معالج رايزن 5 7600X',
    brand: 'AMD',
    model: 'Ryzen 5 7600X',
    category: 'cpu',
    specs: ['6 Cores', '5.3GHz Boost'],
    specsAr: ['6 أنوية'],
    priceIqd: 249000,
    priceQar: 690,
    discountPercent: 0,
    contactForPrice: false,
    isReferencePrice: true,
    availability: 'in_stock',
    imageUrl: '/img/cpu.jpg',
    description: 'AM5 gaming CPU',
    descriptionAr: 'معالج ألعاب AM5',
    isBestSeller: false,
    isNewArrival: true,
    createdAtMs: 2000,
  },
  {
    id: 'gpu-2',
    name: 'RTX 5070 Ti 16GB',
    nameAr: 'بطاقة RTX 5070 Ti',
    brand: 'Gigabyte',
    model: 'RTX 5070 Ti 16GB',
    category: 'gpu',
    specs: ['16GB GDDR7'],
    specsAr: ['16 جيجابايت'],
    priceIqd: 2550000,
    priceQar: 7100,
    discountPercent: 0,
    contactForPrice: true,
    isReferencePrice: true,
    availability: 'pre_order',
    imageUrl: '/img/gpu2.jpg',
    description: 'Enthusiast GPU',
    descriptionAr: 'بطاقة احترافية',
    isBestSeller: false,
    isNewArrival: true,
    createdAtMs: 3000,
  },
];

test('getEffectivePrice applies bounded discount percentage accurately', () => {
  assert.equal(getEffectivePrice(1000000, 10), 900000);
  assert.equal(getEffectivePrice(1000000, 0), 1000000);
  assert.equal(getEffectivePrice(1000, 99), 100);
  assert.equal(getEffectivePrice(-500, 10), 0);
});

test('getProductPriceForCurrency switches between IQD and QAR with discounts', () => {
  const iqd = getProductPriceForCurrency(sampleProducts[0], 'IQD');
  assert.equal(iqd.original, 1599000);
  assert.equal(iqd.effective, 1439100);

  const qar = getProductPriceForCurrency(sampleProducts[0], 'QAR');
  assert.equal(qar.original, 4450);
  assert.equal(qar.effective, 4005);
});

test('formatCurrency formats integer currency strings cleanly', () => {
  assert.equal(formatCurrency(249000, 'IQD'), '249,000 IQD');
  assert.equal(formatCurrency(4450, 'QAR'), '4,450 QAR');
});

test('filterAndSortProducts filters by category, search, and puts contactForPrice last when sorting by price', () => {
  const gpus = filterAndSortProducts({
    products: sampleProducts,
    category: 'gpu',
    searchQuery: '',
    sortBy: 'price_asc',
    currency: 'IQD',
  });
  assert.equal(gpus.length, 2);
  assert.equal(gpus[0].id, 'gpu-1');
  assert.equal(gpus[1].id, 'gpu-2');

  const searchRes = filterAndSortProducts({
    products: sampleProducts,
    category: 'all',
    searchQuery: 'رايزن',
    sortBy: 'default',
    currency: 'IQD',
  });
  assert.equal(searchRes.length, 1);
  assert.equal(searchRes[0].id, 'cpu-1');

  const desc = filterAndSortProducts({
    products: sampleProducts,
    category: 'all',
    searchQuery: '',
    sortBy: 'price_desc',
    currency: 'IQD',
  });
  assert.equal(desc[0].id, 'gpu-1');
  assert.equal(desc[2].id, 'gpu-2');
});

test('computeCountdown stays inactive when opening date is empty or invalid', () => {
  assert.equal(computeCountdown('').active, false);
  assert.equal(computeCountdown('invalid').active, false);

  const now = Date.parse('2026-12-25T00:00:00+03:00');
  const future = computeCountdown('2026-12-27', now);
  assert.equal(future.active, true);
  assert.equal(future.days, 2);
  assert.equal(future.isPast, false);
});

test('validateInquiryInput rejects invalid email and short message', () => {
  const bad = validateInquiryInput({
    type: 'contact',
    fullName: 'A',
    email: 'not-an-email',
    message: 'Hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.message);

  const good = validateInquiryInput({
    type: 'partnership',
    fullName: 'Ahmed Ali',
    email: 'ahmed@example.com',
    company: 'Tech House',
    message: 'Interested in Baghdad authorized distribution.',
  });
  assert.equal(good.valid, true);
});

test('validateProductInput and slugifyProductId enforce constraints', () => {
  assert.equal(slugifyProductId('ASUS ROG', 'RTX 5070 12GB'), 'asus-rog-rtx-5070-12gb');
  const invalid = validateProductInput({
    name: 'X',
    nameAr: 'منتج',
    brand: 'ASUS',
    model: 'M1',
    priceIqd: -10,
    priceQar: 100,
    discountPercent: 95,
    imageUrl: '',
  });
  assert.equal(invalid.valid, false);
});
