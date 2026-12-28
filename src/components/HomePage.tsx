import { useRef } from 'react'
import {
  conferenceSpeakerEmbeds,
  Episode,
  episodes,
  HERO_BANNER_URL,
  hostProfile,
  MARK_HERO_BANNER_URL,
  PastEvent,
  pastEvents,
  PULLMAN_PHOTO_1,
  PULLMAN_PHOTO_2,
} from '../data/platformData'
import { Icon } from './Icons'
import { BrandWaveMark, Button, EpisodeCard, Eyebrow, InstagramEmbedCard, Reveal, RouteKey, YouTubeCoverEmbed } from './Shared'
import { SignupForm } from './SignupForm'

export function HomePage({
  designState = 'B',
  onOpenEpisode,
  onOpenEvent,
  onNavigate,
  onJoinCommunity,
  onOpenPrivacy,
}: {
  designState?: 'A' | 'B' | 'C'
  onOpenEpisode: (ep: Episode) => void
  onOpenEvent: (ev: PastEvent) => void
  onNavigate: (r: RouteKey) => void
  onJoinCommunity: () => void
  onOpenPrivacy: () => void
}) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const speakersCarouselRef = useRef<HTMLDivElement>(null)
  const latest = episodes[0]

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current
    if (!el) return
    el.scrollBy({ left: dir * 380, behavior: 'smooth' })
  }

  const scrollSpeakers = (dir: -1 | 1) => {
    const el = speakersCarouselRef.current
    if (!el) return
    el.scrollBy({ left: dir * 340, behavior: 'smooth' })
  }

  return (
    <main id="accueil">
      {/* 1. HERO SELON L'ÉTAT A / B / C (MÊME CHARTE GRAPHIQUE) */}
      {designState === 'C' ? (
        <section className="hero hero--state-c">
          <div className="hero__bg-banner" aria-hidden="true">
            <img src={HERO_BANNER_URL} alt="" />
          </div>
          <div className="hero__brand-bars" aria-hidden="true">
            <BrandWaveMark size={440} />
          </div>

          <div className="hero-c__inner">
            <Eyebrow light>Donnons la Parole aux Experts de l’Immobilier</Eyebrow>
            <h1 className="display-serif">
              Décryptons ensemble <em>l’immobilier en Afrique</em>
            </h1>

            <div className="hero-video-panel hero-c__video">
              <YouTubeCoverEmbed
                youtubeId={latest.youtubeId}
                coverImage={latest.image}
                title={`${latest.number} | ${latest.guest} : ${latest.title}`}
              />
              <div className="hero-video-panel__meta">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <span className="badge">{latest.number}</span>
                    <span className="badge badge--outline-light">{latest.theme}</span>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--gray-300)' }}>
                      {latest.duration}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(latest)}
                    style={{
                      background: 'transparent',
                      border: 0,
                      color: 'var(--white)',
                      fontSize: 12,
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      cursor: 'pointer',
                      padding: '4px 0',
                    }}
                  >
                    <span>Voir la fiche &amp; chapitres</span>
                    <Icon name="arrow" />
                  </button>
                </div>
                <strong style={{ fontFamily: 'var(--serif)', fontSize: 23, lineHeight: 1.15 }}>
                  {latest.guest} : {latest.title}
                </strong>
              </div>
            </div>
          </div>
        </section>
      ) : designState === 'A' ? (
        <section className="hero hero--state-a">
          <div className="hero__bg-banner" aria-hidden="true">
            <img src={MARK_HERO_BANNER_URL} alt="Mark Saint-Julien — Immobilier d’Afrique" />
          </div>
          <div className="hero__brand-bars" aria-hidden="true">
            <BrandWaveMark size={440} />
          </div>

          <div className="hero__grid" style={{ paddingBottom: 0 }}>
            <div>
              <Eyebrow light>Donnons la Parole aux Experts de l’Immobilier</Eyebrow>
              <h1 className="display-serif">
                Comprendre.
                <br />
                <em>Financer.</em> Bâtir.
              </h1>
              <p className="hero__lede" style={{ color: 'var(--white)' }}>
                La voix de celles et ceux qui financent, construisent et investissent dans l’immobilier africain : hôteliers, banquiers, notaires, promoteurs et investisseurs.
              </p>
              <div className="hero__cta-row">
                <Button variant="primary" icon="headphones" onClick={() => onOpenEpisode(latest)}>
                  Écouter le dernier épisode
                </Button>
                <Button variant="secondary-light" icon="arrow" onClick={onJoinCommunity}>
                  Rejoindre la communauté
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="hero" style={{ paddingBottom: 64 }}>
          <div className="hero__bg-banner" aria-hidden="true">
            <img src={HERO_BANNER_URL} alt="" />
          </div>
          <div className="hero__brand-bars" aria-hidden="true">
            <BrandWaveMark size={440} />
          </div>

          <div className="hero__grid" style={{ paddingBottom: 0 }}>
            <div>
              <Eyebrow light>Donnons la Parole aux Experts de l’Immobilier</Eyebrow>
              <h1 className="display-serif">
                Comprendre.
                <br />
                <em>Financer.</em> Bâtir.
              </h1>
              <p className="hero__lede">
                La voix de celles et ceux qui financent, construisent et investissent dans l’immobilier africain : hôteliers, banquiers, notaires, promoteurs et investisseurs.
              </p>
              <div className="hero__cta-row">
                <Button variant="primary" icon="headphones" onClick={() => onOpenEpisode(latest)}>
                  Écouter le dernier épisode
                </Button>
                <Button variant="secondary-light" icon="arrow" onClick={onJoinCommunity}>
                  Rejoindre la communauté
                </Button>
              </div>
            </div>

            {/* VIDÉO À DROITE EN COVER + EMBED YOUTUBE */}
            <div className="hero-video-panel">
              <YouTubeCoverEmbed
                youtubeId={latest.youtubeId}
                coverImage={latest.image}
                title={`${latest.number} | ${latest.guest} : ${latest.title}`}
              />
              <div className="hero-video-panel__meta">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <span className="badge">{latest.number}</span>
                  <span className="badge badge--outline-light">{latest.theme}</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--gray-300)' }}>
                    {latest.duration}
                  </span>
                </div>
                <strong style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.15 }}>
                  {latest.guest} : {latest.title}
                </strong>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(latest)}
                    style={{
                      background: 'transparent',
                      border: 0,
                      color: 'var(--white)',
                      fontSize: 12,
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      cursor: 'pointer',
                      padding: '6px 0',
                    }}
                  >
                    <span>Voir la fiche &amp; chapitres</span>
                    <Icon name="arrow" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. UN SEUL ENDROIT CLAIR POUR TOUS LES ÉPISODES */}
      <section className="section section--paper" id="tous-les-episodes">
        <Reveal>
          <div className="section-header">
            <div>
              <Eyebrow>Podcast</Eyebrow>
              <h2 className="display-serif">
                Tous les <em>épisodes</em>
              </h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="icon-btn"
                onClick={() => scrollCarousel(-1)}
                aria-label="Épisodes précédents"
              >
                <Icon name="arrowLeft" />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => scrollCarousel(1)}
                aria-label="Épisodes suivants"
              >
                <Icon name="arrow" />
              </button>
              <Button variant="secondary" icon="arrow" onClick={() => onNavigate('podcast')}>
                Rechercher &amp; filtrer ({episodes.length})
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="episode-carousel" ref={carouselRef}>
            {episodes.map((ep) => (
              <div className="episode-carousel__item" key={ep.id}>
                <EpisodeCard episode={ep} onOpen={onOpenEpisode} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. MISE EN AVANT UNIQUE : CONFÉRENCE 2026 AU PULLMAN DAKAR */}
      <section className="section section--white" style={{ borderTop: '1px solid var(--gray-200)' }}>
        <Reveal>
          <div className="section-header">
            <div>
              <Eyebrow>Événement 2026 · Pullman Dakar Teranga</Eyebrow>
              <h2 className="display-serif">
                La conférence <em>2026</em> au Pullman
              </h2>
            </div>
            <Button variant="secondary" icon="arrow" onClick={() => onOpenEvent(pastEvents[0])}>
              Voir le récap &amp; replays
            </Button>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="pullman-showcase">
            <div className="pullman-showcase__photos">
              <div className="pullman-photo-card">
                <img
                  className="photo-color"
                  src={PULLMAN_PHOTO_1}
                  alt="Conférence Immobilier d’Afrique 2026 au Pullman Dakar Teranga"
                  loading="lazy"
                />
              </div>
              <div className="pullman-photo-card">
                <img
                  className="photo-color"
                  src={PULLMAN_PHOTO_2}
                  alt="Deuxième édition Immobilier d’Afrique au Pullman Dakar Teranga"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="pullman-showcase__copy">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span className="badge badge--dark">2026</span>
                <span className="badge">Dakar</span>
                <span className="badge">Pullman Dakar Teranga</span>
              </div>
              <h3 className="display-serif" style={{ margin: 0, fontSize: 'clamp(30px, 3vw, 40px)', lineHeight: 1.05 }}>
                {pastEvents[0].headline}
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: 'var(--gray-700)' }}>
                {pastEvents[0].summary}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 6 }}>
                <Button variant="dark" icon="arrow" onClick={() => onOpenEvent(pastEvents[0])}>
                  Voir l’édition 2026
                </Button>
                <Button variant="secondary" icon="arrow" onClick={onJoinCommunity}>
                  Ne pas manquer la prochaine
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* INTERVENANTS DE LA CONFÉRENCE (EMBEDS INSTAGRAM) */}
        <Reveal delay={140}>
          <div className="speakers-block">
            <div className="speakers-block__header">
              <div>
                <Eyebrow>Intervenant·es de la conférence</Eyebrow>
                <h3 className="display-serif" style={{ margin: 0, fontSize: 'clamp(28px, 3vw, 38px)' }}>
                  Celles et ceux qui ont pris la <em>parole</em>
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => scrollSpeakers(-1)}
                  aria-label="Intervenants précédents"
                >
                  <Icon name="arrowLeft" />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => scrollSpeakers(1)}
                  aria-label="Intervenants suivants"
                >
                  <Icon name="arrow" />
                </button>
              </div>
            </div>

            <div className="speakers-carousel" ref={speakersCarouselRef}>
              {conferenceSpeakerEmbeds.map((spk) => (
                <div className="speakers-carousel__item" key={spk.id}>
                  <InstagramEmbedCard
                    shortcode={spk.shortcode}
                    url={spk.url}
                    label={spk.label}
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. DERRIÈRE LA VOIX : MARK SAINT-JULIEN */}
      <section className="section host-section" id="derriere-la-voix">
        <Reveal>
          <div className="host-grid">
            <div className="host-visual">
              <img
                className="host-visual__img"
                src={hostProfile.photoImage}
                alt="Mark Saint-Julien, fondateur et animateur d’Immobilier d’Afrique"
                loading="lazy"
              />
              <div className="host-visual__content">
                <Eyebrow light>{hostProfile.eyebrow}</Eyebrow>
                <h2 className="display-serif" style={{ margin: '0 0 6px', fontSize: 42, lineHeight: 0.96 }}>
                  {hostProfile.name}
                </h2>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--gray-300)' }}>
                  {hostProfile.role} · {hostProfile.city}
                </p>
              </div>
            </div>

            <div>
              <Eyebrow>{hostProfile.eyebrow}</Eyebrow>
              <h2 className="display-serif" style={{ margin: '0 0 18px', fontSize: 'clamp(36px, 3.8vw, 52px)', lineHeight: 0.96 }}>
                Une voix de terrain entre <em>hôtellerie</em> et immobilier africain.
              </h2>
              <p style={{ margin: '0 0 14px', fontSize: 15, lineHeight: 1.75, color: 'var(--ink)', fontWeight: 500 }}>
                {hostProfile.bio}
              </p>
              <p style={{ margin: '0 0 28px', fontSize: 14, lineHeight: 1.7, color: 'var(--gray-700)' }}>
                {hostProfile.details}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  className="btn btn--dark"
                  href={hostProfile.channelUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chaîne YouTube <Icon name="external" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. INSCRIPTION COMMUNAUTÉ (NE MANQUEZ PAS LES PROCHAINS ÉVÉNEMENTS) */}
      <section className="section section--paper">
        <Reveal>
          <SignupForm
            eyebrow="Communauté Immobilier d’Afrique"
            title="Ne manquez pas les prochains événements."
            subtitle="Vous voulez faire partie de la communauté ? Inscrivez-vous ici pour recevoir en avant-première les dates à Dakar, Paris et nos prochains épisodes."
            showStateToolbar={false}
            onOpenPrivacy={onOpenPrivacy}
          />
        </Reveal>
      </section>
    </main>
  )
}
