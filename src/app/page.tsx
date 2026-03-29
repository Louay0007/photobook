'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence, motion } from 'framer-motion'

// react-pageflip must be loaded client-side only
const HTMLFlipBook = dynamic(() => import('react-pageflip').then((m) => m.default), {
  ssr: false,
  loading: () => null,
})

/* ─────────────────────────────────────────────
   Helper UI pieces
───────────────────────────────────────────── */

function Photo({
  src,
  caption,
  imgRotate,
}: {
  src: string
  caption: string
  imgRotate?: number
}) {
  const [loaded, setLoaded] = useState(false)
  const [err, setErr] = useState(false)
  const swapDims = imgRotate === 90 || imgRotate === 270

  return (
    <div className="photo-placeholder" style={swapDims ? { overflow: 'hidden' } : undefined}>
      {!err && (
        <img
          src={src}
          alt={caption}
          className="photo-img"
          style={{
            display: loaded ? 'block' : 'none',
            transform: imgRotate ? `rotate(${imgRotate}deg)` : undefined,
            ...(swapDims ? { width: 'auto', height: '100%', maxWidth: 'none' } : {}),
          }}
          onLoad={() => setLoaded(true)}
          onError={() => setErr(true)}
        />
      )}
      {(!loaded || err) && (
        <>
          <span>📷</span>
          <span className="photo-placeholder-text">{caption}</span>
        </>
      )}
    </div>
  )
}

function Ornament() {
  return (
    <div className="ornament">
      <div className="ornament-line" />
      <div className="ornament-diamond" />
      <div className="ornament-line" />
    </div>
  )
}

function CornerDeco() {
  return (
    <>
      <div className="corner-decoration top-left" />
      <div className="corner-decoration top-right" />
      <div className="corner-decoration bottom-left" />
      <div className="corner-decoration bottom-right" />
    </>
  )
}

function CoverCorners() {
  return (
    <>
      <div className="cover-corner tl" />
      <div className="cover-corner tr" />
      <div className="cover-corner bl" />
      <div className="cover-corner br" />
    </>
  )
}

/* ─────────────────────────────────────────────
   Page content renderers
   (Plain functions — no forwardRef, no props to HTMLFlipBook)
───────────────────────────────────────────── */

function CoverContent() {
  return (
    <>
      <div className="cover-border-outer" />
      <div className="cover-border-inner" />
      <CoverCorners />
      <div className="cover-content">
        <div className="cover-subtitle">A LOVE STORY</div>
        <div className="cover-ornament" />
        <div className="cover-title">Louay & Amouna</div>
        <div className="cover-ornament" />
        <div className="cover-heart">💝</div>
        <div className="cover-ornament" />
        <div className="cover-date">Our beautiful journey, forever</div>
      </div>
    </>
  )
}

function DedicationContent() {
  return (
    <>
      <CornerDeco />
      <div className="page-border" />
      <div className="page-inner">
        <Ornament />
        <div style={{ height: 12 }} />
        <div className="dedication-text" style={{ whiteSpace: 'pre-line' }}>
          {'To my Amouna, my Mimou, my Mama,\nthe one who makes my heart skip a beat,\nwho turns ordinary moments into extraordinary memories,\nand whose smile is my favourite sight in the whole world.\n\nAmeni, this book is a tiny window\ninto our beautiful story.'}
        </div>
        <div style={{ height: 16 }} />
        <Ornament />
        <div className="dedication-signature">Forever yours, ya Amouna ♥</div>
      </div>
    </>
  )
}

function PhotoContent({
  title,
  quote,
  src,
  caption,
  imgRotate,
  rotation,
  tape,
  sticker,
  pageNum,
}: {
  title: string
  quote: string
  src: string
  caption: string
  imgRotate?: number
  rotation?: number
  tape?: string
  sticker?: { emoji: string; top?: string; bottom?: string; left?: string; right?: string }
  pageNum: number
}) {
  return (
    <>
      <CornerDeco />
      <div className="page-border" />
      <div className="page-inner">
        <div className="page-title">{title}</div>
        <Ornament />
        <div
          className="photo-frame"
          style={{ '--rotation': `${rotation || 0}deg`, width: '88%', flex: 1, minHeight: 0 } as React.CSSProperties}
        >
          {tape === 'top' && <div className="tape tape-top" />}
          {tape === 'corners' && (
            <>
              <div className="tape tape-top-left" />
              <div className="tape tape-top-right" />
            </>
          )}
          <Photo src={src} caption={caption} imgRotate={imgRotate} />
        </div>
        <div className="page-quote">{quote}</div>
        {sticker && (
          <div
            className="sticker"
            style={{ top: sticker.top, bottom: sticker.bottom, left: sticker.left, right: sticker.right }}
          >
            {sticker.emoji}
          </div>
        )}
        <span className={`page-number ${pageNum % 2 === 0 ? 'left' : 'right'}`}>{pageNum}</span>
      </div>
    </>
  )
}

