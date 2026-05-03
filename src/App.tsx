function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background">
      {/* Fullscreen background image — fixed so it follows on scroll */}
      <img
        src="https://images.unsplash.com/photo-1765871320020-4dc601d61f72?fm=jpg&q=80&w=3000&auto=format&fit=crop"
        alt=""
        className="fixed inset-0 z-0 h-full w-full object-cover"
      />

      {/* Dark gradient overlay for text legibility */}
      <div
        className="fixed inset-0 z-0"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0.55) 100%)' }}
      />

      {/* ─── NAVIGATION ─── */}
      <nav className="relative z-10 mx-auto flex max-w-7xl flex-row items-center justify-between px-8 py-6">
        <a
          href="#"
          className="text-3xl tracking-tight text-foreground"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Amiens Far West<sup className="text-xs">®</sup>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#" className="text-sm text-foreground transition-colors">
            Accueil
          </a>
          <a href="#journee" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Journée
          </a>
          <a href="#soiree" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Soirée
          </a>
          <a href="#lanternes" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Lanternes
          </a>
          <a href="#contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Nous Trouver
          </a>
        </div>

        <button className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03]">
          Réserver
        </button>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative z-10 flex flex-col items-center px-6 pb-40 pt-32 text-center py-[90px]">
        <p className="animate-fade-rise mb-6 text-xs uppercase tracking-[0.4em] text-muted-foreground">
          🤠 Édition Annuelle · Parc Saint-Pierre · Amiens
        </p>

        <h1
          className="animate-fade-rise max-w-7xl text-5xl font-normal leading-[0.95] sm:text-7xl md:text-8xl"
          style={{
            fontFamily: "'Instrument Serif', serif",
            letterSpacing: '-2.46px',
          }}
        >
          Là où l'Ouest{' '}
          <em className="not-italic text-muted-foreground">renaît</em> au cœur{' '}
          <em className="not-italic text-muted-foreground">d'Amiens.</em>
        </h1>

        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Un événement annuel à thème Far West au Parc Saint-Pierre. Une journée
          enchantée pour les enfants, une soirée inoubliable pour les adultes,
          et une rivière de lanternes pour clore la magie.
        </p>

        <div className="animate-fade-rise-delay-2 mt-12 flex flex-wrap justify-center gap-4">
          <button className="liquid-glass cursor-pointer rounded-full px-14 py-5 text-base text-foreground hover:scale-[1.03]">
            Réserver ma place
          </button>
          <a
            href="#journee"
            className="liquid-glass flex cursor-pointer items-center rounded-full px-14 py-5 text-base text-foreground hover:scale-[1.03]"
          >
            Voir le programme
          </a>
        </div>
      </section>

      {/* ─── PARTIE I — JOURNÉE ENFANTS ─── */}
      <section id="journee" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="mb-20 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Partie I
          </p>
          <h2
            className="text-4xl leading-tight sm:text-6xl md:text-7xl"
            style={{ fontFamily: "'Instrument Serif', serif", letterSpacing: '-1.5px' }}
          >
            🌞 La Journée{' '}
            <em className="not-italic text-muted-foreground">des Enfants</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            En collaboration avec les écoles d'Amiens — défilé, goûter, fête.
          </p>
        </div>

        <div className="space-y-6">
          <ProgramCard
            time="10h00"
            phase="Matin"
            icon="🎺"
            title="Le Grand Défilé des Petits Cow-boys"
            description="Les enfants des écoles partenaires d'Amiens arrivent en cortège depuis les abords du parc, costumés en cow-boys, shérifs, outlaws, Natives, danseuses de saloon… Chaque école forme sa propre troupe avec une bannière et un accompagnateur."
            extra="Le défilé traverse les allées principales du Parc Saint-Pierre, accompagné d'une fanfare ou d'un orchestre jouant des airs de western. Les parents et badauds forment la haie d'honneur."
            tags={['Défilé officiel', 'Écoles partenaires', 'Costumes']}
          />
          <ProgramCard
            time="12h00"
            phase="Midi"
            icon="🍖"
            title="Le Repas du Ranch"
            description="Repas thématique servi en plein air sur des grandes tables en bois façon saloon. Au menu : hot-dogs « Cow-boy », brochettes, maïs grillé, haricots tex-mex, sodas et limonades. Une animation de cuisiniers déguisés en cuisiniers de campagne complète l'ambiance."
            extra="Des stands food trucks décorés en diligences et charrettes complètent l'offre pour les familles présentes."
            tags={['Repas thématique', 'Food trucks', 'En plein air']}
          />
          <ProgramCard
            time="14h00"
            phase="Après-midi"
            icon="🎸"
            title="Concert Far West Junior"
            description="Un concert vivant de musique country & western pour les enfants : un groupe ou DJ spécialisé joue des morceaux festifs et dansants (country pop, bluegrass accessible, ambiance rodéo). Les enfants sont invités à danser, taper dans les mains, et participer."
            extra="En parallèle du concert, le jury procède à la pré-sélection des meilleurs costumes parmi tous les participants du défilé."
            tags={['Concert live', 'Country & Western', 'Danse']}
          />
          <ProgramCard
            time="15h30"
            phase="Clôture journée"
            icon="🏆"
            title="Révélation du Meilleur Costume Enfant"
            description="Les 5 finalistes défilent à nouveau sur scène devant le public. Le public vote à main levée (ou via QR code). Le vainqueur est sacré « Shérif d'Amiens » avec un badge étoile officiel."
            extra="Lots : Trophées western, bons cadeaux librairie/jouets, kit cow-boy complet, diplômes pour tous les participants."
            tags={['Vote public', 'Lots enfants', 'Cérémonie']}
          />
        </div>

        {/* Activités annexes journée */}
        <div className="mt-24">
          <h3
            className="text-center text-3xl sm:text-4xl"
            style={{ fontFamily: "'Instrument Serif', serif", letterSpacing: '-0.8px' }}
          >
            Activités <em className="not-italic text-muted-foreground">annexes</em>
          </h3>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Accessibles toute la journée en marge du programme principal
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ActivityCard
              title="Tir à la Cible Western"
              description="Stand de tir avec arcs ou pistolets à fléchettes sur des cibles décorées de cactus et d'étoiles de shérif. Animateur costumé."
            />
            <ActivityCard
              title="Poney Express"
              description="Mini-circuit de promenade à poney ou cheval de bois à bascule géant pour les plus petits. Photo souvenir incluse."
            />
            <ActivityCard
              title="Lasso School"
              description="Atelier d'initiation au lancer de lasso animé par un cow-boy professionnel. Défis progressifs par tranche d'âge."
            />
            <ActivityCard
              title="Maquillage & Tatoos Western"
              description="Maquillage thématique : cicatrices d'outlaw, étoiles de shérif, peintures tribales. Tatouages éphémères."
            />
            <ActivityCard
              title="Chasse aux Pépites d'Or"
              description="Bac à sable géant avec paillettes dorées et petites pépites cachées à trouver. Chaque enfant repart avec son butin."
            />
            <ActivityCard
              title="Photobooth Saloon"
              description="Décor façade de saloon en bois, accessoires (chapeaux, revolver, étoile) pour des photos souvenirs mémorables."
            />
          </div>
        </div>
      </section>

      {/* ─── PARTIE II — SOIRÉE ADULTES ─── */}
      <section id="soiree" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="mb-20 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Partie II
          </p>
          <h2
            className="text-4xl leading-tight sm:text-6xl md:text-7xl"
            style={{ fontFamily: "'Instrument Serif', serif", letterSpacing: '-1.5px' }}
          >
            🌙 La Soirée{' '}
            <em className="not-italic text-muted-foreground">des Adultes</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Apéro · Défilé · Repas · Concert · Cérémonie · Lanternes
          </p>
        </div>

        <div className="space-y-6">
          <ProgramCard
            time="18h30"
            phase="Arrivée"
            icon="🥃"
            title="L'Apéro au Saloon"
            description="Accueil des participants costumés dans une atmosphère saloon : bar décoré en bois brut, lumières chaudes et bougies, musique d'ambiance western acoustique. Cocktails thématiques : « Whiskey Sunset », « Outlaw Punch », « Snake Venom » (sans alcool disponible)."
            extra="C'est également le moment de l'inscription au concours de costume et de la première présentation des tenues aux autres convives."
            tags={['Cocktails western', 'Accueil', 'Inscription concours']}
          />
          <ProgramCard
            time="19h30"
            phase="Défilé"
            icon="🌟"
            title="Le Grand Défilé des Adultes"
            description="Sous les projecteurs, chaque participant défile sur un « tapis rouge » façon western (moquette sable/ocre) devant le jury et le public. Un animateur présente chaque costume avec humour et panache. Le jury note en secret."
            extra="Ambiance musicale live : guitariste ou groupe acoustique country accompagne le défilé en live."
            tags={['Défilé officiel', 'Jury secret', 'Live acoustique']}
          />
          <ProgramCard
            time="20h30"
            phase="Dîner"
            icon="🍽️"
            title="Le Dîner du Cattle Drive"
            description="Dîner assis en plein air sous des guirlandes lumineuses et lampions. Tables en bois massif façon ranch. Menu : côtes de bœuf BBQ, chili con carne, cornbread, baked potatoes, salade de chou, brownie au caramel salé en dessert."
            extra="Service assuré par des « serveuses de saloon » et « cow-boys » en costume. Bouteilles de bière artisanale locale et limonade maison sur les tables."
            tags={['Dîner assis', 'BBQ Far West', 'Brasserie locale']}
          />
          <ProgramCard
            time="22h00"
            phase="Concert"
            icon="🎵"
            title="Grand Concert Far West"
            description="Un groupe de country-rock ou americana monte sur scène pour une heure trente de concert. Setlist mêlant classiques (Johnny Cash, Eagles, Creedence) et morceaux dansants. Dancefloor ouvert devant la scène, avec quelques initiations à la line dance en début de set."
            extra="Éclairages spectaculaires, fumée, projecteurs dorés pour une ambiance unique au cœur du parc."
            tags={['Concert live', 'Country-rock', 'Line dance', 'Dancefloor']}
          />
          <ProgramCard
            time="23h30"
            phase="Cérémonie"
            icon="🏆"
            title="Révélation du Meilleur Costume Adulte"
            description="Pause musicale solennelle. Les 3 finalistes remontent sur scène. L'animateur ouvre l'enveloppe et révèle le grand gagnant de l'édition. Tonnerre d'applaudissements, confettis dorés."
            extra="Lots : Trophée western sculpté, bouteille de whiskey gravée au nom du gagnant, bon de voyage/expérience, entrées gratuites pour l'édition suivante. Mention spéciale « Coup de Cœur du Public » avec QR code vote en salle."
            tags={['Cérémonie', 'Lots premium', 'Confettis']}
          />
        </div>

        {/* Activités annexes soirée */}
        <div className="mt-24">
          <h3
            className="text-center text-3xl sm:text-4xl"
            style={{ fontFamily: "'Instrument Serif', serif", letterSpacing: '-0.8px' }}
          >
            Activités <em className="not-italic text-muted-foreground">de la soirée</em>
          </h3>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Accessibles pendant l'apéro, le repas et les temps libres
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ActivityCard
              title="Poker du Sheriff"
              description="Tables de poker Far West avec jetons à l'effigie de l'événement. Partie amicale, pas d'argent réel — le gagnant remporte un lot."
            />
            <ActivityCard
              title="Tir au Tonneau"
              description="Tir à la carabine factice ou fléchettes sur des tonneaux et bouteilles décoratives. Classement affiché en temps réel."
            />
            <ActivityCard
              title="Rodéo Mécanique"
              description="Taureau mécanique gonflable pour les téméraires. Chrono affiché, classement des meilleurs temps de la soirée."
            />
            <ActivityCard
              title="Initiation Line Dance"
              description="Atelier en début de soirée animé par un danseur country. Chorégraphie simple apprise en 20 minutes, puis dansée collectivement."
            />
            <ActivityCard
              title="Photobooth Nocturne"
              description="Version adulte du photobooth : décors western illuminés, accessoires premium (chapeau Stetson, poncho, revolver). Impression sur place."
            />
            <ActivityCard
              title="Bar à Whiskey & Cocktails"
              description="Stand dédié avec dégustation de whiskies et bourbons, cocktails signature de l'événement, et mocktails pour les non-alcoolisés."
            />
          </div>
        </div>
      </section>

      {/* ─── LE CLOU DU SPECTACLE — LANTERNES ─── */}
      <section id="lanternes" className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center">
        <p className="mb-6 text-3xl tracking-[0.5em]">🏮 🏮 🏮</p>
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
          Le clou du spectacle
        </p>

        <h2
          className="text-4xl leading-[0.95] sm:text-6xl md:text-7xl"
          style={{ fontFamily: "'Instrument Serif', serif", letterSpacing: '-1.8px' }}
        >
          Minuit —{' '}
          <em className="not-italic text-muted-foreground">les Lanternes</em>{' '}
          sur l'eau.
        </h2>

        <p className="mx-auto mt-10 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Pour clore cette soirée magique, chaque participant reçoit une
          lanterne flottante illuminée aux couleurs Far West (rouge, or,
          orange). Dans le silence retrouvé, au bord des étangs du Parc
          Saint-Pierre, tous les convives posent simultanément leur lanterne sur
          l'eau. Une rivière de lumière prend vie dans l'obscurité, reflétée
          sur les Hortillonnages.
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-base italic leading-relaxed text-muted-foreground/80 sm:text-lg">
          Un moment de communion et d'émerveillement qui deviendra la signature
          visuelle de chaque édition.
        </p>
      </section>

      {/* ─── FOOTER ─── */}
      <footer id="contact" className="relative z-10 border-t border-white/10 px-6 py-16 text-center">
        <p
          className="text-2xl tracking-tight"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Amiens Far West<sup className="text-xs">®</sup>
        </p>
        <p className="mt-4 text-sm uppercase tracking-[0.3em] text-muted-foreground">
          Événement annuel à thème — Parc Saint-Pierre, Amiens
        </p>
        <p className="mt-3 text-xs text-muted-foreground/70">
          Un événement conçu pour durer — même thème, même magie, chaque année.
        </p>
      </footer>
    </div>
  )
}

