import Image from 'next/image';
import Phone from '../components/Phone';
import { BASE, GAME_URL, PORTFOLIO_URL, REPO_URL } from '../lib/base';

/*
  kind: gaming (page type software). Look: the game's own palette and Bricolage Grotesque, not dealt.
  Motion: the hero enters once (data-enter, motion.js); the hover and press layer (motion.css);
  one dealt moment, iris-opens on #capturas: the screenshots open through a circle, like a card
  being revealed.
*/

const FACTS = ['De 3 a 20 jugadores', '15 temáticas', 'Más de mil palabras', 'Anda sin internet'];

const STEPS = [
  {
    title: 'Armá la ronda',
    body: 'Cargá los jugadores en el orden en que están sentados y elegí temáticas, impostores y pista.',
    shot: 'setup',
    alt: 'Pantalla de setup de Impostor con cuatro jugadores en lista, el selector de impostores y el botón Jugar.',
  },
  {
    title: 'Pasá el celu',
    body: 'Cada uno mantiene apretada la carta para ver su palabra. El impostor ve otra cosa.',
    shot: 'crew',
    alt: 'Carta abierta en verde agua con la palabra secreta Nudillos, mientras se la mantiene apretada.',
  },
  {
    title: 'Debatan y revelen',
    body: 'Cada uno dice una palabra relacionada, votan señalando a la vez y revelan al impostor.',
    shot: 'reveal',
    alt: 'Pantalla final: el impostor era Jugador 2, la palabra era Nudillos y su pista, Puerta.',
  },
];

const FEATURES = [
  {
    title: 'Arma la ronda en una pantalla',
    body: 'Jugadores reordenables, impostores fijos o al azar. Todo queda guardado en el celu.',
  },
  {
    title: 'Da cuatro tipos de pista',
    body: 'Ninguna, una palabra relacionada, la temática o una palabra parecida que el impostor cree propia.',
  },
  {
    title: 'No repite palabras',
    body: 'Más de mil palabras cotidianas en 15 temáticas, una de IT para programadores.',
  },
  {
    title: 'Muestra la palabra solo apretando',
    body: 'La carta se cierra al soltarla, y pasar se habilita después de verla.',
  },
  {
    title: 'Cronometra el debate',
    body: 'Sortea quién empieza, con pausa, +30 segundos y vibración y sonido al final.',
  },
  {
    title: 'Se instala y anda sin internet',
    body: 'Se instala desde el setup y funciona offline desde la segunda visita.',
  },
];

const GALLERY = [
  {
    shot: 'random',
    alt: 'Selector de impostores en Al azar: nadie sabe cuántos hay, entre 1 y 2.',
  },
  {
    shot: 'similar',
    alt: 'Carta de Jugador 4, uno de los impostores, con la pista Parecida: ve la palabra Ushuaia y no sabe que es impostor.',
  },
  {
    shot: 'running',
    alt: 'Debate en curso: empieza Jugador 2 y el timer marca 2:55.',
  },
  {
    shot: 'reveal2',
    alt: 'Revelación con dos impostores, Jugador 1 y Jugador 4: la palabra era El Calafate y la de ellos, Ushuaia.',
  },
];

