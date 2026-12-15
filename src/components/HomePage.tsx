import { useRef, useState } from 'react'
import {
  Episode,
  episodes,
  HERO_BANNER_URL,
  hostProfile,
  PastEvent,
  pastEvents,
} from '../data/platformData'
import { Icon } from './Icons'
import { Button, EpisodeCard, Eyebrow, RouteKey, YouTubeCoverEmbed } from './Shared'
import { SignupForm } from './SignupForm'

export function HomePage({
  onOpenEpisode,
  onOpenEvent,
  onNavigate,
  onJoinCommunity,
  onOpenPrivacy,
}: {
  onOpenEpisode: (ep: Episode) => void
  onOpenEvent: (ev: PastEvent) => void
  onNavigate: (r: RouteKey) => void
  onJoinCommunity: () => void
  onOpenPrivacy: () => void
}) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [showMobileWidget, setShowMobileWidget] = useState(true)
  const latest = episodes[0]

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current
    if (!el) return
    el.scrollBy({ left: dir * 380, behavior: 'smooth' })
  }

  return (
    <main id="accueil">
      {/* WIDGET MOBILE D'ENTRÉE : REJOIGNEZ LA COMMUNAUTÉ */}
      {showMobileWidget && (
        <aside className="mobile-community-widget" aria-label="Rejoindre la communauté">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span className="badge badge--dark">Communauté</span>
            <button
              type="button"
              onClick={() => setShowMobileWidget(false)}
              aria-label="Fermer l’invitation"
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                border: '1px solid var(--gray-200)',
                background: 'transparent',
                color: 'var(--ink)',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <Icon name="close" />
            </button>
          </div>
          <div>
            <strong style={{ display: 'block', fontFamily: 'var(--serif)', fontSize: 24, lineHeight: 1.08, marginBottom: 4 }}>
              Rejoignez la communauté
            </strong>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: 'var(--gray-700)' }}>
              Ne ratez aucun de nos prochains événements à Dakar, Paris et en ligne.
            </p>
          </div>
          <Button variant="dark" full icon="arrow" onClick={onJoinCommunity}>
            Inscrivez-vous ici
          </Button>
        </aside>
      )}

      {/* 1. HERO ÉPURÉ : PROMESSE + DERNIÈRE VIDÉO EN COVER À DROITE */}
      <section className="hero" style={{ paddingBottom: 64 }}>
        <div className="hero__bg-banner" aria-hidden="true">
          <img src={HERO_BANNER_URL} alt="" />
        </div>

        <div className="hero__grid" style={{ paddingBottom: 0 }}>
          <div>
            <Eyebrow light>Podcast &amp; Plateforme Média</Eyebrow>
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

      {/* 2. UN SEUL ENDROIT CLAIR POUR TOUS LES ÉPISODES */}
      <section className="section section--paper" id="tous-les-episodes">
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

        <div className="episode-carousel" ref={carouselRef}>
          {episodes.map((ep) => (
            <div className="episode-carousel__item" key={ep.id}>
              <EpisodeCard episode={ep} onOpen={onOpenEpisode} />
            </div>
          ))}
        </div>
      </section>

      {/* 4. UN SEUL ENDROIT SIMPLIFIÉ POUR LES ÉVÉNEMENTS PASSÉS */}
      <section className="section section--white" style={{ borderTop: '1px solid var(--gray-200)' }}>
        <div className="section-header">
          <div>
            <Eyebrow>Archives</Eyebrow>
            <h2 className="display-serif">
              Les événements <em>passés</em>
            </h2>
          </div>
          <Button variant="secondary" icon="arrow" onClick={() => onNavigate('events')}>
            Voir les détails &amp; replays
          </Button>
        </div>

        <div className="events-compact-grid">
          {pastEvents.map((ev) => (
            <article className="event-compact-card" key={ev.id}>
              <div className="event-compact-card__media">
                <img className="photo-bw" src={ev.heroImage} alt={`${ev.edition} à ${ev.city}`} loading="lazy" />
                {ev.isExample && <span className="example-tag">Exemple</span>}
                <span className="event-compact-card__badge">
                  {ev.year} · {ev.city}
                </span>
              </div>
              <div className="event-compact-card__body">
                <span style={{ fontFamily: 'var(--mono)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gray-600)' }}>
                  {ev.edition}
                </span>
                <h3>{ev.headline}</h3>
                <p>{ev.dateLabel}</p>
                <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                  <button
                    type="button"
                    className="voir-plus-link"
                    onClick={() => onOpenEvent(ev)}
                  >
                    <span>Voir l’édition</span>
                    <Icon name="arrow" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. DERRIÈRE LA VOIX : MARK SAINT-JULIEN */}
      <section className="section host-section" id="derriere-la-voix">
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
      </section>

      {/* 6. INSCRIPTION COMMUNAUTÉ (NE MANQUEZ PAS LES PROCHAINS ÉVÉNEMENTS) */}
      <section className="section section--paper">
        <SignupForm
          eyebrow="Communauté Immobilier d’Afrique"
          title="Ne manquez pas les prochains événements."
          subtitle="Vous voulez faire partie de la communauté ? Inscrivez-vous ici pour recevoir en avant-première les dates à Dakar, Paris et nos prochains épisodes."
          showStateToolbar={false}
          onOpenPrivacy={onOpenPrivacy}
        />
      </section>
    </main>
  )
}
