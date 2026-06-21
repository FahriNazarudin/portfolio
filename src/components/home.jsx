export default function Home(){
    return (
      <>
        <section
          className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:pb-24 lg:pt-16"
          aria-labelledby="hero-title"
        >
          <div className="max-w-2xl">
            <h1
              className="text-4xl font-bold leading-tight tracking-normal sm:text-5xl lg:text-[34px] xl:text-4xl"
              id="hero-title"
            >
              Fahri is a <span className="text-[#c778dd]">web designer</span>{" "}
              and <span className="text-[#c778dd]">front-end developer</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#abb2bf]">
              He crafts responsive websites where technologies meet creativity
            </p>
            <a
              className="mt-7 inline-flex border border-[#c778dd] px-5 py-2.5 text-base font-medium text-[#ffffff] transition-colors hover:bg-[#c778dd]/20"
              href="#contacts"
            >
              Contact me!!
            </a>
          </div>

          <div
            className="relative mx-auto h-[430px] w-full max-w-[520px] sm:h-[520px]"
            aria-label="Developer portrait illustration"
          >
            <div className="absolute left-[7%] top-[21%] h-32 w-32 border-2 border-[#c778dd]" />
            <div className="absolute left-[16%] top-[31%] h-16 w-32 border-2 border-[#c778dd]" />
            <div className="absolute right-[1%] top-[51%] h-28 w-28 bg-[radial-gradient(circle,#abb2bf_2px,transparent_2px)] [background-size:22px_22px]" />

            <div className="absolute bottom-16 left-1/2 h-[360px] w-[330px] -translate-x-1/2 sm:h-[440px] sm:w-[390px]">
              <div className="absolute left-1/2 top-7 h-64 w-52 -translate-x-1/2 rounded-t-[44%] bg-[#15181d] shadow-[inset_0_0_0_12px_#20242b]" />
              <div className="absolute left-1/2 top-0 h-20 w-40 -translate-x-1/2 -rotate-6 rounded-t-full border-t-[18px] border-[#1b1f25] bg-[#30343b] shadow-[0_10px_0_#0f1115]" />
              <div className="absolute left-1/2 top-20 h-36 w-28 -translate-x-1/2 rounded-b-[50%] bg-[#0d0f12]" />
              <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-t-[48%] bg-[#161a20] shadow-[inset_30px_0_35px_#22272f,inset_-25px_0_30px_#0f1216]" />
              <div className="absolute bottom-4 right-1 h-24 w-48 -rotate-12 rounded-[999px] bg-[#13171c] shadow-[inset_24px_-10px_24px_#242a32]" />
            </div>

            <div className="absolute bottom-8 left-1/2 flex w-[min(100%,430px)] -translate-x-1/2 items-center gap-3 border border-[#abb2bf] bg-[#282c33]/95 px-3 py-2 text-sm text-[#abb2bf] sm:text-base">
              <span className="size-4 shrink-0 bg-[#c778dd]" />
              <span>
                Currently working on{" "}
                <strong className="font-bold text-[#ffffff]">Portfolio</strong>
              </span>
            </div>
          </div>
        </section>

        <section
          className="mx-auto flex w-full max-w-3xl justify-center px-5 pb-16 sm:px-8"
          aria-label="Favorite quote"
        >
          <blockquote className="relative w-full">
            <span className="absolute -top-6 left-4 bg-[#282c33] px-2 text-6xl font-bold leading-none text-[#abb2bf]">
              “
            </span>
            <p className="border border-[#abb2bf] px-8 py-8 text-xl font-semibold leading-relaxed sm:text-2xl">
              With great power comes great electricity bill
            </p>
            <span className="absolute -bottom-5 right-5 bg-[#282c33] px-2 text-6xl font-bold leading-none text-[#abb2bf]">
              ”
            </span>
            <cite className="ml-auto block w-fit border-x border-b border-[#abb2bf] px-6 py-3 text-xl not-italic text-[#ffffff] sm:text-2xl">
              - Dr. Who
            </cite>
          </blockquote>
        </section>
      </>
    );
}