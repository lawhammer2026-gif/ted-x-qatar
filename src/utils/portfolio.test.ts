import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  filterPortfolioProjects,
  validateContactDraft,
} from './portfolio';
import type { PortfolioProject } from '../types';

const sampleProjects: PortfolioProject[] = [
  {
    id: 'p1',
    titleAr: 'مشروع 1',
    titleEn: 'Project 1',
    category: 'workstations',
    categoryLabelAr: 'محطات',
    categoryLabelEn: 'Workstations',
    year: '2026',
    clientAr: 'عميل',
    clientEn: 'Client',
    summaryAr: 'ملخص',
    summaryEn: 'Summary',
    detailsAr: 'تفاصيل',
    detailsEn: 'Details',
    highlightsAr: [],
    highlightsEn: [],
    tags: [],
    image: './a.jpg',
  },
  {
    id: 'p2',
    titleAr: 'مشروع 2',
    titleEn: 'Project 2',
    category: 'hardware',
    categoryLabelAr: 'هاردوير',
    categoryLabelEn: 'Hardware',
    year: '2026',
    clientAr: 'عميل',
    clientEn: 'Client',
    summaryAr: 'ملخص',
    summaryEn: 'Summary',
    detailsAr: 'تفاصيل',
    detailsEn: 'Details',
    highlightsAr: [],
    highlightsEn: [],
    tags: [],
    image: './b.jpg',
  },
];

test('filterPortfolioProjects returns all or filtered subset cleanly', () => {
  assert.equal(filterPortfolioProjects(sampleProjects, 'all').length, 2);
  const hw = filterPortfolioProjects(sampleProjects, 'hardware');
  assert.equal(hw.length, 1);
  assert.equal(hw[0].id, 'p2');
});

test('validateContactDraft catches invalid fields and passes complete draft', () => {
  const bad = validateContactDraft({
    fullName: 'A',
    email: 'invalid',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.subject);
  assert.ok(bad.errors.message);

  const good = validateContactDraft({
    fullName: 'Mohammed Khalil',
    email: 'client@example.com',
    subject: 'Custom Build Inquiry',
    message: 'I would like to discuss a custom workstation project.',
  });
  assert.equal(good.valid, true);
});

test('buildMailtoHref encodes recipient, subject, and body properly', () => {
  const href = buildMailtoHref('muhammdkhalil90@gmail.com', {
    fullName: 'Test User',
    email: 'user@example.com',
    subject: 'Hello & Inquiry',
    message: 'Interested in collaborating.',
  });
  assert.ok(href.startsWith('mailto:muhammdkhalil90@gmail.com?subject='));
  assert.ok(href.includes('Hello%20%26%20Inquiry'));
  assert.ok(href.includes('Interested%20in%20collaborating.'));
});