/* ─────────── Sub-components ─────────── */

type ProgramCardProps = {
  time: string
  phase: string
  icon: string
  title: string
  description: string
  extra?: string
  tags: string[]
}

function ProgramCard({ time, phase, icon, title, description, extra, tags }: ProgramCardProps) {
  return (
    <article className="liquid-glass rounded-3xl p-8 sm:p-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        {/* Time column */}
        <div className="flex shrink-0 sm:w-40 sm:flex-col">
          <div
            className="text-3xl text-foreground sm:text-4xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {time}
          </div>
          <div className="ml-3 self-end text-xs uppercase tracking-[0.25em] text-muted-foreground sm:ml-0 sm:mt-2 sm:self-start">
            {phase}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="mb-4 flex items-start gap-4">
            <span className="text-3xl leading-none">{icon}</span>
            <h3
              className="text-2xl leading-tight sm:text-3xl"
              style={{ fontFamily: "'Instrument Serif', serif", letterSpacing: '-0.5px' }}
            >
              {title}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          {extra && (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground/80 sm:text-base">
              {extra}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

function ActivityCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="liquid-glass rounded-2xl p-6 transition-transform hover:scale-[1.02]">
      <h4
        className="mb-3 text-xl"
        style={{ fontFamily: "'Instrument Serif', serif", letterSpacing: '-0.3px' }}
      >
        {title}
      </h4>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

export default App
