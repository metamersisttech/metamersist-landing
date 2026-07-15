import { featureSection } from "../content";

export function FeatureSection() {
  const badgeColors = {
    purple: "text-purple",
    orange: "text-orange",
    teal: "text-teal",
  };

  const ctaColors = {
    purple: "bg-purple-light text-purple hover:bg-purple/20",
    orange: "bg-orange-light text-orange hover:bg-orange/20",
    teal: "bg-teal-light text-teal hover:bg-teal/20",
  };

  const boxColors = {
    purple: "bg-purple-light",
    orange: "bg-orange-light",
    teal: "bg-teal-light",
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Constrained content */}
      <div className="max-w-3xl">
        {/* Badge */}
        <p className={`font-semibold text-xl mb-4 ${badgeColors[featureSection.badgeColor]}`}>
          {featureSection.badge}
        </p>

        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight break-words mb-6 text-left">
          {featureSection.title}
        </h2>

        {/* Description */}
        <p className="text-text-muted text-xl font-medium leading-relaxed mb-8 text-left max-w-2xl">
          {featureSection.description}
        </p>

        {/* CTA Button */}
        <a
          href={featureSection.ctaHref}
          className={`inline-block px-6 py-3 rounded-full font-medium transition-colors ${ctaColors[featureSection.badgeColor]}`}
        >
          {featureSection.ctaText}
        </a>

        {/* Feature Grid - 2 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mt-12">
          {featureSection.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex items-center gap-4">
                <Icon
                  className="w-6 h-6 text-foreground flex-shrink-0"
                  strokeWidth={1.5}
                  fill="currentColor"
                />
                <span className="font-medium text-xl text-foreground">
                  {feature.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* Full-width showcase box */}
      <div className={`mt-16 mx-auto w-full rounded-3xl overflow-hidden ${boxColors[featureSection.badgeColor]}`}>
        <div className="p-6 sm:p-8 lg:p-10">
          {/* Mock terminal header */}
          <div className="bg-white/60 rounded-2xl overflow-hidden shadow-sm">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-black/5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs text-gray-400 font-mono">metamersist · model-dashboard</span>
            </div>
            {/* LegalMind chat preview */}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">LegalMind AI</p>
                  <p className="text-xs text-gray-400">RAG · LangGraph agents · Indian legal corpus</p>
                </div>
                <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded-full">Live</span>
              </div>

              {/* Sample query */}
              <div className="flex justify-end">
                <div className="bg-purple-600 text-white text-sm rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs">
                  What are my rights if my landlord refuses to return my security deposit?
                </div>
              </div>

              {/* Agent response */}
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-purple-100 flex-shrink-0 flex items-center justify-center mt-1">
                  <svg className="w-3.5 h-3.5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <div className="bg-gray-100 text-gray-800 text-sm rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
                  Under the <span className="font-medium text-purple-700">Transfer of Property Act, 1882</span> and the applicable state Rent Control Act, your landlord must return the deposit within 30 days of vacating. You may issue a legal notice under Section 106 and file a claim in the Rent Authority or Civil Court. Relevant citation: <span className="font-medium text-purple-700">Suresh v. Mehta (2019)</span>.
                </div>
              </div>

              {/* Agent trace */}
              <div className="mt-4 bg-gray-50 rounded-xl p-4 space-y-2">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Agent trace</p>
                {[
                  { step: "Query rewritten", detail: "Expanded to legal terminology" },
                  { step: "Retrieved 8 documents", detail: "Indian legal corpus · TPA, Rent Acts" },
                  { step: "LangGraph agent", detail: "Reasoned over precedents + statutes" },
                  { step: "Response generated", detail: "Grounded, cited, jurisdiction-aware" },
                ].map((t) => (
                  <div key={t.step} className="flex items-center gap-3 text-xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                    <span className="font-medium text-gray-700">{t.step}</span>
                    <span className="text-gray-400">— {t.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
