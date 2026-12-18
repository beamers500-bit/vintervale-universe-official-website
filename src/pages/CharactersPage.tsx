import { Users } from 'lucide-react';
import { characters } from '@/data/characters';
import { CharacterCard } from '@/components/content/CharacterCard';
import { SectionHeading, Ornament, EmptyState } from '@/components/ui/Decorations';

export function CharactersPage() {
  return (
    <div className="pt-24">
      <section className="section-padding pb-12">
        <div className="container-wide text-center">
          <Ornament className="mb-8" />
          <p className="eyebrow mb-4">Dramatis Personae</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink-50 text-balance">Characters</h1>
          <Ornament className="mt-8" />
          <p className="body-serif mt-8 max-w-2xl mx-auto text-ink-300">
            Meet the royals, companions, warriors, elders and ancient powers who shape The Vintervale Chronicles and its expanding universe.
          </p>
          <div className="mt-8 inline-flex items-center gap-3 border border-gold-500/20 bg-ink-900/50 px-5 py-3 rounded-sm">
            <span className="font-display text-2xl text-gold-300">{characters.length}</span>
            <span className="font-sans text-xs uppercase tracking-[0.18em] text-ink-400">Official character profiles</span>
          </div>
        </div>
      </section>

      <section className="section-padding pt-8">
        <div className="container-wide">
          {characters.length > 0 ? (
            <>
              <SectionHeading eyebrow="The Cast of Book One" title="Characters of Vintervale" center={false} />
              <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
                {characters.map((char) => (
                  <CharacterCard key={char.id} character={char} />
                ))}
              </div>
            </>
          ) : (
            <EmptyState
              title="The Cast Is Being Assembled"
              message="Character profiles will appear here as they are added from the author's source material."
              icon={<Users size={40} />}
            />
          )}
        </div>
      </section>

      <section className="pb-20">
        <div className="container-prose text-center">
          <Ornament className="mb-8" />
          <p className="font-serif text-ink-500 italic text-lg">
            This official character archive grows with the published stories. Profiles remain spoiler-conscious, and new portraits are added only when their visual canon is established.
          </p>
        </div>
      </section>
    </div>
  );
}
