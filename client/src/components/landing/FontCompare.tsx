export default function FontCompare() {
  const fonts = [
    { name: "Bebas Neue", family: "'Bebas Neue', sans-serif", weight: 400 },
    { name: "Montserrat Black", family: "'Montserrat', sans-serif", weight: 900 },
    { name: "Oswald Bold", family: "'Oswald', sans-serif", weight: 700 },
  ];

  return (
    <section className="bg-black py-16 px-4 border-b-2 border-amber-500/30">
      <div className="container mx-auto">
        <p className="text-center text-amber-400 text-sm uppercase tracking-widest mb-10 font-semibold">Font Comparison — Pick Your Favorite</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fonts.map((font) => (
            <div key={font.name} className="text-center p-6 rounded-2xl border border-white/10 bg-white/5">
              <p className="text-amber-400 text-sm font-semibold mb-4 uppercase tracking-wider">{font.name}</p>
              <h2
                className="text-5xl md:text-6xl lg:text-7xl text-white leading-[0.9] mb-4"
                style={{ fontFamily: font.family, fontWeight: font.weight }}
              >
                MORE THAN<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-400 to-primary">
                  A MATE
                </span>
              </h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
