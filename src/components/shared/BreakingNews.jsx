import Marquee from "react-fast-marquee";

const BreakingNews = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between gap-2 items-center bg-gray-700 py-2 px-3 md:px-4 rounded-xl container mx-auto mx-4 md:mx-auto">
      <button className="btn bg-pink-900 text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2 rounded-md whitespace-nowrap">
        Latest News
      </button>
      <Marquee pauseOnHover={true} speed={50} gradient={false}>
        <span className="text-xs md:text-sm font-serif">
          ncursion at the Northern Vaults has left high-ranking officials in a
          state of absolute silence as forensic units discover traces of
          draconic essence within the digital mainframe, marking the first
          confirmed breach of Sector 7 by the Acolytes of Merlin in over three
          decades. A ghost signal originating from the Dark Crystal&apos;s deep-sea
          archives has successfully hijacked global broadcast frequencies for
          precisely twelve seconds, transmitting a sequence of archaic glyphs
          that Annantskon claims is a direct prophecy regarding the &quot;Obsidian
          Eclipse&quot; scheduled for late autumn. In the financial sector, the Great
          Ledger of the South has spontaneously combusted after being touched by
          a Merlin-class wand, effectively erasing the debt records of three
          sovereign nations and plunging the central markets into a beautiful,
          chaotic vacuum of untraceable magical transactions. Simultaneously,
          news from the frontier reports that Petter Merlin himself was spotted
          boarding a sub-orbital transport headed for the neutral moon colonies,
          carrying a briefcase believed to contain the shards of the Dark
          Crystal required to reboot the world&apos;s mana supply. Under the streets
          of the capital, urban explorers have uncovered a forgotten library
          where the books appear to be writing themselves in real-time,
          chronicling Annantskon&apos;s secret alliance with the shadow-weaving
          dragons before the events even occur in our physical realm. Tensions
          rise as the Imperial Guard issues a &quot;Code Red&quot; following the
          disappearance of the Sun-Crystal from the Apex Spire, an artifact
          whose magical absence threatens to destabilize the gravity wells of
          the surrounding districts and leave the city vulnerable to Merlin&apos;s
          arcane influence. In a startling turn of events, the Shadow Architect
          has claimed responsibility for the mass encryption of the state&apos;s
          genetic database, demanding a ransom paid in pure &quot;Essence of the Dark
          Crystal&quot; rather than any digital currency recognized by the modern
          banks. Finally, the sky over the Wastelands has turned a permanent
          shade of crimson as the first of the Great Drakes was sighted circling
          the ruins, signaling that Petter Merlin&apos;s circle of friends has
          successfully thinned the veil between the recorded past and the
          inevitable, magical future.
        </span>
      </Marquee>
    </div>
  );
};

export default BreakingNews;
