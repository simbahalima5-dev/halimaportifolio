export class ContactForm {
  private form: HTMLFormElement | null = null;
  private toast: HTMLElement | null = null;
  private toastMsg: HTMLElement | null = null;
  private downloadBtn: HTMLElement | null = null;

  constructor() {
    this.form = document.getElementById('contact-form') as HTMLFormElement | null;
    this.toast = document.getElementById('toast-notification');
    this.toastMsg = document.getElementById('toast-msg');
    this.downloadBtn = document.getElementById('btn-download-resume');

    this.bindEvents();
  }

  private showToast(message: string, durationMs: number = 4000): void {
    if (!this.toast || !this.toastMsg) return;

    this.toastMsg.textContent = message;
    this.toast.classList.add('show');

    setTimeout(() => {
      this.toast?.classList.remove('show');
    }, durationMs);
  }

  private bindEvents(): void {
    if (this.form) {
      this.form.addEventListener('submit', (e: Event) => {
        e.preventDefault();
        this.showToast('Thank you! Your message has been transmitted successfully.');
        this.form?.reset();
      });
    }

    if (this.downloadBtn) {
      this.downloadBtn.addEventListener('click', () => {
        this.showToast('Resume / CV (PDF) download initiated!', 3500);
      });
    }
  }
}
