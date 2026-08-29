import React from 'react';
import AnimatedTitle from './AnimatedTitle';
import Button from './Button';

const Prologue = () => {
  return (
    <section id="prologue" className="min-h-dvh w-screen bg-black px-6 py-24 text-blue-50 sm:px-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <p className="font-general text-sm uppercase md:text-[10px]">chapter one</p>

        <AnimatedTitle
          title="The Awak<b>e</b>ning <br /> Beg<b>i</b>ns H<b>e</b>re"
          sectionId="#prologue"
          containerClass="mt-5"
        />

        <p className="mt-8 max-w-2xl font-circular-web text-blue-50/80">
          Long before the first player logged in, the realms of Nexus, Vault,
          and the Hidden Edge existed as scattered fragments — isolated worlds
          with no memory of one another. Every game was an island. Every hero
          fought alone.
        </p>

        <p className="mt-4 max-w-2xl font-circular-web text-blue-50/60">
          Then came the Convergence. A signal, sent from the boundless pillar
          of SaroXZ, tore through the walls between worlds and stitched them
          into a single, shared frontier. Now, players from a thousand
          different games wake up in the same universe — their choices,
          their guilds, and their legacies bound together for the first time.
        </p>

        <p className="mt-4 max-w-2xl font-circular-web text-blue-50/60">
          You are one of the first to cross over. What you do next writes
          the opening chapter of a story every other player will inherit.
        </p>

        <Button
          id="prologue-btn"
          title="continue reading"
          containerClass="mt-10 cursor-pointer"
        />
      </div>
    </section>
  );
};

export default Prologue;