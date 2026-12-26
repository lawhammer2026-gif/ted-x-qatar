import type { ContactDraft, PortfolioProject, ProjectCategory } from '../types';

export const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  category: ProjectCategory
): PortfolioProject[] {
  if (category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactDraft(draft: ContactDraft): {
  valid: boolean;
  errors: Partial<Record<keyof ContactDraft, string>>;
} {
  const errors: Partial<Record<keyof ContactDraft, string>> = {};
  if (draft.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }
  if (!EMAIL_PATTERN.test(draft.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }
  if (draft.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (draft.message.trim().length < 8) {
    errors.message = 'Please include a short message (at least 8 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(recipient: string, draft: ContactDraft): string {
  const bodyLines = [
    draft.message.trim(),
    '',
    '---',
    `From: ${draft.fullName.trim()}`,
    `Reply-To: ${draft.email.trim()}`,
  ];
  const subject = encodeURIComponent(draft.subject.trim() || 'Portfolio Inquiry');
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
