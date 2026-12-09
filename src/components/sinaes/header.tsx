'use client';

export function Header() {
  return (
    <header className="relative flex w-full min-h-[240px] md:min-h-[340px] items-end overflow-hidden bg-[#00338C] bento-shadow px-4 py-[26px] md:py-10 md:px-[max(1rem,calc((100%-1180px)/2+1rem))]">
      <img
        src="https://nkqzmawfofgnynvywzbd.supabase.co/storage/v1/object/public/icon/ChatGPT%20Image%2023%20de%20set.%20de%202026%2C%2011_02_47.png"
        alt="Fachada principal UEMS"
        className="absolute inset-0 w-full h-full object-cover object-center"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#002255]/95 via-[#00338c]/60 to-transparent" />
      <div className="relative z-10 min-w-0">
        <h1 className="text-[30px] md:text-5xl font-black tracking-[-0.03em] text-white leading-[1.08] max-w-[680px]">
          Portal de Indicadores de Ensino
        </h1>
        <p className="text-blue-100 text-[14.5px] md:text-lg mt-3.5 font-medium max-w-[560px]">
          Monitoramento Estratégico Institucional para Gestão de Qualidade · UEMS
        </p>
      </div>
    </header>
  );
}
