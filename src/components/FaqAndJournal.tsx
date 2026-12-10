import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import {
  FAQ_ITEMS,
  JOURNAL_ARTICLES,
  type JournalArticle,
} from "../data/travelData";

interface FaqAndJournalProps {
  onOpenConsultation: () => void;
  onSelectArticle: (article: JournalArticle) => void;
}

export function FaqAndJournal({
  onOpenConsultation,
  onSelectArticle,
}: FaqAndJournalProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="bg-[#FAFAFA] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Intro */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C4842D]">
                  Centre d&apos;aide
                </p>
                <h2
                  className="mt-2.5 text-3xl sm:text-[2.5rem] font-semibold text-[#141414] leading-tight"
                  style={{ textWrap: "balance" }}
                >
                  Questions fréquentes
                </h2>
                <p className="mt-4 text-base text-[#6B7270] leading-relaxed max-w-sm">
                  Trouvez des réponses utiles pour planifier votre voyage en
                  toute confiance et sérénité.
                </p>
              </div>

              <p className="mt-10 text-sm text-[#141414]">
                Vous n&apos;avez pas trouvé votre réponse ?{" "}
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="font-medium text-[#6CA13B] hover:underline cursor-pointer"
                >
                  Discutons-en !
                </button>
              </p>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7">
              <div className="border-t border-neutral-200">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="border-b border-neutral-200"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#74A843]"
                      >
                        <span className="text-base sm:text-lg font-medium text-[#141414]">
                          {item.question}
                        </span>
                        <span className="shrink-0 text-[#141414]">
                          {isOpen ? (
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#6B7270]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Journal Section */}
      <section id="journal" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C4842D]">
              Carnet de voyage
            </p>
            <h2
              className="mt-2.5 text-3xl sm:text-[2.5rem] font-semibold text-[#141414] leading-tight"
              style={{ textWrap: "balance" }}
            >
              De l&apos;inspiration pour chaque voyage
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group rounded-2xl bg-[#FAFAFA] p-4 sm:p-5 border border-black/[0.05] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="text-left flex-1 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#74A843] rounded-xl"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-neutral-200">
                      <img
                        src={article.image}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-5 text-lg sm:text-xl font-semibold text-[#141414] leading-snug group-hover:text-[#629437] transition-colors">
                      {article.title}
                    </h3>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-neutral-200/80 flex items-center gap-2 text-xs text-[#6B7270] w-full">
                    <span>{article.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