export default function Home() {
  return (
    <>
      <header className="nav absolute inset-x-0 top-0 z-20">
        <a
          href="#contenido"
          className="sr-only z-50 rounded-xl bg-paper px-4 py-3 font-semibold text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>
        <div className="wrap flex h-20 items-center justify-between gap-6">
          <span className="flex items-center gap-3 text-xl font-extrabold tracking-tight [font-stretch:80%]">
            <Image src={`${BASE}/icon.svg`} alt="" width={36} height={36} className="rounded-lg" />
            Impostor
          </span>
          <nav aria-label="Secciones" className="flex items-center gap-8">
            <a href="#como-se-juega" className="m-link m-link--bare hidden py-3 text-chalk hover:text-paper lg:inline">
              Cómo se juega
            </a>
            <a href="#funciones" className="m-link m-link--bare hidden py-3 text-chalk hover:text-paper lg:inline">
              Funciones
            </a>
            <a href="#capturas" className="m-link m-link--bare hidden py-3 text-chalk hover:text-paper lg:inline">
              Capturas
            </a>
            <a href={GAME_URL} className="btn btn--primary h-11 px-5 text-base">
              Jugar ahora
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section className="hero relative flex min-h-[100svh] items-center pb-8 pt-20 lg:pb-16 lg:pt-28" data-enter aria-labelledby="hero-h">
          <div className="wrap grid items-center gap-6 lg:grid-cols-12 lg:gap-6">
            <div className="hero-text flex flex-col items-start gap-5 sm:gap-7 lg:col-span-6">
              <h1
                id="hero-h"
                className="max-w-[12ch] text-[2.6rem] font-extrabold leading-[0.95] tracking-tight [font-stretch:80%] sm:text-7xl"
              >
                Impostor, juego de grupo con un solo celular
              </h1>
              <p className="max-w-[34rem] text-base leading-relaxed text-paper/75 sm:text-xl">
                Todos reciben la misma palabra menos el impostor. Se pasan el celu, cada uno mira su carta en secreto
                y después debaten hasta descubrirlo.
              </p>
              <div className="btn-row flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a href={GAME_URL} className="btn btn--primary">
                  Jugar ahora
                </a>
                <a href="#como-se-juega" className="btn btn--secondary">
                  Ver cómo se juega
                </a>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-1 text-base text-chalk">
                {FACTS.map((fact) => (
                  <li key={fact} className="flex items-center gap-2">
                    <span aria-hidden className="size-1.5 rounded-full bg-coral" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
            <div data-enter-media className="flex gap-5 lg:col-span-6 lg:col-start-7">
              <Phone
                shot="pass"
                preload
                sizes="(min-width: 1024px) 260px, 60vw"
                className="aspect-[390/450] w-[60%] max-w-[260px] sm:aspect-auto sm:w-[44%]"
                imgClassName="h-full object-cover object-top sm:h-auto"
                alt="Pantalla de reparto de Impostor: Pasale el celu a Jugador 1, sobre la carta cerrada que dice Mantené apretado."
              />
              <Phone
                shot="impostor"
                preload
                sizes="(min-width: 1024px) 260px, 44vw"
                className="hidden w-[44%] max-w-[260px] sm:block"
                alt="Carta abierta en coral: Sos el impostor, con la pista Puerta."
              />
            </div>
          </div>
        </section>

        <section id="como-se-juega" className="section" aria-labelledby="como-h">
          <div className="wrap">
            <h2 id="como-h" className="text-4xl font-extrabold tracking-tight [font-stretch:85%] sm:text-5xl">
              Una ronda en tres pasos
            </h2>
            <p className="mt-4 max-w-[38rem] text-lg text-paper/75">
              Alcanza con un celular y un grupo sentado en ronda.
            </p>
            <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex items-center gap-5 md:flex-col md:items-start md:gap-6">
                  <Phone
                    shot={step.shot}
                    alt={step.alt}
                    sizes="(min-width: 768px) 172px, 40vw"
                    className="w-[40%] shrink-0 md:w-full md:max-w-[172px]"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="text-base font-semibold tabular-nums text-coral">Paso {i + 1}</span>
                    <h3 className="text-2xl font-bold tracking-tight">{step.title}</h3>
                    <p className="max-w-[22rem] text-paper/75">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="funciones" className="section" aria-labelledby="funciones-h">
          <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <h2 id="funciones-h" className="text-4xl font-extrabold tracking-tight [font-stretch:85%] sm:text-5xl">
                Funciones del juego
              </h2>
              <p className="mt-4 max-w-[38rem] text-lg text-paper/75">
                Hecho para un celular que pasa de mano en mano.
              </p>
              <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {FEATURES.map((feature) => (
                  <li key={feature.title} className="flex flex-col gap-2 border-t border-line pt-5">
                    <h3 className="text-xl font-bold tracking-tight">{feature.title}</h3>
                    <p className="text-paper/75">{feature.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-5 lg:col-span-6 lg:col-start-7">
              <Phone
                shot="themes"
                sizes="(min-width: 1024px) 260px, 45vw"
                className="w-1/2 max-w-[260px]"
                alt="Setup de Impostor con las 15 temáticas como botones y los cuatro tipos de pista del impostor."
              />
              <Phone
                shot="install"
                sizes="(min-width: 1024px) 260px, 45vw"
                className="w-1/2 max-w-[260px]"
                alt="Final del setup: 3 minutos para debatir, el interruptor de sonido y vibración y el botón Instalar como app."
              />
            </div>
          </div>
        </section>

        <section
          id="capturas"
          className="section bg-table"
          aria-labelledby="capturas-h"
          data-moment="iris-opens"
          data-moment-opts='{"from": "base"}'
        >
          <div className="wrap">
            <h2 id="capturas-h" className="text-4xl font-extrabold tracking-tight [font-stretch:85%] sm:text-5xl">
              Capturas de una ronda con dos impostores
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
              {GALLERY.map((item) => (
                <li key={item.shot}>
                  <Phone shot={item.shot} alt={item.alt} sizes="(min-width: 768px) 282px, 45vw" className="w-full" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="closing flex min-h-[100svh] flex-col pt-24 lg:pt-[120px]" aria-labelledby="cierre-h">
        <div className="wrap grid flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col items-start gap-7 lg:col-span-6">
            <h2
              id="cierre-h"
              className="max-w-[14ch] text-5xl font-extrabold leading-[0.95] tracking-tight [font-stretch:80%] sm:text-7xl"
            >
              Impostor abre en el navegador del celu
            </h2>
            <p className="max-w-[34rem] text-lg text-paper/75 sm:text-xl">
              Sin cuenta y sin descarga: lo abrís, cargás los nombres y pasás el celu.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={GAME_URL} className="btn btn--primary">
                Jugar ahora
              </a>
              <a href={REPO_URL} className="btn btn--secondary">
                Ver el código
              </a>
            </div>
          </div>
          <Image
            src={`${BASE}/icon.svg`}
            alt=""
            width={512}
            height={512}
            className="hidden w-full max-w-[360px] rounded-[3rem] lg:col-span-6 lg:col-start-7 lg:block"
          />
        </div>
        <div className="footer wrap mt-16 flex flex-col gap-x-8 gap-y-2 border-t border-line py-8 text-paper/75 sm:flex-row sm:items-center">
          <p>Proyecto de portfolio de Lorenzo Graizzaro.</p>
          <ul>
            <li>
              <a href={PORTFOLIO_URL} className="inline-block py-3 text-paper">
                Ver el portfolio
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