function DualContent({
  title,
  quote,
  photos,
  pageNum,
}: {
  title: string
  quote: string
  photos: { src: string; caption: string; imgRotate?: number }[]
  pageNum: number
}) {
  return (
    <>
      <CornerDeco />
      <div className="page-border" />
      <div className="page-inner">
        <div className="page-title">{title}</div>
        <Ornament />
        <div className="dual-photos">
          {photos.map((p, i) => (
            <div
              key={i}
              className="photo-frame"
              style={{ '--rotation': `${i === 0 ? -1.5 : 1.5}deg` } as React.CSSProperties}
            >
              <Photo src={p.src} caption={p.caption} imgRotate={p.imgRotate} />
            </div>
          ))}
        </div>
        <div className="page-quote">{quote}</div>
        <span className={`page-number ${pageNum % 2 === 0 ? 'left' : 'right'}`}>{pageNum}</span>
      </div>
    </>
  )
}

function ClosingContent() {
  return (
    <>
      <CornerDeco />
      <div className="page-border" />
      <div className="page-inner" style={{ justifyContent: 'center' }}>
        <div className="page-title" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)' }}>
          To Be Continued...
        </div>
        <Ornament />
        <div style={{ height: 8 }} />
        <div className="dedication-text" style={{ whiteSpace: 'pre-line' }}>
          {"Every page we turn together, ya Amouna,\nis another chapter of our love story.\n\nHere's to all the pages\nMimou & I have yet to fill."}
        </div>
        <div style={{ height: 12 }} />
        <Ornament />
        <div className="dedication-signature" style={{ whiteSpace: 'pre-line' }}>
          {"With all my love to my Mama,\nForever & a day, ya Amouna 💗"}
        </div>
      </div>
    </>
  )
}

function BackCoverContent() {
  return (
    <>
      <div className="cover-border-outer" />
      <div className="cover-border-inner" />
      <CoverCorners />
      <div className="cover-content">
        <div className="cover-heart" style={{ fontSize: '2.5rem' }}>💗</div>
        <div className="cover-ornament" />
        <div style={{ fontFamily: "'Great Vibes', cursive", fontSize: 'clamp(1.4rem, 4vw, 2.2rem)', color: 'var(--gold)', textShadow: '0 2px 8px rgba(201,169,89,0.3)' }}>
          The End...
        </div>
        <div style={{ fontFamily: "'Lora', serif", fontSize: '0.75rem', color: 'rgba(201,169,89,0.4)', fontStyle: 'italic', marginTop: '6px' }}>
          ...is just the beginning, ya Amouna
        </div>
        <div className="cover-ornament" style={{ marginTop: '16px' }} />
      </div>
    </>
  )
}

/* ─────────────────────────────────────────────
   Floating hearts background
───────────────────────────────────────────── */

