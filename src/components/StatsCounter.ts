export class StatsCounter {
  private hasCounted: boolean = false;

  constructor(gridSelector: string = '.stats-grid') {
    const statsGrid = document.querySelector(gridSelector);
    if (!statsGrid) return;

    const statNumbers = document.querySelectorAll<HTMLElement>('.stat-number');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasCounted) {
            this.hasCounted = true;
            statNumbers.forEach((num) => {
              const target = parseInt(num.getAttribute('data-target') || '0', 10);
              let current = 0;
              const increment = target / 50;
              const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                  num.textContent = target.toString();
                  clearInterval(timer);
                } else {
                  num.textContent = Math.ceil(current).toString();
                }
              }, 30);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(statsGrid);
  }
}
