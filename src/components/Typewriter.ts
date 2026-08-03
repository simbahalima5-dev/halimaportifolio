export class Typewriter {
  private element: HTMLElement | null = null;
  private phrases: string[];
  private phraseIndex: number = 0;
  private charIndex: number = 0;
  private isDeleting: boolean = false;
  private timer: number | null = null;

  constructor(elementId: string, phrases: string[]) {
    this.element = document.getElementById(elementId);
    this.phrases = phrases;
    if (this.element && this.phrases.length > 0) {
      this.type();
    }
  }

  private type = (): void => {
    if (!this.element) return;

    const currentPhrase = this.phrases[this.phraseIndex];
    let typeSpeed = 100;

    if (this.isDeleting) {
      this.element.textContent = currentPhrase.substring(0, this.charIndex - 1);
      this.charIndex--;
      typeSpeed = 50;
    } else {
      this.element.textContent = currentPhrase.substring(0, this.charIndex + 1);
      this.charIndex++;
      typeSpeed = 100;
    }

    if (!this.isDeleting && this.charIndex === currentPhrase.length) {
      typeSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
      typeSpeed = 500;
    }

    this.timer = window.setTimeout(this.type, typeSpeed);
  };

  public destroy(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
    }
  }
}
