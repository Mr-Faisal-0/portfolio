import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import {
  applyPointerTarget,
  computeLightProjection,
  createTiltBody,
  releaseTiltBody,
  stepTiltBody,
} from '../lib/springPhysics';
import { applyThemeToDocument, themes, type ThemeName } from '../theme/themes';

function mockMatchMedia(reducedMotion = false, desktop = true) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('prefers-reduced-motion')
      ? reducedMotion
      : query.includes('min-width')
        ? desktop
        : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe('Mohammed Faisal Pasha Portfolio', () => {
  beforeEach(() => {
    mockMatchMedia(false, false);
    vi.restoreAllMocks();
  });

  it('renders identity, single H1, 10 repositories, 7 live demos, ZIP, hidden Experience, and Resume links', async () => {
    const { container } = render(<App />);

    // Single H1 invariant
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      'I turn complex data into intelligent systems people can rely on.',
    );

    // Hidden Experience invariant & active Resume links invariant
    expect(document.getElementById('experience')).toBeNull();
    expect(screen.queryByRole('link', { name: /^Experience$/i })).toBeNull();
    const resumeLinks = screen.getAllByRole('link', { name: /Resume/i });
    expect(resumeLinks.length).toBeGreaterThanOrEqual(3);
    resumeLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', expect.stringContaining('resume.pdf'));
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    // Education in-progress & CGPA invariant
    const edu = document.getElementById('education')!;
    expect(edu).toBeInTheDocument();
    expect(within(edu).getByText(/Currently Pursuing \(2023–2027\)/i)).toBeInTheDocument();
    expect(within(edu).getByText('7.8 / 10')).toBeInTheDocument();

    // Spoken languages present without percentage bars
    const skills = document.getElementById('skills')!;
    for (const lang of ['English', 'Spanish', 'Kannada', 'Urdu', 'Hindi']) {
      expect(within(skills).getByText(lang)).toBeInTheDocument();
    }
    expect(skills.querySelectorAll('progress, [role="progressbar"]')).toHaveLength(0);

    // Hero figure caption ("Fig. 01 ...") removed below video window
    expect(screen.queryByText(/Fig\.\s*01/i)).toBeNull();
    expect(document.querySelector('.hero__figure figcaption')).toBeNull();

    // Hero 10s looping video: muted by default, plays audio ONLY on cursor hover or mobile long press
    const videoShell = document.querySelector('.hero-video-shell') as HTMLElement;
    const video = document.querySelector('.hero-video') as HTMLVideoElement;
    expect(videoShell).toBeInTheDocument();
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute('src', expect.stringContaining('media/hero-pipeline.mp4'));
    expect(video.loop).toBe(true);
    expect(video.muted).toBe(true);

    const audioBtn = screen.getByRole('button', { name: /Hover over video to play audio/i });
    expect(audioBtn).toHaveAttribute('aria-pressed', 'false');

    // Cursor enters video -> audio unmutes; cursor leaves -> mutes immediately
    await act(async () => {
      fireEvent.pointerEnter(videoShell, { pointerType: 'mouse' });
      await Promise.resolve();
    });
    expect(video.muted).toBe(false);
    expect(screen.getByRole('button', { name: /Mute video audio/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    fireEvent.pointerLeave(videoShell, { pointerType: 'mouse' });
    expect(video.muted).toBe(true);
    expect(screen.getByRole('button', { name: /Hover over video to play audio/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );

    fireEvent(video, new Event('waiting'));
    expect(document.querySelector('.packet-loader')).toBeInTheDocument();
    expect(document.querySelector('.hero-video__buffer')).toHaveAttribute('role', 'status');
    fireEvent(video, new Event('canplay'));
    expect(document.querySelector('.packet-loader')).toBeNull();

    // All 10 exact GitHub repo links present with safe external attributes
    const expectedUrls = [
      'https://github.com/Mr-Faisal-0/Linguaflow',
      'https://github.com/Mr-Faisal-0/PennyPilot',
      'https://github.com/Mr-Faisal-0/ProcessX',
      'https://github.com/Mr-Faisal-0/StockForge',
      'https://github.com/Mr-Faisal-0/RouteWise',
      'https://github.com/Mr-Faisal-0/LibriCore',
      'https://github.com/Mr-Faisal-0/skillzen-ai-v2',
      'https://github.com/Mr-Faisal-0/ObsidianSentinel-',
      'https://github.com/Mr-Faisal-0/SovereignMesh',
      'https://github.com/Mr-Faisal-0/Aegisquant',
    ];
    const repoLinks = screen.getAllByRole('link', { name: /View repository/i });
    expect(repoLinks).toHaveLength(10);
    expectedUrls.forEach((url, idx) => {
      expect(repoLinks[idx]).toHaveAttribute('href', url);
      expect(repoLinks[idx]).toHaveAttribute('target', '_blank');
      expect(repoLinks[idx]).toHaveAttribute('rel', 'noopener noreferrer');
    });

    // Verified GitHub Pages live demos (LINGUAFLOW + PennyPilot + ProcessX + StockForge + RouteWise + LibriCore + SkillZen AI v2.0)
    const expectedDemos = [
      [/Live demo of LINGUAFLOW/i, 'https://mr-faisal-0.github.io/Linguaflow/'],
      [/Live demo of PennyPilot/i, 'https://mr-faisal-0.github.io/PennyPilot/'],
      [/Live demo of ProcessX/i, 'https://mr-faisal-0.github.io/ProcessX/'],
      [/Live demo of StockForge/i, 'https://mr-faisal-0.github.io/StockForge/'],
      [/Live demo of RouteWise/i, 'https://mr-faisal-0.github.io/RouteWise/'],
      [/Live demo of LibriCore/i, 'https://mr-faisal-0.github.io/LibriCore/'],
      [/Live demo of SkillZen AI v2\.0/i, 'https://mr-faisal-0.github.io/skillzen-ai-v2/'],
    ] as const;
    expectedDemos.forEach(([namePattern, url]) => {
      const link = screen.getByRole('link', { name: namePattern });
      expect(link).toHaveAttribute('href', url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    const zipLink = screen.getByRole('link', { name: /Download ZIP source archive for LINGUAFLOW/i });
    expect(zipLink).toHaveAttribute('href', expect.stringContaining('downloads/Linguaflow-main.zip'));
    expect(zipLink).toHaveAttribute('download', 'Linguaflow-main.zip');

    // LINGUAFLOW featured architecture & SkillZen AI source-verified weights
    expect(screen.getByText('47 Languages')).toBeInTheDocument();
    expect(screen.getByText('40 / 30 / 20 / 10%')).toBeInTheDocument();
    expect(screen.getByText(/not a live application screenshot/i)).toBeInTheDocument();

    // No nested anchors inside project cards
    container.querySelectorAll('.project-card a a').forEach(() => {
      throw new Error('Nested anchor found inside .project-card');
    });

    // No phone number anywhere in rendered document text
    expect(container.textContent).not.toMatch(/(?:\+91[\s-]?)?[6-9]\d{9}\b/);
  });

  it('handles Welcome layer reversible offscreen inert/aria-hidden and reduced motion', async () => {
    render(<App />);
    const welcome = document.getElementById('top')!;
    expect(welcome).not.toHaveAttribute('aria-hidden', 'true');
    expect(welcome).not.toHaveAttribute('inert');

    // Simulate scrolling completely past Welcome layer
    vi.spyOn(welcome, 'getBoundingClientRect').mockReturnValue({
      top: -920,
      bottom: -20,
      height: 900,
      left: 0,
      right: 1200,
      width: 1200,
      x: 0,
      y: -920,
      toJSON: () => ({}),
    });
    fireEvent.scroll(window);

    await waitFor(() => {
      expect(welcome).toHaveAttribute('aria-hidden', 'true');
      expect(welcome).toHaveAttribute('inert');
    });

    // Scroll back up to top: Welcome restores cleanly
    vi.spyOn(welcome, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 900,
      height: 900,
      left: 0,
      right: 1200,
      width: 1200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
    fireEvent.scroll(window);

    await waitFor(() => {
      expect(welcome).not.toHaveAttribute('aria-hidden');
      expect(welcome).not.toHaveAttribute('inert');
    });
  });

  it('renders static Welcome under prefers-reduced-motion: reduce', () => {
    mockMatchMedia(true, true);
    const { container } = render(<App />);
    const welcome = document.getElementById('top')!;
    expect(welcome).toHaveClass('welcome--static');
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

  it('expands 5-stage case study and navigates carousel via buttons, dots, and arrows', () => {
    render(<App />);

    // Featured LINGUAFLOW drawer
    const featuredTrigger = screen.getByRole('button', {
      name: /Expand full 5-stage engineering breakdown/i,
    });
    expect(featuredTrigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(featuredTrigger);
    expect(featuredTrigger).toHaveAttribute('aria-expanded', 'true');

    // Carousel accessibility & navigation across all 9 secondary systems
    const carousel = screen.getByRole('region', { name: /Additional engineering projects/i });
    expect(carousel).toHaveAttribute('aria-roledescription', 'carousel');
    expect(within(carousel).getByText('1 of 9')).toBeInTheDocument();
    expect(within(carousel).getByRole('heading', { name: 'PennyPilot' })).toBeInTheDocument();

    const nextBtn = within(carousel).getByRole('button', { name: /Next project/i });
    fireEvent.click(nextBtn);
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

    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(14);
    // All 14 certificate images + 5 verified external links (4 Claude Academy + 1 Credly)
    expect(within(section).getAllByRole('img')).toHaveLength(14);
    const verifyLinks = within(section).getAllByRole('link', { name: /Verify credential/i });
    expect(verifyLinks).toHaveLength(5);
    expect(verifyLinks.map((el) => el.getAttribute('href'))).toEqual([
      'https://academy.claude.com/verify/a2fb175a67270f4b296106eb185bc366',
      'https://academy.claude.com/verify/63fe69afdefb03333845318ba1270af7',
      'https://academy.claude.com/verify/1fc0dfbab420f5a88f6adfbd3435135c',
      'https://academy.claude.com/verify/17f2885aa1af8a945e9deeeb4b1c947a',
      'https://www.credly.com/badges/7888fd46-ac81-4bcc-be26-e66924dbeb95',
    ]);

    fireEvent.click(within(section).getByRole('button', { name: /Course completions/i }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(11);
    expect(within(section).getByText('Claude Code 101')).toBeInTheDocument();
    expect(
      within(section).getByText('Building effective human-agent teams (beta)'),
    ).toBeInTheDocument();
    expect(within(section).getByText('Claude 101')).toBeInTheDocument();
    expect(
      within(section).getByText('Introduction to Generative AI - Art of the Possible'),
    ).toBeInTheDocument();

    fireEvent.click(within(section).getByRole('button', { name: /Competitions & hackathons/i }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(1);
    expect(within(section).getByText('2nd Place — Django Hackathon')).toBeInTheDocument();

    fireEvent.click(within(section).getByRole('button', { name: /Other recognitions/i }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(within(section).getByText('Gemini for Bharat Challenge')).toBeInTheDocument();
    expect(
      within(section).getByText('3rd Round Participant — Ideation Program'),
    ).toBeInTheDocument();

    fireEvent.click(within(section).getByRole('button', { name: /^All$/i }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(14);

    // Education & Milestones ledger includes the new Dec 2026 credentials automatically
    const edu = document.getElementById('education')!;
    expect(within(edu).getByText('Claude Code 101')).toBeInTheDocument();
    expect(within(edu).getByText('Building effective human-agent teams (beta)')).toBeInTheDocument();
    expect(within(edu).getByText('Claude 101')).toBeInTheDocument();
    expect(within(edu).getByText('Gemini for Bharat Challenge')).toBeInTheDocument();

    // Open Lightbox on first certificate image, confirm portal onto document.body, step next/prev, and close with Escape
    const inspectBtns = within(section).getAllByRole('button', {
      name: /Inspect certificate image/i,
    });
    expect(inspectBtns).toHaveLength(14);
    fireEvent.click(inspectBtns[0]);

    let dialog = screen.getByRole('dialog');
    expect(dialog.parentElement).toBe(document.body);
    expect(section.contains(dialog)).toBe(false);
    expect(document.body.style.overflow).toBe('hidden');
    expect(within(dialog).getByText('Claude Code 101')).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: /Next certificate/i }));
    expect(within(dialog).getByText('Building effective human-agent teams (beta)')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(within(dialog).getByText('Claude 101')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(within(dialog).getByText('Building effective human-agent teams (beta)')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(inspectBtns[0]);

    // Click every remaining certificate sequentially and close via button/backdrop without interference
    inspectBtns.forEach((btn, idx) => {
      fireEvent.click(btn);
      dialog = screen.getByRole('dialog');
      expect(dialog.parentElement).toBe(document.body);
      expect(within(dialog).getByText(new RegExp(`· ${idx + 1} of 14`))).toBeInTheDocument();
      const closeTarget =
        idx % 2 === 0
          ? dialog.querySelector('.lightbox__close')!
          : dialog.querySelector('.lightbox__backdrop')!;
      fireEvent.click(closeTarget);
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  it('copies primary email with live status announcement and handles clipboard errors', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(<App />);
    const copyBtn = screen.getByRole('button', { name: /Copy email/i });
    fireEvent.click(copyBtn);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('mohammedfaisalpasha0@gmail.com');
      expect(screen.getByRole('status')).toHaveTextContent(
        'Copied mohammedfaisalpasha0@gmail.com to clipboard.',
      );
    });

    // Test failure feedback path
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    fireEvent.click(screen.getByRole('button', { name: /Email copied|Copy email/i }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Could not access clipboard/i);
    });
  });

  it('integrates damped spring-damper 3D physics, touch press/swipe momentum, and light shadow projection', () => {
    const body = createTiltBody();
    // Touch press near top-right corner triggers negative Z depression & corner torque
    applyPointerTarget(body, 0.9, 0.1, 6, true, true);
    expect(body.tz.target).toBe(-7);
    expect(body.tz.velocity).toBeLessThan(0);
    expect(body.ry.target).toBeCloseTo(4.8, 1);
    expect(body.rx.target).toBeCloseTo(4.8, 1);

    // Step spring forward and confirm real damped motion & opposing shadow projection
    for (let i = 0; i < 12; i++) {
      stepTiltBody(body, 1 / 60);
    }
    expect(body.ry.value).toBeGreaterThan(1.5);
    expect(body.tz.value).toBeLessThan(-1);
    const proj = computeLightProjection(body);
    expect(proj.shadowX).toBeLessThan(0);
    expect(proj.parallaxX).toBeGreaterThan(0);

    // Swipe release transfers finger velocity into rotational momentum & rebounds to rest
    releaseTiltBody(body, 600, -400, true);
    expect(body.ry.velocity).toBeGreaterThan(15);
    expect(body.tz.velocity).toBeGreaterThan(0);

    let active = true;
    for (let i = 0; i < 180 && active; i++) {
      active = stepTiltBody(body, 1 / 60);
    }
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

    vi.spyOn(featured, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 400,
      height: 200,
      right: 400,
      bottom: 200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(featured, { clientX: 300, clientY: 50, pointerType: 'mouse' });
    await waitFor(() => {
      expect(featured.dataset.physics).toBe('active');
      expect(featured.dataset.tilting).toBe('true');
      expect(featured.style.getPropertyValue('--tilt-y')).not.toBe('0deg');
      expect(featured.style.getPropertyValue('--shadow-x')).not.toBe('');
    });

    fireEvent.pointerUp(document);
    expect(featured.dataset.tilting).toBeUndefined();

    // Touch press sets inward Z-depth physics immediately
    fireEvent.pointerDown(featured, { clientX: 100, clientY: 160, pointerType: 'touch' });
    await waitFor(() => {
      expect(featured.dataset.tilting).toBe('true');
      expect(featured.dataset.physics).toBe('active');
    });
    fireEvent.pointerUp(document);
    unmount();

    // Reduced motion disables interactive 3D tilting
    mockMatchMedia(true, true);
    render(<App />);
    const staticFeatured = document.querySelector('.featured-case') as HTMLElement;
    vi.spyOn(staticFeatured, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 400,
      height: 200,
      right: 400,
      bottom: 200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
    fireEvent.pointerMove(staticFeatured, { clientX: 300, clientY: 50, pointerType: 'mouse' });
    expect(staticFeatured.dataset.tilting).toBeUndefined();
  });

  it('applies all 6 themes dynamically via a single theme key', () => {
    const names = Object.keys(themes) as ThemeName[];
    expect(names).toHaveLength(6);

    for (const name of names) {
      applyThemeToDocument(name);
      expect(document.documentElement.dataset.theme).toBe(name);
      expect(document.documentElement.style.getPropertyValue('--color-anchor')).toBe(
        themes[name].core.anchor,
      );
      expect(document.documentElement.style.getPropertyValue('--color-canvas')).toBe(
        themes[name].core.canvas,
      );
    }

    // Restore default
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

      // Touch pointerEnter or brief touch tap must NOT play audio
      fireEvent.pointerEnter(shell, { pointerType: 'touch' });
      expect(video.muted).toBe(true);

      fireEvent.pointerDown(shell, { pointerType: 'touch', clientX: 100, clientY: 100, pointerId: 1 });
      act(() => {
        vi.advanceTimersByTime(150);
      });
      fireEvent.pointerUp(shell, { pointerType: 'touch', pointerId: 1 });
      expect(video.muted).toBe(true);

      // Touch scroll drag (> 12px) cancels long press and stays muted
      fireEvent.pointerDown(shell, { pointerType: 'touch', clientX: 100, clientY: 100, pointerId: 2 });
      fireEvent.pointerMove(shell, { pointerType: 'touch', clientX: 100, clientY: 130, pointerId: 2 });
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(video.muted).toBe(true);
      fireEvent.pointerUp(shell, { pointerType: 'touch', pointerId: 2 });

      // True mobile long press (>= 380ms) plays audio while held, then mutes immediately on release
      fireEvent.pointerDown(shell, { pointerType: 'touch', clientX: 120, clientY: 120, pointerId: 3 });
      await act(async () => {
        vi.advanceTimersByTime(400);
        await Promise.resolve();
      });
      expect(video.muted).toBe(false);
      expect(shell).toHaveClass('is-audio-active');

      fireEvent.pointerUp(shell, { pointerType: 'touch', pointerId: 3 });
      expect(video.muted).toBe(true);
      expect(shell).not.toHaveClass('is-audio-active');

      // Advance past synthetic mouse guard so desktop hover tests cleanly
      act(() => {
        vi.advanceTimersByTime(800);
      });

      // Desktop hover when browser blocks unmuted autoplay before first gesture
      const playSpy = vi
        .spyOn(video, 'play')
        .mockRejectedValueOnce(new DOMException('Autoplay blocked', 'NotAllowedError'))
        .mockResolvedValue(undefined);

      await act(async () => {
        fireEvent.pointerEnter(shell, { pointerType: 'mouse' });
        await Promise.resolve();
      });
      expect(video.muted).toBe(true);
      expect(screen.getByText('Click for audio')).toBeInTheDocument();

      // Clicking while hovering unlocks audio; leaving mutes again
      await act(async () => {
        fireEvent.pointerDown(shell, { pointerType: 'mouse' });
        await Promise.resolve();
      });
      expect(video.muted).toBe(false);
      expect(playSpy).toHaveBeenCalled();

      fireEvent.pointerLeave(shell, { pointerType: 'mouse' });
      expect(video.muted).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
