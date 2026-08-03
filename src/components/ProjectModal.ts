import { PROJECTS_DATA } from '../data/projects';

export class ProjectModal {
  private modal: HTMLElement | null = null;
  private modalContent: HTMLElement | null = null;

  constructor() {
    this.modal = document.getElementById('project-modal');
    this.modalContent = document.getElementById('modal-content');

    this.bindGlobalListeners();
  }

  public open(key: string): void {
    const data = PROJECTS_DATA[key];
    if (!data || !this.modalContent || !this.modal) return;

    this.modalContent.innerHTML = `
      <span class="project-badge" style="position:static; display:inline-block; margin-bottom:12px;">${data.badge}</span>
      <h3 style="font-size:1.6rem; color:#fff; margin-bottom:12px;">${data.title}</h3>
      <p style="color:var(--text-secondary); margin-bottom:20px; line-height:1.6;">${data.desc}</p>
      
      <h4 style="font-size:1.05rem; color:var(--accent-cyan); margin-bottom:10px;"><i class="fa-solid fa-layer-group"></i> Key System Capabilities</h4>
      <ul style="list-style:none; margin-bottom:24px;">
        ${data.features.map(f => `<li style="margin-bottom:8px; color:var(--text-primary);"><i class="fa-solid fa-check" style="color:var(--accent-cyan); margin-right:8px;"></i> ${f}</li>`).join('')}
      </ul>

      <h4 style="font-size:1.05rem; color:var(--accent-purple); margin-bottom:10px;"><i class="fa-solid fa-code"></i> Technology Stack</h4>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        ${data.techStack.map(t => `<span class="tag" style="background:rgba(138,43,226,0.15); color:var(--accent-purple); border:1px solid rgba(138,43,226,0.3);">${t}</span>`).join('')}
      </div>
    `;

    this.modal.classList.add('active');
  }

  public close(): void {
    if (this.modal) {
      this.modal.classList.remove('active');
    }
  }

  private bindGlobalListeners(): void {
    // Backdrop click
    document.addEventListener('click', (e: MouseEvent) => {
      if (e.target === this.modal) {
        this.close();
      }
    });

    // Modal close button delegation
    const closeBtn = document.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    // Attach click listeners to all project detail buttons
    document.querySelectorAll<HTMLElement>('[data-project-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-project-key');
        if (key) this.open(key);
      });
    });
  }
}
