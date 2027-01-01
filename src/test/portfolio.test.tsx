import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { applyPointerTarget, computeLightProjection, createTiltBody, releaseTiltBody, stepTiltBody } from '../lib/springPhysics';
import { applyThemeToDocument, themes, type ThemeName } from '../theme/themes';

const mockMatchMedia = (reducedMotion = false, desktop = true) => {
  window.matchMedia = vi.fn().mockImplementation((q: string) => ({
    matches: q.includes('prefers-reduced-motion') ? reducedMotion : q.includes('min-width') ? desktop : false,
    media: q,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

const mockRect = (el: Element, vals: Partial<DOMRect>) =>
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    top: 0, left: 0, bottom: 0, right: 0, width: 0, height: 0, x: 0, y: 0, toJSON: () => ({}), ...vals,
  });

describe('Mohammed Faisal Pasha Portfolio', () => {
  beforeEach(() => {
    mockMatchMedia(false, false);
    vi.restoreAllMocks();
  });

  it('renders identity, single H1, 10 repositories, 7 live demos, ZIP, Experience internship, and Resume links', async () => {
    const { container } = render(<App />);
    const mainCss = readFileSync(resolve(process.cwd(), 'src/styles/main.css'), 'utf8');
    expect(mainCss).toContain('filter: blur(84px)');
    expect(mainCss).toContain('@keyframes ambient-drift-a');
    expect(mainCss).toContain("font-variation-settings: 'SOFT' 100, 'WONK' 1");

    const backdrop = container.querySelector('.ambient-backdrop');
    expect(backdrop).toHaveAttribute('aria-hidden', 'true');
    expect(backdrop?.querySelectorAll('.ambient-orb')).toHaveLength(3);
    expect(container.querySelector('.skip-link')).toHaveAttribute('href', '#main');

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('I turn complex data into intelligent systems people can rely on.');

    const exp = document.getElementById('experience')!;
    expect(exp).toBeInTheDocument();
    expect(within(exp).getByText('AI & ML Intern — AI & ML Application Development')).toBeInTheDocument();
    expect(within(exp).getByText('SkyllX Technologies Pvt. Ltd.')).toBeInTheDocument();
    expect(within(exp).getByText('Bengaluru, India · Hybrid (4 Months)')).toBeInTheDocument();
    expect(within(exp).getByText(/Jan 2027 — May 2027 \(Expected\)/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Experience$/i })).toHaveAttribute('href', '#experience');
    const resumeLinks = screen.getAllByRole('link', { name: /Resume/i });
    expect(resumeLinks.length).toBeGreaterThanOrEqual(3);
    resumeLinks.forEach((l) => {
      expect(l).toHaveAttribute('href', expect.stringContaining('resume.pdf'));
      expect(l).toHaveAttribute('target', '_blank');
      expect(l).toHaveAttribute('rel', 'noopener noreferrer');
    });

    const edu = document.getElementById('education')!;
    expect(within(edu).getByText(/Currently Pursuing \(2023–2027\)/i)).toBeInTheDocument();
    expect(within(edu).getByText('7.8 / 10')).toBeInTheDocument();

    const skills = document.getElementById('skills')!;
    for (const lang of ['English', 'Spanish', 'Kannada', 'Urdu', 'Hindi']) expect(within(skills).getByText(lang)).toBeInTheDocument();
    expect(skills.querySelectorAll('progress, [role="progressbar"]')).toHaveLength(0);

    expect(screen.queryByText(/Fig\.\s*01/i)).toBeNull();
    expect(document.querySelector('.hero__figure figcaption')).toBeNull();

    const shell = document.querySelector('.hero-video-shell') as HTMLElement;
    const video = document.querySelector('.hero-video') as HTMLVideoElement;
    expect(video).toHaveAttribute('src', expect.stringContaining('media/hero-pipeline.mp4'));
    expect(video.loop).toBe(true);
    expect(video.muted).toBe(true);
    expect(screen.getByRole('button', { name: /Hover over video to play audio/i })).toHaveAttribute('aria-pressed', 'false');

    await act(async () => { fireEvent.pointerEnter(shell, { pointerType: 'mouse' }); await Promise.resolve(); });
    expect(video.muted).toBe(false);
    expect(screen.getByRole('button', { name: /Mute video audio/i })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.pointerLeave(shell, { pointerType: 'mouse' });
    expect(video.muted).toBe(true);
    expect(screen.getByRole('button', { name: /Hover over video to play audio/i })).toHaveAttribute('aria-pressed', 'false');

    fireEvent(video, new Event('waiting'));
    expect(document.querySelector('.packet-loader')).toBeInTheDocument();
    expect(document.querySelector('.hero-video__buffer')).toHaveAttribute('role', 'status');
    fireEvent(video, new Event('canplay'));
    expect(document.querySelector('.packet-loader')).toBeNull();

    const expectedRepos = [
      'https://github.com/Mr-Faisal-0/Linguaflow', 'https://github.com/Mr-Faisal-0/PennyPilot',
      'https://github.com/Mr-Faisal-0/ProcessX', 'https://github.com/Mr-Faisal-0/StockForge',
      'https://github.com/Mr-Faisal-0/RouteWise', 'https://github.com/Mr-Faisal-0/LibriCore',
      'https://github.com/Mr-Faisal-0/skillzen-ai-v2', 'https://github.com/Mr-Faisal-0/ObsidianSentinel-',
      'https://github.com/Mr-Faisal-0/SovereignMesh', 'https://github.com/Mr-Faisal-0/Aegisquant',
    ];
    const repoLinks = screen.getAllByRole('link', { name: /View repository/i });
    expect(repoLinks).toHaveLength(10);
    expectedRepos.forEach((url, i) => {
      expect(repoLinks[i]).toHaveAttribute('href', url);
      expect(repoLinks[i]).toHaveAttribute('target', '_blank');
      expect(repoLinks[i]).toHaveAttribute('rel', 'noopener noreferrer');
    });

    const expectedDemos = [
      [/Live demo of LINGUAFLOW/i, 'https://mr-faisal-0.github.io/Linguaflow/'],
      [/Live demo of PennyPilot/i, 'https://mr-faisal-0.github.io/PennyPilot/'],
      [/Live demo of ProcessX/i, 'https://mr-faisal-0.github.io/ProcessX/'],
      [/Live demo of StockForge/i, 'https://mr-faisal-0.github.io/StockForge/'],
      [/Live demo of RouteWise/i, 'https://mr-faisal-0.github.io/RouteWise/'],
      [/Live demo of LibriCore/i, 'https://mr-faisal-0.github.io/LibriCore/'],
      [/Live demo of SkillZen AI v2\.0/i, 'https://mr-faisal-0.github.io/skillzen-ai-v2/'],
    ] as const;
    expectedDemos.forEach(([pat, url]) => {
      const link = screen.getByRole('link', { name: pat });
      expect(link).toHaveAttribute('href', url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    const zipLink = screen.getByRole('link', { name: /Download ZIP source archive for LINGUAFLOW/i });
    expect(zipLink).toHaveAttribute('href', expect.stringContaining('downloads/Linguaflow-main.zip'));
    expect(zipLink).toHaveAttribute('download', 'Linguaflow-main.zip');
    expect(screen.getByText('CONCEPTUAL TOPOLOGY // PHASE 1 CORE')).toBeInTheDocument();
    expect(screen.getByText('47 Languages')).toBeInTheDocument();
    expect(screen.getByText('40 / 30 / 20 / 10%')).toBeInTheDocument();
    expect(screen.getByText(/not a live application screenshot/i)).toBeInTheDocument();
    for (const stage of ['Frame', 'Build', 'Evaluate', 'Ship']) expect(screen.getByRole('heading', { name: stage })).toBeInTheDocument();
    expect(screen.getByText('Applied Machine Learning & NLP Pipelines')).toBeInTheDocument();
    expect(screen.getByText(/APPLIED INTELLIGENCE, MADE USEFUL\. · Palette: Sovereign Trust/i)).toBeInTheDocument();
    expect(container.querySelectorAll('.project-card a a')).toHaveLength(0);
    expect(container.textContent).not.toMatch(/(?:\+91[\s-]?)?[6-9]\d{9}\b/);
  });

  it('handles Welcome layer reversible offscreen inert/aria-hidden and reduced motion', async () => {
    render(<App />);
    const welcome = document.getElementById('top')!;
    expect(welcome).not.toHaveAttribute('aria-hidden', 'true');
    expect(welcome).not.toHaveAttribute('inert');

    mockRect(welcome, { top: -920, bottom: -20, height: 900, width: 1200, right: 1200, y: -920 });
    fireEvent.scroll(window);
    await waitFor(() => {
      expect(welcome).toHaveAttribute('aria-hidden', 'true');
      expect(welcome).toHaveAttribute('inert');
    });

    mockRect(welcome, { top: 0, bottom: 900, height: 900, width: 1200, right: 1200 });
    fireEvent.scroll(window);
    await waitFor(() => {
      expect(welcome).not.toHaveAttribute('aria-hidden');
      expect(welcome).not.toHaveAttribute('inert');
    });
  });

  it('renders static Welcome under prefers-reduced-motion: reduce', () => {
    mockMatchMedia(true, true);
    const { container } = render(<App />);
    expect(document.getElementById('top')!).toHaveClass('welcome--static');
    expect(container.querySelector('.scroll-progress')).toBeNull();
  });

  it('operates mobile navigation menu and restores focus on Escape', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('primary-nav')).toHaveClass('is-open');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('primary-nav')).not.toHaveClass('is-open');
    expect(document.activeElement).toBe(toggle);
  });

  it('expands lazy 5-stage case study and navigates carousel via buttons, dots, and arrows', () => {
    render(<App />);
    expect(document.querySelectorAll('.case-drawer__panel')).toHaveLength(0);
    const trigger = screen.getByRole('button', { name: /Expand full 5-stage engineering breakdown/i });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(document.querySelectorAll('.case-drawer__panel')).toHaveLength(1);

    const carousel = screen.getByRole('region', { name: /Additional engineering projects/i });
    expect(carousel).toHaveAttribute('aria-roledescription', 'carousel');
    expect(within(carousel).getByText('1 of 9')).toBeInTheDocument();
    expect(within(carousel).getByRole('heading', { name: 'PennyPilot' })).toBeInTheDocument();

    fireEvent.click(within(carousel).getByRole('button', { name: /Next project/i }));
    expect(within(carousel).getByText('2 of 9')).toBeInTheDocument();
    fireEvent.keyDown(within(carousel).getByRole('button', { name: /Next project/i }), { key: 'ArrowRight' });
    expect(within(carousel).getByText('3 of 9')).toBeInTheDocument();
    fireEvent.click(within(carousel).getByRole('button', { name: /Previous project/i }));
    expect(within(carousel).getByText('2 of 9')).toBeInTheDocument();

    const dot9 = within(carousel).getByRole('button', { name: /Show Aegisquant/i });
    fireEvent.click(dot9);
    expect(within(carousel).getByText('9 of 9')).toBeInTheDocument();
    expect(within(carousel).getByText('10')).toBeInTheDocument();

    fireEvent.keyDown(dot9, { key: 'ArrowLeft' });
    expect(within(carousel).getByText('8 of 9')).toBeInTheDocument();
  });

  it('filters Credentials accurately, verifies genuine certificates, and operates lightbox', () => {
    render(<App />);
    const section = document.getElementById('credentials')!;
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(19);
    expect(within(section).getAllByRole('img')).toHaveLength(19);

    const verifyLinks = within(section).getAllByRole('link', { name: /Verify credential/i });
    expect(verifyLinks.map((el) => el.getAttribute('href'))).toEqual([
      'https://unstop.com/certificate-preview/a861b322-b5e1-4e5c-b95d-3e3d5d54c637',
      'https://academy.claude.com/verify/a2fb175a67270f4b296106eb185bc366',
      'https://academy.claude.com/verify/63fe69afdefb03333845318ba1270af7',
      'https://academy.claude.com/verify/1fc0dfbab420f5a88f6adfbd3435135c',
      'https://academy.claude.com/verify/17f2885aa1af8a945e9deeeb4b1c947a',
      'https://www.credly.com/badges/7888fd46-ac81-4bcc-be26-e66924dbeb95',
    ]);

    fireEvent.click(within(section).getByRole('button', { name: /Course completions/i }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(15);
    expect(within(section).getByText('Apply AI at Work')).toBeInTheDocument();
    expect(within(section).getByText('AI for All: From Basics to GenAI Practice')).toBeInTheDocument();
    expect(within(section).getByText('Databricks Accredited Generative AI Fundamentals')).toBeInTheDocument();
    expect(within(section).getByText('Essentials of Prompt Engineering')).toBeInTheDocument();
    expect(within(section).getByText('Claude Code 101')).toBeInTheDocument();

    fireEvent.click(within(section).getByRole('button', { name: /Competitions & hackathons/i }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(within(section).getByText('CodeElitePune — Hack With Pune')).toBeInTheDocument();
    expect(within(section).getByText('2nd Place — Django Hackathon')).toBeInTheDocument();

    fireEvent.click(within(section).getByRole('button', { name: /Other recognitions/i }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(within(section).getByText('Gemini for Bharat Challenge')).toBeInTheDocument();
    expect(within(section).getByText('3rd Round Participant — Ideation Program')).toBeInTheDocument();

    fireEvent.click(within(section).getByRole('button', { name: /^All$/i }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(19);

    const edu = document.getElementById('education')!;
    for (const title of [
      'Apply AI at Work',
      'CodeElitePune — Hack With Pune',
      'AI for All: From Basics to GenAI Practice',
      'Databricks Accredited Generative AI Fundamentals',
      'Essentials of Prompt Engineering',
      'Claude Code 101',
    ]) {
      expect(within(edu).getByText(title)).toBeInTheDocument();
    }

    const inspectBtns = within(section).getAllByRole('button', { name: /Inspect certificate image/i });
    expect(inspectBtns).toHaveLength(19);
    fireEvent.click(inspectBtns[0]);

    let dialog = screen.getByRole('dialog');
    expect(dialog.parentElement).toBe(document.body);
    expect(section.contains(dialog)).toBe(false);
    expect(document.body.style.overflow).toBe('hidden');
    expect(within(dialog).getByText('Apply AI at Work')).toBeInTheDocument();
    expect(dialog.querySelector('.lightbox__caption')).toHaveTextContent(/OpenAI Academy \(ID: 205691642\)/i);

    fireEvent.click(within(dialog).getByRole('button', { name: /Next certificate/i }));
    expect(within(dialog).getByText('CodeElitePune — Hack With Pune')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(within(dialog).getByText('AI for All: From Basics to GenAI Practice')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(within(dialog).getByText('CodeElitePune — Hack With Pune')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(inspectBtns[0]);

    inspectBtns.forEach((btn, idx) => {
      fireEvent.click(btn);
      dialog = screen.getByRole('dialog');
      expect(within(dialog).getByText(new RegExp(`· ${idx + 1} of 19`))).toBeInTheDocument();
      fireEvent.click(idx % 2 === 0 ? dialog.querySelector('.lightbox__close')! : dialog.querySelector('.lightbox__backdrop')!);
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  it('copies primary email with live status announcement and handles clipboard errors', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Copy email/i }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('mohammedfaisalpasha0@gmail.com');
      expect(screen.getByRole('status')).toHaveTextContent('Copied mohammedfaisalpasha0@gmail.com to clipboard.');
    });

    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) } });
    fireEvent.click(screen.getByRole('button', { name: /Email copied|Copy email/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/Could not access clipboard/i));
  });

  it('integrates damped spring-damper 3D physics, touch press/swipe momentum, and light shadow projection', () => {
    const body = createTiltBody();
    applyPointerTarget(body, 0.9, 0.1, 6, true, true);
    expect(body.tz.target).toBe(-7);
    expect(body.tz.velocity).toBeLessThan(0);
    expect(body.ry.target).toBeCloseTo(4.8, 1);
    expect(body.rx.target).toBeCloseTo(4.8, 1);

    for (let i = 0; i < 12; i++) stepTiltBody(body, 1 / 60);
    expect(body.ry.value).toBeGreaterThan(1.5);
    expect(body.tz.value).toBeLessThan(-1);
    const proj = computeLightProjection(body);
    expect(proj.shadowX).toBeLessThan(0);
    expect(proj.parallaxX).toBeGreaterThan(0);

    releaseTiltBody(body, 600, -400, true);
    expect(body.ry.velocity).toBeGreaterThan(15);
    expect(body.tz.velocity).toBeGreaterThan(0);

    let active = true;
    for (let i = 0; i < 180 && active; i++) active = stepTiltBody(body, 1 / 60);
    expect(active).toBe(false);
    expect(body.rx.value).toBe(0);
    expect(body.ry.value).toBe(0);
    expect(body.tz.value).toBe(0);
    expect(body.scale.value).toBe(1);
    expect(body.gx).toBe(50);
    expect(body.gy).toBe(50);
  });

  it('applies 3D floating tilt & glare variables on pointer/touch and stays inert under reduced motion', async () => {
    mockMatchMedia(false, true);
    const { unmount } = render(<App />);
    const featured = document.querySelector('.featured-case') as HTMLElement;
    expect(featured).toHaveClass('glass-surface');
    expect(featured).toHaveAttribute('data-tilt');
    mockRect(featured, { width: 400, height: 200, right: 400, bottom: 200 });

    fireEvent.pointerMove(featured, { clientX: 300, clientY: 50, pointerType: 'mouse' });
    await waitFor(() => {
      expect(featured.dataset.physics).toBe('active');
      expect(featured.dataset.tilting).toBe('true');
      expect(featured.style.getPropertyValue('--tilt-y')).not.toBe('0deg');
      expect(featured.style.getPropertyValue('--shadow-x')).not.toBe('');
    });
    const welcome = document.getElementById('top')!;
    mockRect(welcome, { width: 1000, height: 800, right: 1000, bottom: 800 });
    fireEvent.pointerMove(welcome, { clientX: 250, clientY: 400, pointerType: 'mouse' });
    expect(welcome.style.getPropertyValue('--spot-x')).toBe('25.0%');
    expect(welcome.style.getPropertyValue('--spot-y')).toBe('50.0%');
    fireEvent.pointerUp(document);
    expect(featured.dataset.tilting).toBeUndefined();

    fireEvent.pointerDown(featured, { clientX: 100, clientY: 160, pointerType: 'touch' });
    await waitFor(() => {
      expect(featured.dataset.tilting).toBe('true');
      expect(featured.dataset.physics).toBe('active');
    });
    fireEvent.pointerUp(document);
    unmount();

    mockMatchMedia(true, true);
    render(<App />);
    const staticFeatured = document.querySelector('.featured-case') as HTMLElement;
    mockRect(staticFeatured, { width: 400, height: 200, right: 400, bottom: 200 });
    fireEvent.pointerMove(staticFeatured, { clientX: 300, clientY: 50, pointerType: 'mouse' });
    expect(staticFeatured.dataset.tilting).toBeUndefined();
  });

  it('applies all 6 themes dynamically via a single theme key', () => {
    const names = Object.keys(themes) as ThemeName[];
    expect(names).toHaveLength(6);
    for (const name of names) {
      applyThemeToDocument(name);
      expect(document.documentElement.dataset.theme).toBe(name);
      expect(document.documentElement.style.getPropertyValue('--color-anchor')).toBe(themes[name].core.anchor);
      expect(document.documentElement.style.getPropertyValue('--color-canvas')).toBe(themes[name].core.canvas);
    }
    applyThemeToDocument('sovereign-trust');
  });

  it('shows the packet-filling-page buffer loader immediately when ?bufferPreview=1 is active', () => {
    window.history.replaceState(null, '', '/?bufferPreview=1');
    try {
      render(<App />);
      const loader = document.querySelector('.hero-video__buffer .packet-loader');
      expect(loader).toBeInTheDocument();
      expect(screen.getByText('Buffering stream')).toBeInTheDocument();
      expect(loader?.querySelectorAll('.packet-dot')).toHaveLength(3);
      expect(loader?.querySelector('.packet-page__frame')).toBeInTheDocument();
      expect(loader?.querySelectorAll('.packet-page__fill')).toHaveLength(3);
    } finally {
      window.history.replaceState(null, '', '/');
    }
  });

  it('enforces cursor-only hover audio (including blocked autoplay fallback) and mobile long-press audio', async () => {
    vi.useFakeTimers();
    try {
      mockMatchMedia(false, false);
      render(<App />);
      const shell = document.querySelector('.hero-video-shell') as HTMLElement;
      const video = document.querySelector('.hero-video') as HTMLVideoElement;
      expect(video.muted).toBe(true);

      fireEvent.pointerEnter(shell, { pointerType: 'touch' });
      expect(video.muted).toBe(true);

      fireEvent.pointerDown(shell, { pointerType: 'touch', clientX: 100, clientY: 100, pointerId: 1 });
      act(() => { vi.advanceTimersByTime(150); });
      fireEvent.pointerUp(shell, { pointerType: 'touch', pointerId: 1 });
      expect(video.muted).toBe(true);

      fireEvent.pointerDown(shell, { pointerType: 'touch', clientX: 100, clientY: 100, pointerId: 2 });
      fireEvent.pointerMove(shell, { pointerType: 'touch', clientX: 100, clientY: 130, pointerId: 2 });
      act(() => { vi.advanceTimersByTime(500); });
      expect(video.muted).toBe(true);
      fireEvent.pointerUp(shell, { pointerType: 'touch', pointerId: 2 });

      fireEvent.pointerDown(shell, { pointerType: 'touch', clientX: 120, clientY: 120, pointerId: 3 });
      await act(async () => { vi.advanceTimersByTime(400); await Promise.resolve(); });
      expect(video.muted).toBe(false);
      expect(shell).toHaveClass('is-audio-active');

      fireEvent.pointerUp(shell, { pointerType: 'touch', pointerId: 3 });
      expect(video.muted).toBe(true);
      expect(shell).not.toHaveClass('is-audio-active');

      act(() => { vi.advanceTimersByTime(800); });

      const playSpy = vi
        .spyOn(video, 'play')
        .mockRejectedValueOnce(new DOMException('Autoplay blocked', 'NotAllowedError'))
        .mockResolvedValue(undefined);

      await act(async () => { fireEvent.pointerEnter(shell, { pointerType: 'mouse' }); await Promise.resolve(); });
      expect(video.muted).toBe(true);
      expect(screen.getByText('Click for audio')).toBeInTheDocument();

      await act(async () => { fireEvent.pointerDown(shell, { pointerType: 'mouse' }); await Promise.resolve(); });
      expect(video.muted).toBe(false);
      expect(playSpy).toHaveBeenCalled();

      fireEvent.pointerLeave(shell, { pointerType: 'mouse' });
      expect(video.muted).toBe(true);

      const audioBtn = screen.getByRole('button', { name: /Hover over video to play audio/i });
      await act(async () => { fireEvent.click(audioBtn, { detail: 0 }); await Promise.resolve(); });
      expect(video.muted).toBe(false);
      fireEvent.blur(shell);
      expect(video.muted).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
