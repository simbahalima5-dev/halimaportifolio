import { ActivationFunctionType } from '../types';

export class AiPlayground {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private selectFunc: HTMLSelectElement | null = null;
  private sliderWeight: HTMLInputElement | null = null;
  private sliderBias: HTMLInputElement | null = null;
  private valWeight: HTMLElement | null = null;
  private valBias: HTMLElement | null = null;
  private formulaDisplay: HTMLElement | null = null;
  private sampleOutVal: HTMLElement | null = null;
  private sampleGradVal: HTMLElement | null = null;
  private btnPulse: HTMLElement | null = null;

  private pulseX: number | null = null;
  private pulseInterval: number | null = null;

  constructor() {
    this.canvas = document.getElementById('activation-canvas') as HTMLCanvasElement | null;
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.selectFunc = document.getElementById('act-function') as HTMLSelectElement | null;
    this.sliderWeight = document.getElementById('weight-slider') as HTMLInputElement | null;
    this.sliderBias = document.getElementById('bias-slider') as HTMLInputElement | null;

    this.valWeight = document.getElementById('weight-val');
    this.valBias = document.getElementById('bias-val');
    this.formulaDisplay = document.getElementById('formula-display');
    this.sampleOutVal = document.getElementById('sample-output-val');
    this.sampleGradVal = document.getElementById('sample-grad-val');
    this.btnPulse = document.getElementById('btn-animate-pulse');

    this.bindEvents();
    this.renderPlot();
  }

  // Activation functions
  private gelu(x: number): number {
    return 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * Math.pow(x, 3))));
  }

  private relu(x: number): number {
    return Math.max(0, x);
  }

  private sigmoid(x: number): number {
    return 1 / (1 + Math.exp(-x));
  }

  private tanh(x: number): number {
    return Math.tanh(x);
  }

  private evaluateActivation(fnType: ActivationFunctionType, input: number): number {
    switch (fnType) {
      case 'relu': return this.relu(input);
      case 'sigmoid': return this.sigmoid(input);
      case 'tanh': return this.tanh(input);
      case 'gelu':
      default: return this.gelu(input);
    }
  }

  private evaluateGradient(fnType: ActivationFunctionType, input: number): number {
    const h = 0.001;
    const y1 = this.evaluateActivation(fnType, input + h);
    const y2 = this.evaluateActivation(fnType, input - h);
    return (y1 - y2) / (2 * h);
  }

  private bindEvents(): void {
    if (this.sliderWeight) this.sliderWeight.addEventListener('input', () => this.renderPlot());
    if (this.sliderBias) this.sliderBias.addEventListener('input', () => this.renderPlot());
    if (this.selectFunc) this.selectFunc.addEventListener('change', () => this.renderPlot());

    if (this.btnPulse) {
      this.btnPulse.addEventListener('click', () => {
        if (this.pulseInterval !== null) {
          clearInterval(this.pulseInterval);
        }
        let px = -3;
        this.pulseInterval = window.setInterval(() => {
          px += 0.15;
          if (px > 3) {
            this.pulseX = null;
            if (this.pulseInterval !== null) clearInterval(this.pulseInterval);
          } else {
            this.pulseX = px;
          }
          this.renderPlot();
        }, 30);
      });
    }
  }

  public renderPlot = (): void => {
    if (!this.canvas || !this.ctx || !this.sliderWeight || !this.sliderBias || !this.selectFunc) return;

    const W = parseFloat(this.sliderWeight.value);
    const B = parseFloat(this.sliderBias.value);
    const fnType = this.selectFunc.value as ActivationFunctionType;

    if (this.valWeight) this.valWeight.textContent = W.toFixed(2);
    if (this.valBias) this.valBias.textContent = B.toFixed(2);
    if (this.formulaDisplay) {
      this.formulaDisplay.textContent = `f(x) = ${fnType.toUpperCase()}(${W.toFixed(2)} • x + ${B.toFixed(2)})`;
    }

    // Sample at x = 1.0
    const sampleIn = W * 1.0 + B;
    const sampleOut = this.evaluateActivation(fnType, sampleIn);
    const sampleGrad = this.evaluateGradient(fnType, sampleIn) * W;

    if (this.sampleOutVal) this.sampleOutVal.textContent = sampleOut.toFixed(3);
    if (this.sampleGradVal) this.sampleGradVal.textContent = sampleGrad.toFixed(3);

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Canvas coordinate mapping
    const padding = 35;
    const w = this.canvas.width - padding * 2;
    const h = this.canvas.height - padding * 2;

    const xMin = -3, xMax = 3;
    const yMin = -1.5, yMax = 3;

    const toCanvasX = (x: number): number => padding + ((x - xMin) / (xMax - xMin)) * w;
    const toCanvasY = (y: number): number => padding + h - ((y - yMin) / (yMax - yMin)) * h;

    // Axes
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    this.ctx.lineWidth = 1;

    // X Axis
    this.ctx.beginPath();
    this.ctx.moveTo(toCanvasX(xMin), toCanvasY(0));
    this.ctx.lineTo(toCanvasX(xMax), toCanvasY(0));
    this.ctx.stroke();

    // Y Axis
    this.ctx.beginPath();
    this.ctx.moveTo(toCanvasX(0), toCanvasY(yMin));
    this.ctx.lineTo(toCanvasX(0), toCanvasY(yMax));
    this.ctx.stroke();

    // Activation Curve
    this.ctx.beginPath();
    this.ctx.strokeStyle = '#00f2fe';
    this.ctx.lineWidth = 3;
    this.ctx.shadowColor = '#00f2fe';
    this.ctx.shadowBlur = 10;

    let first = true;
    for (let px = xMin; px <= xMax; px += 0.05) {
      const z = W * px + B;
      const py = this.evaluateActivation(fnType, z);

      const cx = toCanvasX(px);
      const cy = toCanvasY(py);

      if (first) {
        this.ctx.moveTo(cx, cy);
        first = false;
      } else {
        this.ctx.lineTo(cx, cy);
      }
    }
    this.ctx.stroke();
    this.ctx.shadowBlur = 0;

    // Pulse signal marker
    if (this.pulseX !== null) {
      const z = W * this.pulseX + B;
      const py = this.evaluateActivation(fnType, z);
      const cx = toCanvasX(this.pulseX);
      const cy = toCanvasY(py);

      this.ctx.beginPath();
      this.ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      this.ctx.fillStyle = '#ff9e00';
      this.ctx.shadowColor = '#ff9e00';
      this.ctx.shadowBlur = 12;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    }
  };
}
