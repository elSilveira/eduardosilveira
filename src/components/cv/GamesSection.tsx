import { Gamepad2, Play } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { games, resolveGameUrl } from '@/data/games';
import SectionHeading from './SectionHeading';

const GamesSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="games" className="relative py-24 md:py-32">
      <div className="container relative z-10">
        <SectionHeading
          label="Games"
          title="Playable in Your Browser"
          subtitle="Games I am building. No download, no sign-up: click and play."
        />

        <div
          ref={ref}
          className={`grid gap-6 md:grid-cols-2 animate-on-scroll ${isVisible ? 'visible' : ''}`}
        >
          {games.map((game) => (
            <a
              key={game.slug}
              href={resolveGameUrl(game.playUrl)}
              target="_blank"
              rel="noopener"
              className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.06] bg-gradient-card shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.12]"
            >
              <img
                src={resolveGameUrl(game.image)}
                alt={game.imageAlt}
                width={1200}
                height={630}
                loading="lazy"
                className="aspect-[1200/630] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary">
                  <Gamepad2 size={14} />
                  <span>{game.genre}</span>
                </div>
                <h3 className="mb-3 text-xl font-heading font-bold text-foreground transition-colors group-hover:text-primary">
                  {game.name}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{game.summary}</p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {game.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.07] bg-secondary/70 px-2.5 py-1 text-xs font-mono text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 pt-2 text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-primary">
                    <Play size={16} />
                    Play now
                  </span>
                  <span className="text-muted-foreground">{game.language}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamesSection;
