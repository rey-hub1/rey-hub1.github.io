import { useEffect, useRef, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';

// A position: fixed element is positioned relative to the viewport UNLESS an
// ancestor establishes a containing block (transform, perspective, filter,
// will-change of those, or contain). When that happens, the cursor's translate
// no longer maps to viewport coordinates, so we measure and compensate for it.
const getContainingBlock = element => {
  let node = element?.parentElement;
  while (node && node !== document.documentElement) {
    const style = getComputedStyle(node);
    if (
      style.transform !== 'none' ||
      style.perspective !== 'none' ||
      style.filter !== 'none' ||
      style.willChange.includes('transform') ||
      style.willChange.includes('perspective') ||
      style.willChange.includes('filter') ||
      /paint|layout|strict|content/.test(style.contain)
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
};

const getContainingBlockOffset = block => {
  if (!block) return { x: 0, y: 0 };
  const rect = block.getBoundingClientRect();
  return { x: rect.left + block.clientLeft, y: rect.top + block.clientTop };
};

const TargetCursor = ({
  targetSelector = '.cursor-target',
  spinDuration = 2,
  hideDefaultCursor = true,
  hoverDuration = 0.2,
  parallaxOn = true
}) => {
  const cursorRef = useRef(null);
  const cornersRef = useRef(null);
  const spinTl = useRef(null);
  const dotRef = useRef(null);
  const containingBlockRef = useRef(null);

  const targetCornerPositionsRef = useRef(null);
  const activeStrengthRef = useRef(0);

  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const hasTouchScreen = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isSmallScreen = window.innerWidth <= 768;
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
    const isMobileUserAgent = mobileRegex.test(userAgent.toLowerCase());
    return (hasTouchScreen && isSmallScreen) || isMobileUserAgent;
  }, []);

  const constants = useMemo(
    () => ({
      borderWidth: 3,
      cornerSize: 12
    }),
    []
  );

  const moveCursor = useCallback((x, y) => {
    if (!cursorRef.current) return;
    const { x: offsetX, y: offsetY } = getContainingBlockOffset(containingBlockRef.current);
    gsap.to(cursorRef.current, {
      x: x - offsetX,
      y: y - offsetY,
      duration: 0.1,
      ease: 'power3.out'
    });
  }, []);

  useEffect(() => {
    if (isMobile || !cursorRef.current) return;

    const originalCursor = document.body.style.cursor;
    if (hideDefaultCursor) {
      document.body.style.cursor = 'none';
    }

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const corners = cursor.querySelectorAll('.target-cursor-corner');
    cornersRef.current = corners;

    containingBlockRef.current = getContainingBlock(cursor);
    const getOffset = () => getContainingBlockOffset(containingBlockRef.current);

    let activeTarget = null;
    let pointerPosition = null;
    let scrollFrame = null;
    let resumeTimeout = null;

    const initialOffset = getOffset();
    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      x: window.innerWidth / 2 - initialOffset.x,
      y: window.innerHeight / 2 - initialOffset.y
    });

    const createSpinTimeline = () => {
      if (spinTl.current) {
        spinTl.current.kill();
      }
      spinTl.current = gsap
        .timeline({ repeat: -1 })
        .to(cursor, { rotation: '+=360', duration: spinDuration, ease: 'none' });
    };

    createSpinTimeline();

    const tickerFn = () => {
      if (!targetCornerPositionsRef.current || !cursorRef.current || !cornersRef.current) {
        return;
      }
      const strength = activeStrengthRef.current;
      if (strength === 0) return;
      const cursorX = gsap.getProperty(cursorRef.current, 'x');
      const cursorY = gsap.getProperty(cursorRef.current, 'y');
      const corners = Array.from(cornersRef.current);
      corners.forEach((corner, i) => {
        const currentX = gsap.getProperty(corner, 'x');
        const currentY = gsap.getProperty(corner, 'y');
        const targetX = targetCornerPositionsRef.current[i].x - cursorX;
        const targetY = targetCornerPositionsRef.current[i].y - cursorY;
        const finalX = currentX + (targetX - currentX) * strength;
        const finalY = currentY + (targetY - currentY) * strength;
        const duration = strength >= 0.99 ? (parallaxOn ? 0.2 : 0) : 0.05;
        gsap.to(corner, {
          x: finalX,
          y: finalY,
          duration: duration,
          ease: duration === 0 ? 'none' : 'power1.out',
          overwrite: 'auto'
        });
      });
    };

    const mouseDownHandler = () => {
      if (!dotRef.current) return;
      gsap.to(dotRef.current, { scale: 0.7, duration: 0.3 });
      gsap.to(cursorRef.current, { scale: 0.9, duration: 0.2 });
    };

    const mouseUpHandler = () => {
      if (!dotRef.current) return;
      gsap.to(dotRef.current, { scale: 1, duration: 0.3 });
      gsap.to(cursorRef.current, { scale: 1, duration: 0.2 });
    };

    window.addEventListener('mousedown', mouseDownHandler);
    window.addEventListener('mouseup', mouseUpHandler);

    const updateTargetCorners = target => {
      const rect = target.getBoundingClientRect();
      const { borderWidth, cornerSize } = constants;
      const { x: offsetX, y: offsetY } = getOffset();
      const left = rect.left - borderWidth - offsetX;
      const right = rect.right + borderWidth - cornerSize - offsetX;
      const top = rect.top - borderWidth - offsetY;
      const bottom = rect.bottom + borderWidth - cornerSize - offsetY;

      targetCornerPositionsRef.current = [
        { x: left, y: top },
        { x: right, y: top },
        { x: right, y: bottom },
        { x: left, y: bottom }
      ];
    };

    const releaseTarget = () => {
      gsap.ticker.remove(tickerFn);
      targetCornerPositionsRef.current = null;
      gsap.set(activeStrengthRef, { current: 0, overwrite: true });
      gsap.killTweensOf(cornersRef.current);
      const { cornerSize } = constants;
      const near = -cornerSize * 1.5;
      const far = cornerSize * 0.5;
      const positions = [[near, near], [far, near], [far, far], [near, far]];
      const tl = gsap.timeline();
      cornersRef.current.forEach((corner, index) => {
        const [x, y] = positions[index];
        tl.to(corner, { x, y, duration: 0.3, ease: 'power3.out' }, 0);
      });

      resumeTimeout = setTimeout(() => {
        const normalizedRotation = gsap.getProperty(cursor, 'rotation') % 360;
        createSpinTimeline();
        spinTl.current.pause();
        gsap.to(cursor, {
          rotation: normalizedRotation + 360,
          duration: spinDuration * (1 - normalizedRotation / 360),
          ease: 'none',
          onComplete: () => spinTl.current?.restart()
        });
        resumeTimeout = null;
      }, 50);
    };

    const setTarget = target => {
      if (target === activeTarget) return;
      activeTarget = target;

      if (!target) {
        releaseTarget();
        return;
      }

      if (resumeTimeout !== null) {
        clearTimeout(resumeTimeout);
        resumeTimeout = null;
      }
      gsap.killTweensOf(cornersRef.current);
      gsap.killTweensOf(cursor, 'rotation');
      spinTl.current?.pause();
      gsap.set(cursor, { rotation: 0 });

      updateTargetCorners(target);
      gsap.ticker.add(tickerFn);
      gsap.to(activeStrengthRef, { current: 1, duration: hoverDuration, ease: 'power2.out', overwrite: true });
    };

    const findTarget = element => element instanceof Element ? element.closest(targetSelector) : null;

    const moveHandler = event => {
      pointerPosition = { x: event.clientX, y: event.clientY };
      moveCursor(pointerPosition.x, pointerPosition.y);
      setTarget(findTarget(event.target));
    };

    const mouseOverHandler = event => {
      pointerPosition = { x: event.clientX, y: event.clientY };
      setTarget(findTarget(event.target));
    };

    const clearPointer = () => {
      pointerPosition = null;
      setTarget(null);
    };

    const mouseOutHandler = event => {
      if (!event.relatedTarget) clearPointer();
    };

    const scrollHandler = () => {
      if (!pointerPosition || scrollFrame !== null) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = null;
        if (!pointerPosition) return;

        const { x, y } = pointerPosition;
        if (containingBlockRef.current) {
          const offset = getOffset();
          gsap.killTweensOf(cursor, 'x,y');
          gsap.set(cursor, { x: x - offset.x, y: y - offset.y });
        }

        // Content can move under a stationary pointer, including in a scrollable modal.
        const target = findTarget(document.elementFromPoint(x, y));
        if (target && target === activeTarget) {
          updateTargetCorners(target);
        } else {
          setTarget(target);
        }
      });
    };

    const resizeHandler = () => {
      containingBlockRef.current = getContainingBlock(cursor);
      scrollHandler();
    };

    window.addEventListener('mousemove', moveHandler, { passive: true });
    window.addEventListener('mouseover', mouseOverHandler, { passive: true });
    window.addEventListener('mouseout', mouseOutHandler, { passive: true });
    window.addEventListener('blur', clearPointer);
    window.addEventListener('scroll', scrollHandler, { capture: true, passive: true });
    window.addEventListener('resize', resizeHandler);

    return () => {
      gsap.ticker.remove(tickerFn);
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseover', mouseOverHandler);
      window.removeEventListener('mouseout', mouseOutHandler);
      window.removeEventListener('blur', clearPointer);
      window.removeEventListener('scroll', scrollHandler, true);
      window.removeEventListener('resize', resizeHandler);
      window.removeEventListener('mousedown', mouseDownHandler);
      window.removeEventListener('mouseup', mouseUpHandler);
      if (scrollFrame !== null) cancelAnimationFrame(scrollFrame);
      if (resumeTimeout !== null) clearTimeout(resumeTimeout);
      spinTl.current?.kill();
      gsap.killTweensOf([cursor, dot, activeStrengthRef, ...corners]);
      document.body.style.cursor = originalCursor;
      targetCornerPositionsRef.current = null;
      activeStrengthRef.current = 0;
    };
  }, [targetSelector, spinDuration, moveCursor, constants, hideDefaultCursor, isMobile, hoverDuration, parallaxOn]);

  useEffect(() => {
    if (isMobile || !cursorRef.current || !spinTl.current) return;
    if (spinTl.current.isActive()) {
      spinTl.current.kill();
      spinTl.current = gsap
        .timeline({ repeat: -1 })
        .to(cursorRef.current, { rotation: '+=360', duration: spinDuration, ease: 'none' });
    }
  }, [spinDuration, isMobile]);

  if (isMobile) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-0 h-0 pointer-events-none z-[9999]"
      style={{ willChange: 'transform' }}
    >
      <div
        ref={dotRef}
        className="absolute top-1/2 left-1/2 w-1 h-1 bg-ink rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{ willChange: 'transform' }}
      />
      <div
        className="target-cursor-corner absolute top-1/2 left-1/2 w-3 h-3 border-[3px] border-ink -translate-x-[150%] -translate-y-[150%] border-r-0 border-b-0"
        style={{ willChange: 'transform' }}
      />
      <div
        className="target-cursor-corner absolute top-1/2 left-1/2 w-3 h-3 border-[3px] border-ink translate-x-1/2 -translate-y-[150%] border-l-0 border-b-0"
        style={{ willChange: 'transform' }}
      />
      <div
        className="target-cursor-corner absolute top-1/2 left-1/2 w-3 h-3 border-[3px] border-ink translate-x-1/2 translate-y-1/2 border-l-0 border-t-0"
        style={{ willChange: 'transform' }}
      />
      <div
        className="target-cursor-corner absolute top-1/2 left-1/2 w-3 h-3 border-[3px] border-ink -translate-x-[150%] translate-y-1/2 border-r-0 border-t-0"
        style={{ willChange: 'transform' }}
      />
    </div>
  );
};

export default TargetCursor;
