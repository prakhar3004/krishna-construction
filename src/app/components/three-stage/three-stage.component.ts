import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, HostListener, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConstructionDataService } from '../../services/construction-data.service';

interface PhaseMilestone {
  num: string;
  stage: string;
  title: string;
  spec: string;
  heightRatio: number;
}

@Component({
  selector: 'app-three-stage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="relative min-h-[92vh] lg:min-h-[96vh] flex items-center bg-[#080808] text-[#f7f4ee] overflow-hidden pt-28 pb-14 lg:pt-32 lg:pb-16">
      <!-- Full-bleed Architectural Villa Photography Backdrop -->
      <img
        src="images/hero-villa.webp"
        alt="Bespoke Contemporary Luxury Villa at Twilight in Gurugram"
        width="1344"
        height="756"
        fetchpriority="high"
        decoding="async"
        class="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />

      <!-- Neutral Carbon Noir Gradient Scrim -->
      <div
        class="absolute inset-0 pointer-events-none"
        style="background: linear-gradient(100deg, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.82) 44%, rgba(8,8,8,0.42) 78%, rgba(8,8,8,0.62) 100%);"
      ></div>
      <div
        class="absolute inset-0 pointer-events-none"
        style="background: linear-gradient(180deg, rgba(8,8,8,0.60) 0%, transparent 25%, transparent 72%, rgba(10,10,10,0.96) 100%);"
      ></div>

      <!-- Main Hero Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <!-- LEFT: Editorial Headline, Description, CTAs & Minimal Metrics -->
          <div class="lg:col-span-7 space-y-6 animate-fade-up">
            <!-- Quiet Credential Eyebrow -->
            <div class="flex flex-wrap items-center gap-3">
              <span class="eyebrow-dark">ISO 9001:2015 &middot; DTCP Haryana Compliant</span>
              <span class="hidden sm:inline-block w-1 h-1 rounded-full bg-[#c8a870]/60"></span>
              <span class="hidden sm:inline-block text-[0.72rem] font-hindi text-[#e3cfa8]/90 tracking-wide">
                {{ dataService.invocation }}
              </span>
            </div>

            <!-- Display Serif Headline -->
            <h1 class="font-serif-display font-medium text-[2.75rem] sm:text-6xl xl:text-[4.5rem] leading-[1.03] tracking-[-0.02em] text-[#f6f2ea] m-0">
              Luxury Residences
              <span class="block italic font-normal bronze-gradient-text mt-1">
                Built to Endure.
              </span>
            </h1>

            <!-- Rich, Concise Subtitle -->
            <p class="text-sm sm:text-base text-[#f6f2ea]/82 leading-relaxed max-w-lg font-light m-0">
              Turnkey villas, kothis, and builder floors across Gurugram &amp; Delhi NCR — Seismic Zone IV engineered, open-book Cost-Plus billed, and backed by a 10-year structural warranty.
            </p>

            <!-- Action Row -->
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#packages"
                class="luxury-btn btn-bronze inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <span>Explore Packages</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>

              <a
                href="#portfolio"
                class="inline-flex items-center gap-2 rounded-full border border-[#f6f2ea]/30 hover:border-[#c8a96a] hover:text-[#e3cfa8] text-[#f6f2ea] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-all backdrop-blur-md bg-[#0a0a0a]/45"
              >
                View Site Gallery
              </a>

              <a
                [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I would like to discuss a bespoke luxury residence construction project in Gurugram / Delhi NCR.')"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-full border border-[#c8a870]/40 hover:bg-[#c8a870]/15 text-[#e3cfa8] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] transition-all"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.072.043.419-.101.824z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>

            <!-- Quiet Architectural Metrics Strip (Hairline Divider, Zero Box Clutter) -->
            <div class="pt-7 mt-4 border-t border-[#f6f2ea]/15 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p class="font-serif-display text-3xl sm:text-4xl font-medium text-[#f6f2ea] tabular-nums leading-none">25+</p>
                <p class="mt-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-[#c8a870]">Years Heritage</p>
              </div>
              <div>
                <p class="font-serif-display text-3xl sm:text-4xl font-medium text-[#f6f2ea] tabular-nums leading-none">180+</p>
                <p class="mt-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-[#f6f2ea]/65">Homes Delivered</p>
              </div>
              <div>
                <p class="font-serif-display text-3xl sm:text-4xl font-medium text-[#f6f2ea] tabular-nums leading-none">100%</p>
                <p class="mt-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-[#f6f2ea]/65">Open-Book Costing</p>
              </div>
              <div>
                <p class="font-serif-display text-3xl sm:text-4xl font-medium text-[#f6f2ea] tabular-nums leading-none">10 Yr</p>
                <p class="mt-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-[#f6f2ea]/65">Structural Warranty</p>
              </div>
            </div>
          </div>

          <!-- RIGHT: Sleek Frosted Concierge Panel (1-Hour Quote OR Interactive 3D Villa Blueprint) -->
          <div class="lg:col-span-5 w-full">
            <div class="rounded-2xl border border-[#c8a96a]/30 bg-[#0d0d0d]/82 backdrop-blur-2xl shadow-2xl overflow-hidden">

              <!-- Minimal Mode Switcher -->
              <div class="grid grid-cols-2 border-b border-[#f7f4ee]/10 bg-[#070707]/70 p-1.5 gap-1.5">
                <button
                  type="button"
                  (click)="rightPanelMode.set('quote')"
                  class="py-2 rounded-xl text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer"
                  [style.background-color]="rightPanelMode() === 'quote' ? '#c8a96a' : 'transparent'"
                  [style.color]="rightPanelMode() === 'quote' ? '#0a0a0a' : 'rgba(247,244,238,0.68)'"
                >
                  Private Quote
                </button>
                <button
                  type="button"
                  (click)="switchToBlueprint()"
                  class="py-2 rounded-xl text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer"
                  [style.background-color]="rightPanelMode() === 'blueprint' ? '#c8a96a' : 'transparent'"
                  [style.color]="rightPanelMode() === 'blueprint' ? '#0a0a0a' : 'rgba(247,244,238,0.68)'"
                >
                  3D Blueprint
                </button>
              </div>

              <!-- PANEL A: 1-Hour Concierge Quote -->
              @if (rightPanelMode() === 'quote') {
                <div class="p-6 sm:p-7 space-y-5">
                  <div>
                    <h2 class="font-serif-display text-2xl sm:text-[1.75rem] font-medium text-[#f6f2ea] leading-tight m-0">
                      Request a Private Quote
                    </h2>
                    <p class="text-xs text-[#f6f2ea]/65 mt-1 font-light">
                      BOQ outlook &amp; consultation call within 1 hour.
                    </p>
                  </div>

                  <form (submit)="onHeroSubmit($event)" class="space-y-3.5" novalidate>
                    <div>
                      <label for="hero-name" class="block text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#e3cfa8]/85 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        required
                        autocomplete="name"
                        [(ngModel)]="heroName"
                        name="heroName"
                        placeholder="e.g. Rahul Sharma"
                        class="arch-input-dark"
                      />
                    </div>

                    <div>
                      <label for="hero-phone" class="block text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#e3cfa8]/85 mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        autocomplete="tel"
                        [(ngModel)]="heroPhone"
                        name="heroPhone"
                        placeholder="+91 98100 XXXXX"
                        class="arch-input-dark"
                      />
                    </div>

                    <div>
                      <label for="hero-service" class="block text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#e3cfa8]/85 mb-1.5">
                        Project Scope *
                      </label>
                      <select
                        id="hero-service"
                        [(ngModel)]="heroService"
                        name="heroService"
                        class="arch-input-dark"
                      >
                        <option value="Residential Turnkey Villa">Turnkey Luxury Villa / Kothi</option>
                        <option value="Independent Multi-Storey Floors">Independent Multi-Storey Floors</option>
                        <option value="Luxury Home Renovation">Luxury Home Renovation</option>
                        <option value="Architectural & Vastu Design">Architectural &amp; Vastu Design</option>
                      </select>
                    </div>

                    @if (heroError()) {
                      <p role="alert" class="text-xs text-[#f0d399] m-0">{{ heroError() }}</p>
                    }

                    @if (heroSubmittedUrl()) {
                      <div class="rounded-xl bg-[#c8a96a]/12 border border-[#c8a96a]/35 p-3 text-center space-y-1.5">
                        <p class="text-xs text-[#f7f4ee] m-0">Request ready for WhatsApp desk.</p>
                        <a
                          [href]="heroSubmittedUrl()"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="text-xs font-semibold text-[#dfc896] underline"
                        >
                          Tap here if WhatsApp didn&rsquo;t open &rarr;
                        </a>
                      </div>
                    }

                    <button
                      type="submit"
                      class="luxury-btn btn-bronze w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer mt-1"
                    >
                      Get Free Consultation &rarr;
                    </button>

                    <div class="flex items-center justify-between text-[0.68rem] text-[#f6f2ea]/55 pt-1">
                      <span class="inline-flex items-center gap-1.5">
                        <svg class="w-3.5 h-3.5 text-[#c8a870]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="9" stroke-width="1.6"></circle>
                          <path stroke-width="1.6" stroke-linecap="round" d="M12 7v5l3 2"></path>
                        </svg>
                        1-hour response
                      </span>
                      <span class="inline-flex items-center gap-1.5">
                        <svg class="w-3.5 h-3.5 text-[#c8a870]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-width="1.6" stroke-linejoin="round" d="M12 3l8 4v5c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V7l8-4z"></path>
                        </svg>
                        Strictly confidential
                      </span>
                    </div>
                  </form>
                </div>
              }

              <!-- PANEL B: Interactive 3D Architectural Blueprint (Brushed Gold & Platinum Silver) -->
              @if (rightPanelMode() === 'blueprint') {
                <div class="p-4 sm:p-5 space-y-3.5">
                  <div class="relative w-full h-[290px] sm:h-[320px] rounded-xl overflow-hidden border border-[#c8a96a]/28 bg-[#080808]">
                    <canvas #canvasRef class="absolute inset-0 w-full h-full block"></canvas>
                    <div class="absolute inset-0 pointer-events-none" style="background: radial-gradient(circle at 50% 35%, rgba(200,169,106,0.08), rgba(6,6,6,0.90));"></div>

                    <!-- Top HUD -->
                    <div class="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                      <span class="px-2.5 py-1 rounded-full text-[0.6rem] tracking-[0.18em] uppercase bg-[#080808]/88 text-[#e3cfa8] border border-[#c8a96a]/35 backdrop-blur-md flex items-center gap-1.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-[#c8a96a] animate-pulse"></span>
                        Interactive Villa Study
                      </span>
                      <span class="text-[0.62rem] tabular-nums text-[#dfc896] bg-[#1a1a1a]/80 px-2.5 py-1 rounded-full border border-[#c8a96a]/30 backdrop-blur-md font-medium">
                        {{ currentProgressPercent() }}% Built
                      </span>
                    </div>

                    <!-- Bottom Caption -->
                    <div class="absolute bottom-3 left-3 right-3 bg-[#080808]/90 backdrop-blur-md border border-[#c8a96a]/25 rounded-lg p-3 z-10 pointer-events-none">
                      <div class="flex items-center justify-between mb-0.5 gap-2">
                        <span class="text-[0.62rem] uppercase tracking-[0.16em] text-[#c8a96a] font-semibold">{{ activePhase().stage }}</span>
                        <span class="text-[0.6rem] text-[#cbc5ba] tracking-wide">{{ activePhase().spec }}</span>
                      </div>
                      <h4 class="font-serif-display text-base text-[#f7f4ee] leading-snug m-0">
                        {{ activePhase().title }}
                      </h4>
                    </div>
                  </div>

                  <!-- Phase Selector -->
                  <div class="grid grid-cols-5 gap-1.5">
                    @for (phase of phases; track phase.num; let i = $index) {
                      <button
                        type="button"
                        (click)="selectPhase(i)"
                        class="py-2 px-1 rounded-lg border text-center transition-all cursor-pointer"
                        [style.background-color]="selectedPhaseIndex() === i ? '#c8a96a' : 'rgba(247,244,238,0.04)'"
                        [style.border-color]="selectedPhaseIndex() === i ? '#c8a96a' : 'rgba(247,244,238,0.12)'"
                        [style.color]="selectedPhaseIndex() === i ? '#0a0a0a' : 'rgba(247,244,238,0.72)'"
                      >
                        <span class="text-[0.52rem] uppercase tracking-[0.14em] block leading-none opacity-80">Phase</span>
                        <span class="text-xs font-semibold tabular-nums block mt-0.5">{{ phase.num }}</span>
                      </button>
                    }
                  </div>
                </div>
              }

            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class ThreeStageComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvasRef') canvasRef?: ElementRef<HTMLCanvasElement>;

  readonly dataService = inject(ConstructionDataService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly selectedPhaseIndex = signal<number>(2);
  readonly currentProgressPercent = signal<number>(65);
  readonly rightPanelMode = signal<'quote' | 'blueprint'>('quote');

  heroName = '';
  heroPhone = '';
  heroService = 'Residential Turnkey Villa';
  readonly heroError = signal<string>('');
  readonly heroSubmittedUrl = signal<string>('');

  readonly phases: PhaseMilestone[] = [
    {
      num: '01',
      stage: 'Phase 01 · Planning',
      title: 'Plot Survey, Soil Testing & Vastu Grid',
      spec: 'DTCP Sanction',
      heightRatio: 0.15
    },
    {
      num: '02',
      stage: 'Phase 02 · Foundation',
      title: 'Deep RCC Raft Footing & Porch Plinth',
      spec: 'Seismic Zone IV',
      heightRatio: 0.35
    },
    {
      num: '03',
      stage: 'Phase 03 · Structure',
      title: 'Floors, Cantilevered Balconies & Slabs',
      spec: 'M-30 · Fe-550D',
      heightRatio: 0.65
    },
    {
      num: '04',
      stage: 'Phase 04 · Envelope',
      title: 'Glazing, Bronze Railings & Eaves',
      spec: 'Acoustic DGU',
      heightRatio: 0.85
    },
    {
      num: '05',
      stage: 'Phase 05 · Handover',
      title: 'Pitched Roof Ridge & Griha Pravesh',
      spec: 'Zero-Defect Key',
      heightRatio: 1.0
    }
  ];

  readonly activePhase = () => this.phases[this.selectedPhaseIndex()];

  private cv?: HTMLCanvasElement;
  private ctx?: CanvasRenderingContext2D;
  private W = 0;
  private H = 0;
  private DPR = 1;
  private cx = 0;
  private cy = 0;
  private CAM = 10.2;
  private CYE = 0;
  private RY = 0.62;
  private RX = -0.26;
  private targetBuildRatio = 0.65;
  private currentBuildRatio = 0.65;
  private mx = 0;
  private my = 0;
  private tmx = 0;
  private tmy = 0;
  private t0: number | null = null;
  private rafId = 0;
  private isRunning = false;
  private S = 0.74;
  private maxYm = 5.0 * 0.74;
  private V: number[][] = [];
  private E: [number, number, boolean][] = [];
  private P: [number, number, number, number, boolean][] = [];

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.initGeometry();
    this.seedParticles();
    if (this.rightPanelMode() === 'blueprint') {
      this.mountBlueprint();
    }
  }

  ngOnDestroy(): void {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }

  switchToBlueprint(): void {
    this.rightPanelMode.set('blueprint');
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => this.mountBlueprint(), 0);
    }
  }

  private mountBlueprint(): void {
    if (!this.canvasRef) return;
    this.cv = this.canvasRef.nativeElement;
    const ctx = this.cv.getContext('2d', { alpha: true });
    if (!ctx) return;
    this.ctx = ctx;
    this.handleResize();
    if (!this.isRunning) {
      this.isRunning = true;
      this.t0 = null;
      this.startLoop();
    }
  }

  onHeroSubmit(event: Event) {
    event.preventDefault();
    this.heroError.set('');
    const name = this.heroName.trim();
    const digits = this.heroPhone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');

    if (!name) {
      this.heroError.set('Please enter your name.');
      return;
    }
    if (digits.length !== 10) {
      this.heroError.set('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const msg = `Hello Naveen Ji (Krishna Construction),
I submitted a Private Quote Request on your website:
• Name: ${name}
• Mobile: +91 ${digits}
• Project Scope: ${this.heroService}

Please share a consultation slot and preliminary estimate.`;

    const url = `https://wa.me/91${this.dataService.primaryPhone}?text=${encodeURIComponent(msg)}`;
    this.heroSubmittedUrl.set(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  selectPhase(index: number): void {
    this.selectedPhaseIndex.set(index);
    this.targetBuildRatio = this.phases[index].heightRatio;
    this.currentProgressPercent.set(Math.round(this.targetBuildRatio * 100));
  }

  @HostListener('window:resize')
  handleResize(): void {
    if (!this.canvasRef || !this.ctx) return;
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    this.W = rect.width || 440;
    this.H = rect.height || 320;
    this.DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = this.W * this.DPR;
    canvas.height = this.H * this.DPR;
    this.ctx.setTransform(this.DPR, 0, 0, this.DPR, 0, 0);
    this.cx = this.W * 0.5;
    this.cy = this.H * 0.68;
    this.seedParticles();
  }

  @HostListener('window:mousemove', ['$event'])
  handleMouseMove(e: MouseEvent): void {
    this.tmx = (e.clientX / window.innerWidth - 0.5);
    this.tmy = (e.clientY / window.innerHeight - 0.5);
  }

  private initGeometry(): void {
    const s = this.S;
    const rawV: [number, number, number][] = [
      [-3.2, 0, -2.6], [3.2, 0, -2.6], [3.2, 0, 2.6], [-3.2, 0, 2.6],
      [-1.9, 0, -1.6], [1.9, 0, -1.6], [1.9, 0, 1.6], [-1.9, 0, 1.6],
      [-1.9, 1.3, -1.6], [1.9, 1.3, -1.6], [1.9, 1.3, 1.6], [-1.9, 1.3, 1.6],
      [-0.7, 0, 2.3], [0.7, 0, 2.3], [-0.7, 1.3, 2.3], [0.7, 1.3, 2.3],
      [-0.45, 0, 1.6], [0.45, 0, 1.6], [0.45, 1.05, 1.6], [-0.45, 1.05, 1.6],
      [-1.6, 0.4, 1.6], [-0.8, 0.4, 1.6], [-0.8, 1.0, 1.6], [-1.6, 1.0, 1.6],
      [0.8, 0.4, 1.6], [1.6, 0.4, 1.6], [1.6, 1.0, 1.6], [0.8, 1.0, 1.6],
      [-1.9, 2.5, -1.6], [1.9, 2.5, -1.6], [1.9, 2.5, 1.6], [-1.9, 2.5, 1.6],
      [-1.9, 1.3, 2.2], [1.9, 1.3, 2.2], [-1.9, 1.7, 2.2], [1.9, 1.7, 2.2],
      [-0.7, 1.3, 1.6], [0.7, 1.3, 1.6], [0.7, 2.2, 1.6], [-0.7, 2.2, 1.6],
      [-2.1, 3.6, -1.8], [2.1, 3.6, -1.8], [2.1, 3.6, 1.8], [-2.1, 3.6, 1.8],
      [-1.5, 2.7, 1.6], [-0.3, 2.7, 1.6], [-0.3, 3.3, 1.6], [-1.5, 3.3, 1.6],
      [0.3, 2.7, 1.6], [1.5, 2.7, 1.6], [1.5, 3.3, 1.6], [0.3, 3.3, 1.6],
      [0, 4.8, -1.8], [0, 4.8, 1.8],
      [-1.3, 4.2, -0.6], [-0.8, 4.2, -0.6], [-0.8, 4.2, -0.1], [-1.3, 4.2, -0.1],
      [-1.3, 5.0, -0.6], [-0.8, 5.0, -0.6], [-0.8, 5.0, -0.1], [-1.3, 5.0, -0.1]
    ];

    this.V = rawV.map(p => [p[0] * s, p[1] * s, p[2] * s]);
    this.E = [
      [0, 1, true], [1, 2, true], [2, 3, true], [3, 0, true],
      [0, 4, true], [1, 5, true], [2, 6, true], [3, 7, true],
      [4, 5, false], [5, 6, false], [6, 7, false], [7, 4, false],
      [4, 8, false], [5, 9, false], [6, 10, false], [7, 11, false],
      [8, 9, false], [9, 10, false], [10, 11, false], [11, 8, false],
      [12, 14, false], [13, 15, false], [14, 15, false], [14, 11, false], [15, 10, false],
      [16, 17, false], [17, 18, false], [18, 19, false], [19, 16, false],
      [20, 21, false], [21, 22, false], [22, 23, false], [23, 20, false],
      [24, 25, false], [25, 26, false], [26, 27, false], [27, 24, false],
      [8, 28, false], [9, 29, false], [10, 30, false], [11, 31, false],
      [28, 29, false], [29, 30, false], [30, 31, false], [31, 28, false],
      [11, 32, false], [10, 33, false], [32, 33, false], [32, 34, false],
      [33, 35, false], [34, 35, false], [34, 11, false], [35, 10, false],
      [36, 37, false], [37, 38, false], [38, 39, false], [39, 36, false],
      [28, 40, false], [29, 41, false], [30, 42, false], [31, 43, false],
      [40, 41, false], [41, 42, false], [42, 43, false], [43, 40, false],
      [44, 45, false], [45, 46, false], [46, 47, false], [47, 44, false],
      [48, 49, false], [49, 50, false], [50, 51, false], [51, 48, false],
      [43, 53, false], [42, 53, false], [40, 52, false], [41, 52, false],
      [52, 53, false], [40, 43, false], [41, 42, false],
      [54, 55, false], [55, 56, false], [56, 57, false], [57, 54, false],
      [58, 59, false], [59, 60, false], [60, 61, false], [61, 58, false],
      [54, 58, false], [55, 59, false], [56, 60, false], [57, 61, false]
    ];
  }

  private seedParticles(): void {
    this.P = [];
    for (let i = 0; i < 28; i++) {
      this.P.push([
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 16,
        Math.random() * 1.0 + 0.3,
        Math.random() < 0.5
      ]);
    }
  }

  private project(p: number[], ry: number, rx: number): [number, number, number, number] {
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    const x = p[0] * c - p[2] * s;
    const z = p[0] * s + p[2] * c;
    const y = p[1];
    const cxr = Math.cos(rx);
    const sxr = Math.sin(rx);
    const y2 = y * cxr - z * sxr;
    const z2 = y * sxr + z * cxr;
    const d = Math.max(0.3, z2 + this.CAM);
    const f = Math.min(this.W, 430) * 0.72 / d;
    return [this.cx + x * f, this.CYE - y2 * f, d, f];
  }

  private drawSegment(A: number[], B: number[], isBuilt: boolean): void {
    if (!this.ctx) return;
    const a = this.project(A, this.RY, this.RX);
    const b = this.project(B, this.RY, this.RX);
    const depth = (a[2] + b[2]) / 2;
    this.ctx.beginPath();
    this.ctx.moveTo(a[0], a[1]);
    this.ctx.lineTo(b[0], b[1]);
    this.ctx.lineWidth = Math.max(0.65, (isBuilt ? 1.85 : 0.8) * (7 / depth));

    if (isBuilt) {
      this.ctx.strokeStyle = `rgba(208, 174, 114, ${Math.min(1, (7 / depth) * 0.95)})`;
      this.ctx.shadowBlur = 9;
      this.ctx.shadowColor = 'rgba(200, 168, 112, 0.45)';
    } else {
      this.ctx.strokeStyle = 'rgba(218, 214, 206, 0.25)';
      this.ctx.shadowBlur = 3;
      this.ctx.shadowColor = 'rgba(218, 214, 206, 0.14)';
    }
    this.ctx.stroke();
    this.ctx.shadowBlur = 0;
  }

  private startLoop(): void {
    const renderFrame = (t: number) => {
      if (!this.ctx || !this.isRunning) return;
      if (this.rightPanelMode() !== 'blueprint') {
        this.isRunning = false;
        return;
      }
      if (!this.t0) this.t0 = t;
      const el = t - this.t0;

      this.mx += (this.tmx - this.mx) * 0.05;
      this.my += (this.tmy - this.my) * 0.05;
      this.currentBuildRatio += (this.targetBuildRatio - this.currentBuildRatio) * 0.06;
      const bh = this.currentBuildRatio * (this.maxYm * 1.05);

      this.CYE = this.cy;
      this.RY = el * 0.00035 + this.mx * 0.45 + 0.65;
      this.RX = -0.26 + (-this.my * 0.15);

      this.ctx.clearRect(0, 0, this.W, this.H);

      for (const pp of this.P) {
        const pr = this.project([pp[0], pp[1], pp[2]], this.RY * 0.7, this.RX * 0.7);
        const a = Math.max(0, Math.min(1, 1.5 - pr[2] / 10));
        this.ctx.beginPath();
        this.ctx.arc(pr[0], pr[1], pp[3] * Math.min(pr[3] * 0.02, 1.2), 0, 6.283);
        this.ctx.fillStyle = pp[4]
          ? `rgba(208, 174, 114, ${a * 0.4})`
          : `rgba(218, 214, 206, ${a * 0.26})`;
        this.ctx.fill();
      }

      this.ctx.lineWidth = 1;
      this.ctx.strokeStyle = 'rgba(218, 214, 206, 0.08)';
      for (let g = -5; g <= 5; g += 1.5) {
        const A = this.project([g * this.S, 0, -5.5 * this.S], this.RY, this.RX);
        const B = this.project([g * this.S, 0, 5.5 * this.S], this.RY, this.RX);
        this.ctx.beginPath();
        this.ctx.moveTo(A[0], A[1]);
        this.ctx.lineTo(B[0], B[1]);
        this.ctx.stroke();

        const C = this.project([-5.5 * this.S, 0, g * this.S], this.RY, this.RX);
        const D = this.project([6.5 * this.S, 0, g * this.S], this.RY, this.RX);
        this.ctx.beginPath();
        this.ctx.moveTo(C[0], C[1]);
        this.ctx.lineTo(D[0], D[1]);
        this.ctx.stroke();
      }

      for (const edge of this.E) {
        const A = this.V[edge[0]];
        const B = this.V[edge[1]];
        if (edge[2]) {
          this.drawSegment(A, B, true);
          continue;
        }
        const ya = A[1];
        const yb = B[1];
        if (ya <= bh && yb <= bh) {
          this.drawSegment(A, B, true);
        } else if (ya > bh && yb > bh) {
          this.drawSegment(A, B, false);
        } else {
          const tt = (bh - ya) / (yb - ya);
          const M = [A[0] + (B[0] - A[0]) * tt, bh, A[2] + (B[2] - A[2]) * tt];
          if (ya <= bh) {
            this.drawSegment(A, M, true);
            this.drawSegment(M, B, false);
          } else {
            this.drawSegment(A, M, false);
            this.drawSegment(M, B, true);
          }
        }
      }

      if (bh >= this.V[40][1]) {
        const pLF = this.project(this.V[43], this.RY, this.RX);
        const pLR = this.project(this.V[40], this.RY, this.RX);
        const pRF = this.project(this.V[42], this.RY, this.RX);
        const pRR = this.project(this.V[41], this.RY, this.RX);
        const pPeakF = this.project(this.V[53], this.RY, this.RX);
        const pPeakR = this.project(this.V[52], this.RY, this.RX);

        this.ctx.fillStyle = 'rgba(220, 216, 208, 0.12)';
        this.ctx.beginPath();
        this.ctx.moveTo(pLF[0], pLF[1]);
        this.ctx.lineTo(pRF[0], pRF[1]);
        this.ctx.lineTo(pPeakF[0], pPeakF[1]);
        this.ctx.closePath();
        this.ctx.fill();

        this.ctx.fillStyle = 'rgba(200, 168, 112, 0.16)';
        this.ctx.beginPath();
        this.ctx.moveTo(pLF[0], pLF[1]);
        this.ctx.lineTo(pPeakF[0], pPeakF[1]);
        this.ctx.lineTo(pPeakR[0], pPeakR[1]);
        this.ctx.lineTo(pLR[0], pLR[1]);
        this.ctx.closePath();
        this.ctx.fill();

        this.ctx.fillStyle = 'rgba(200, 168, 112, 0.11)';
        this.ctx.beginPath();
        this.ctx.moveTo(pRF[0], pRF[1]);
        this.ctx.lineTo(pPeakF[0], pPeakF[1]);
        this.ctx.lineTo(pPeakR[0], pPeakR[1]);
        this.ctx.lineTo(pRR[0], pRR[1]);
        this.ctx.closePath();
        this.ctx.fill();
      }

      if (bh > 0.05 && bh < this.maxYm * 1.02) {
        const fc = [
          [this.V[4][0], bh, this.V[4][2]],
          [this.V[5][0], bh, this.V[5][2]],
          [this.V[6][0], bh, this.V[6][2]],
          [this.V[7][0], bh, this.V[7][2]]
        ];
        this.ctx.beginPath();
        for (let r = 0; r < 4; r++) {
          const q = this.project(fc[r], this.RY, this.RX);
          if (r === 0) this.ctx.moveTo(q[0], q[1]);
          else this.ctx.lineTo(q[0], q[1]);
        }
        this.ctx.closePath();
        this.ctx.lineWidth = 1.9;
        this.ctx.strokeStyle = 'rgba(231, 209, 165, 0.95)';
        this.ctx.shadowBlur = 12;
        this.ctx.shadowColor = 'rgba(200, 168, 112, 0.85)';
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
      }

      for (let v = 0; v < this.V.length; v++) {
        if (this.V[v][1] > bh + 0.02 && v >= 4) continue;
        const q = this.project(this.V[v], this.RY, this.RX);
        this.ctx.beginPath();
        this.ctx.arc(q[0], q[1], Math.max(1.2, q[3] * 0.022), 0, 6.283);
        this.ctx.fillStyle = (v === 52 || v === 53) ? '#f0dcaf' : 'rgba(227, 207, 168, 0.9)';
        this.ctx.fill();
      }

      this.rafId = requestAnimationFrame(renderFrame);
    };
    this.rafId = requestAnimationFrame(renderFrame);
  }
}
