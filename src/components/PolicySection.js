import bg from "../assets/hero/bg.png";

export default function PolicySection({ title, sections }) {
  if (!sections || !Array.isArray(sections)) {
    return <p className="text-center text-gray-500">No sections available.</p>;
  }

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Fullscreen Background Layer */}
      <div
        className="fixed top-0 left-0 right-0 h-screen w-full -z-10 opacity- bg-cover bg-no-repeat bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>

      <div className="relative px-8 lg:px-[5vw] py-12 mt-8 md:mt-16 lg:mt-24">
        {/* Page Title */}
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-5 lg:mb-12">
          {title}
        </h1>

        {/* Sections */}
        {sections.map((section, idx) => (
          <div key={idx} className="mb-8">
            {/* Subtitle */}
            {section.subtitle && (
              <h2 className="text-lg lg:text-xl font-semibold text-[#000000] mb-4">
                {section.subtitle}
              </h2>
            )}

            {/* Simple text (paragraph) */}
            {section.text && (
              <p className="text-[#000000]/70 leading-relaxed text-[10px] lg:text-[13.5px]">
                {section.text}
              </p>
            )}

            {/* Bullet Points */}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc px-2 list-inside space-y-1 lg:space-y-2 text-[10px] lg:text-[13.5px] text-[#000000]/70">
                {section.bullets.map((point, pIdx) => (
                  <li key={pIdx}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
