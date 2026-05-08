import Link from "next/link";

const LeftSideBar = ({ categories, activeId }) => {
  const wantedFiles = [
    {
      id: "X-01",
      subject: "The Shadow Architect",
      offence: "Mass Data Encryption",
      status: "CRITICAL",
    },
    {
      id: "X-09",
      subject: "Silas 'Viper' Vane",
      offence: "Archive Infiltration",
      status: "AT LARGE",
    },
    {
      id: "X-22",
      subject: "Entity: 404",
      offence: "Digital Identity Theft",
      status: "UNKNOWN",
    },
    {
      id: "X-45",
      subject: "The Ink Bleeder",
      offence: "Propaganda Forgery",
      status: "WANTED",
    },
    {
      id: "X-77",
      subject: "Cora Glass",
      offence: "Espionage: Sector 9",
      status: "COMPROMISED",
    },
    {
      id: "X-88",
      subject: "The Draconic Weaver",
      offence: "Network Arson",
      status: "WANTED",
    },
    {
      id: "X-92",
      subject: "Ghost Signal",
      offence: "Frequency Hijacking",
      status: "TRACKING",
    },
    {
      id: "X-99",
      subject: "High Priest Kael",
      offence: "Ancient Text Smuggling",
      status: "AT LARGE",
    },
  ];

  return (
    <div className="flex flex-col gap-6 md:gap-8 transition-colors duration-700">
      <section className="bg-slate-500 p-4 md:p-5 rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.2)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.05)]">
        <h2 className="font-serif font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-white border-b-2 border-white/30 pb-2 mb-4 md:mb-6 text-xs md:text-sm">
          Archive Index
        </h2>

        <ul className="flex flex-col gap-1.5 md:gap-2">
          {categories.news_category.map((category) => {
            const isActive = activeId === category.category_id;
            return (
              <li
                key={category.category_id}
                className={`
                  relative transition-all duration-300 group
                  ${
                    isActive
                      ? "bg-white text-slate-800 translate-x-1 md:translate-x-2 shadow-md"
                      : "text-white/80 hover:text-white hover:translate-x-0.5"
                  }
                `}
              >
                <Link
                  href={`/category/${category.category_id}`}
                  className="block py-2 md:py-3 px-3 md:px-4 font-serif font-black uppercase text-[10px] md:text-xs tracking-[0.1em] md:tracking-[0.2em]"
                >
                  {isActive && <span className="mr-1 md:mr-2">▶</span>}
                  {category.category_name}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-3 md:gap-4">
        <div className="flex items-center justify-between border-b-2 border-black dark:border-white/20 pb-2 mb-2">
          <h2 className="font-mono text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-black dark:text-white/80">
            Wanted Dossiers
          </h2>
          <span className="animate-pulse w-1.5 h-1.5 md:w-2 md:h-2 bg-red-700 rounded-full"></span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:gap-4">
          {wantedFiles.map((file) => (
            <div
              key={file.id}
              className="relative group p-3 md:p-4 border border-black/10 transition-all duration-300 hover:rotate-1 hover:shadow-lg bg-[#fdfcfb] dark:bg-[#e5e1d8] shadow-sm"
            >
              <div className="flex justify-between items-baseline mb-1">
                <span className="font-mono text-[8px] md:text-[9px] text-red-800 font-bold tracking-tighter">
                  ID: {file.id}
                </span>
                <span
                  className={`font-mono text-[7px] md:text-[8px] px-1 border-2 ${
                    file.status === "CRITICAL" || file.status === "AT LARGE"
                      ? "border-red-700 text-red-700 font-black animate-[pulse_1s_ease-in-out_infinite]"
                      : "border-black/40 text-black/60"
                  }`}
                >
                  {file.status}
                </span>
              </div>

              <h3 className="font-serif font-black uppercase text-[11px] md:text-[13px] text-slate-900 group-hover:text-red-900 transition-colors leading-none">
                {file.subject}
              </h3>

              <p className="font-mono text-[7px] md:text-[8px] uppercase leading-tight mt-1.5 md:mt-2 text-slate-600">
                OFFENCE: {file.offence}
              </p>

              <div className="absolute right-1.5 md:right-2 bottom-1.5 md:bottom-2 opacity-[0.08] group-hover:opacity-20 transition-opacity pointer-events-none">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-4 border-red-900 flex items-center justify-center text-[7px] md:text-[8px] font-black -rotate-12">
                  SECURE
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-3 md:mt-4 p-3 md:p-4 border-2 border-dashed border-black/20 dark:border-white/10 text-center opacity-30">
        <p className="font-mono text-[7px] md:text-[8px] uppercase tracking-[0.2em] md:tracking-[0.3em] leading-tight text-black dark:text-white">
          System Integrity: Secure <br />
          <span className="font-black">DRGN.NETWORK.CORE</span>
        </p>
      </div>
    </div>
  );
};

export default LeftSideBar;
