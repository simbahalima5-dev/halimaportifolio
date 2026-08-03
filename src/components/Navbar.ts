export class Navbar {
  private navbar: HTMLElement | null = null;
  private toggleBtn: HTMLElement | null = null;
  private navMenu: HTMLElement | null = null;

  constructor() {
    this.navbar = document.getElementById('navbar');
    this.toggleBtn = document.getElementById('mobile-toggle');
    this.navMenu = document.getElementById('nav-menu');

    this.initScroll();
    this.initMobileToggle();
  }

  private initScroll(): void {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const navLinks = document.querySelectorAll<HTMLElement>('.nav-link');

    window.addEventListener('scroll', () => {
      if (!this.navbar) return;

      if (window.scrollY > 50) {
        this.navbar.classList.add('scrolled');
      } else {
        this.navbar.classList.remove('scrolled');
      }

      // ScrollSpy active link highlighting
      let currentSection = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          currentSection = section.getAttribute('id') || '';
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });
    });
  }

  private initMobileToggle(): void {
    if (!this.toggleBtn || !this.navMenu) return;

    this.toggleBtn.addEventListener('click', () => {
      this.navMenu?.classList.toggle('mobile-active');
      const icon = this.toggleBtn?.querySelector('i');
      if (icon) {
        if (this.navMenu?.classList.contains('mobile-active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close menu when a link is clicked
    document.querySelectorAll<HTMLElement>('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        this.navMenu?.classList.remove('mobile-active');
        const icon = this.toggleBtn?.querySelector('i');
        if (icon) {
          icon.className = 'fa-solid fa-bars';
        }
      });
    });
  }
}