const HEARTS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 8.3) % 100}%`,
  top: `${(i * 13.7 + 5) % 100}%`,
  delay: `${(i * 0.7) % 6}s`,
  duration: `${5 + (i % 4)}s`,
  char: ['♥', '♡', '❤', '✿', '❀', '♥'][i % 6],
}))

function FloatingHearts() {
  return (
    <div className="bg-hearts">
      {HEARTS.map((h) => (
        <span key={h.id} style={{ left: h.left, top: h.top, animationDelay: h.delay, animationDuration: h.duration }}>
          {h.char}
        </span>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   Main page
───────────────────────────────────────────── */

export default function Home() {
  const bookRef = useRef<any>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [showIntro, setShowIntro] = useState(true)
  const [bookSize, setBookSize] = useState({ width: 400, height: 560 })

  // 13 pages total: cover + 11 content + back-cover
  const totalPages = 13

  useEffect(() => {
    function resize() {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const maxH = vh - 100 // less padding for nav
      const maxW = Math.min(vw - 16, 520) // nearly full width on mobile
      let w = maxW
      let h = w * 1.4
      if (h > maxH) { h = maxH; w = h / 1.4 }
      w = Math.max(320, Math.round(w))
      h = Math.max(448, Math.round(h))
      setBookSize({ width: w, height: h })
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  const onFlip = useCallback((e: any) => setCurrentPage(e.data), [])
  const flipPrev = () => bookRef.current?.pageFlip()?.flipPrev()
  const flipNext = () => bookRef.current?.pageFlip()?.flipNext()

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="intro-overlay"
            onClick={() => setShowIntro(false)}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="intro-title">Louay & Amouna</div>
            <div className="intro-ornament" />
            <div className="intro-subtitle">a love story written in the stars</div>
            <div className="intro-hint">tap anywhere to open</div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-ambient" />
      <FloatingHearts />

      <div className="book-wrapper">
        <div className="book-container">
          <div className="book-pages-edge" />

          {/* ── react-pageflip requires every direct child to be a plain <div> ── */}
          {/* @ts-ignore */}
          <HTMLFlipBook
            ref={bookRef}
            width={bookSize.width}
            height={bookSize.height}
            size="fixed"
            minWidth={320}
            maxWidth={520}
            minHeight={448}
            maxHeight={728}
            showCover={true}
            mobileScrollSupport={true}
            onFlip={onFlip}
            className="flip-book"
            style={{}}
            startPage={0}
            drawShadow={true}
            flippingTime={700}
            usePortrait={true}
            startZIndex={0}
            autoSize={false}
            maxShadowOpacity={0.4}
            showPageCorners={true}
            disableFlipByClick={false}
            useMouseEvents={true}
            swipeDistance={30}
            clickEventForward={true}
            renderOnlyPageLengthChange={false}
          >
            {/* 1 — Front cover */}
            <div className="page cover-page"><CoverContent /></div>

            {/* 2 — Dedication */}
            <div className="page dedication-page"><DedicationContent /></div>

            {/* 3 — My Favourite Us */}
            <div className="page">
              <PhotoContent
                title="Mimou & Me"
                quote='"In all the world, there is no heart for me like yours, Amouna."'
                src="/photos/01.jpg"
                caption="Just me & my Mimou ☀️"
                rotation={-1.5}
                sticker={{ emoji: '🌹', top: '11%', right: '7%' }}
                pageNum={1}
              />
            </div>

            {/* 4 — Our Little Date (café) */}
            <div className="page">
              <PhotoContent
                title="Mama's Coffee Date"
                quote='"Every love story is beautiful, but ours is my favourite, ya Mama."'
                src="/photos/02.jpg"
                caption="Coffee tastes better with Amouna ☕"
                rotation={1}
                tape="top"
                pageNum={2}
              />
            </div>

            {/* 5 — Golden Hour */}
            <div className="page">
              <PhotoContent
                title="Golden Amouna"
                quote='"You are my today and all of my tomorrows, ya Mimou."'
                src="/photos/03.jpg"
                caption="Sunshine hits different with you 🌅"
                rotation={-0.8}
                sticker={{ emoji: '✨', top: '10%', left: '8%' }}
                pageNum={3}
              />
            </div>

            {/* 6 — Tender Moments (dual: sky + forehead kiss) */}
            <div className="page">
              <DualContent
                title="Amouna's Tender Side"
                quote='"I fell in love with you slowly, Mama, and then all at once."'
                photos={[
                  { src: '/photos/04.jpg', caption: 'Under the same sky, ya Mimou' },
                  { src: '/photos/05.jpg', caption: 'My Amouna\'s favourite spot 💛' },
                ]}
                pageNum={4}
              />
            </div>

            {/* 7 — Our Silly Side (dual: pup filter) */}
            <div className="page">
              <DualContent
                title="Mimou Being Mimou"
                quote='"You are my best friend, my Amouna, and my other half."'
                photos={[
                  { src: '/photos/06.jpg', caption: 'Pup filter duo 🐶' },
                  { src: '/photos/07.jpg', caption: 'Mama stole the show 😍' },
                ]}
                pageNum={5}
              />
            </div>

            {/* 8 — She Makes Me Laugh (upside-down → corrected 180°) */}
            <div className="page">
              <PhotoContent
                title="Amouna Makes Me Laugh"
                quote='"I love how you make the world brighter just by being in it, ya Mama."'
                src="/photos/08.jpg"
                caption="My Mimou's laughter heals me 😂"
                imgRotate={180}
                rotation={1.2}
                tape="corners"
                pageNum={6}
              />
            </div>

            {/* 9 — Filter Queens (dual: Hello Kitty + cat) */}
            <div className="page">
              <DualContent
                title="Mama's Filter Era"
                quote='"A day spent with Amouna is my favourite kind of day."'
                photos={[
                  { src: '/photos/09.jpg', caption: 'Mimou\'s Hello Kitty era 🎀', imgRotate: 180 },
                  { src: '/photos/10.jpg', caption: 'Amouna = cutest cat 🐱', imgRotate: 180 },
                ]}
                pageNum={7}
              />
            </div>

            {/* 10 — Closing */}
            <div className="page"><ClosingContent /></div>

            {/* 11 — Back cover */}
            <div className="page cover-page"><BackCoverContent /></div>
          </HTMLFlipBook>
        </div>
      </div>

      {!showIntro && (
        <motion.div
          className="nav-controls"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button className="nav-btn" onClick={flipPrev} aria-label="Previous page">‹</button>
          <span className="page-indicator">{currentPage + 1} / {totalPages}</span>
          <button className="nav-btn" onClick={flipNext} aria-label="Next page">›</button>
        </motion.div>
      )}
    </>
  )
}
