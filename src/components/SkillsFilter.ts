import { SkillCategory } from '../types';

export class SkillsFilter {
  private currentFilter: SkillCategory = 'all';
  private searchQuery: string = '';

  constructor() {
    const filterBtns = document.querySelectorAll<HTMLElement>('.skills-btn');
    const searchInput = document.getElementById('skills-search') as HTMLInputElement | null;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = (btn.getAttribute('data-filter') as SkillCategory) || 'all';
        this.updateVisibility();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const target = e.target as HTMLInputElement;
        this.searchQuery = target.value.toLowerCase().trim();
        this.updateVisibility();
      });
    }
  }

  private updateVisibility(): void {
    const skillCards = document.querySelectorAll<HTMLElement>('.skill-card');

    skillCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      const skillName = card.querySelector('h4')?.textContent?.toLowerCase() || '';
      const skillDesc = card.querySelector('.skill-desc')?.textContent?.toLowerCase() || '';

      const matchesCategory = this.currentFilter === 'all' || category === this.currentFilter;
      const matchesSearch = skillName.includes(this.searchQuery) || skillDesc.includes(this.searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.display = 'none';
      }
    });
  }
}
