// Links de checkout
const CHECKOUT_BASICO = "https://pay.wiapy.com/Zo2DZMuXMzT7";
const CHECKOUT_COMPLETO = "#planos"; // TODO: link do Kit Completo ainda a definir

const modelos = [
  "Organizador de parede em crochê com arco-íris, bolsos para celular e óculos, pendurado na cabeceira da cama",
  "Painel de crochê em tons de terracota e verde pendurado na parede ao lado de uma planta pendente",
  "Organizador de crochê em arco com quatro bolsos para celular, óculos e carregador",
  "Organizador de parede em formato de girassol com bolsos para utensílios de cozinha",
  "Girassol de crochê com quatro bolsos guardando pincéis, lápis e tesoura no cantinho de artesanato",
  "Painel retangular de crochê com cinco bolsos pendurado em bastão de madeira sobre a escrivaninha",
  "Painel de crochê com bolsos pendurado na parede do quarto entre luzinhas e fotos",
  "Organizador de crochê na entrada de casa guardando cartas, chaves e carteira",
  "Arco-íris de crochê com franjas e bolso central pendurado acima do berço",
  "Arco-íris de crochê com borlas e bolso para flores secas pendurado na sala",
];

const pessoas = [
  "Mulher sorrindo segurando o organizador de crochê que acabou de terminar, no quarto",
  "Mulher ajustando as franjas de um painel de crochê em arco-íris perto da janela",
  "Duas mulheres crochetando juntas na varanda, com o painel de bolsos pendurado na parede",
  "Mulher guardando o celular no bolso do organizador pendurado na cabeceira, à luz do abajur",
  "Artesã crochetando um girassol na mesa da cozinha, com o organizador pronto na parede",
  "Mulher crochetando um bolso sentada no tapete do quarto, ao lado do painel em arco-íris",
  "Mãos crochetando um arco-íris sobre a mesa, entre novelos, botões e uma xícara de café",
  "Mulher crochetando o painel de bolsos na poltrona da sala, no fim da tarde",
  "Mulher pendurando o organizador de crochê na parede acima da cabeceira da cama",
  "Mulher crochetando o painel no sofá, com um cesto de novelos ao lado",
];

const passos = [
  ["ESCOLHA", "Escolha um dos modelos da coleção."],
  ["SEPARE", "Separe o fio e a agulha indicados na receita. A lista de materiais vem pronta em cada modelo."],
  ["TEÇA", "Siga o passo a passo carreira por carreira, com gráfico e explicação escrita lado a lado."],
  ["MONTE", "Costure os bolsos no painel seguindo as marcações de posição da própria receita."],
  ["PENDURE", "Coloque a alça, prenda os botões e veja sua cabeceira ganhar um cantinho só seu."],
];

const paraQuem = [
  ["🧶", "Está começando no crochê e quer um projeto bonito pra fazer"],
  ["📱", "Vive procurando o carregador, os óculos e o celular"],
  ["🏡", "Ama decoração aconchegante com tons de outono"],
  ["🎨", "Cria com as próprias mãos e adora um projeto novo"],
  ["🎁", "Gosta de presentear com algo feito à mão"],
  ["📦", "Quer produzir peças pra vender em feiras e no Instagram"],
];

const entregaveis = [
  "5 receitas completas de organizadores de parede em crochê",
  "Gráficos e explicação escrita carreira por carreira",
  "Lista de materiais e medidas de cada bolso",
  "Paletas de cores sugeridas para cada modelo",
  "Projetos do iniciante ao intermediário",
  "Acesso imediato pela área de membros",
];

const bonus = [
  {
    img: "bonus1",
    alt: "Bônus 1 — Guia de Crochê para Iniciantes",
    titulo: "🎁 BÔNUS 1 — GUIA DE CROCHÊ PARA INICIANTES",
    texto: "Os primeiros pontos: correntinha, ponto baixíssimo, ponto baixo e ponto alto, explicados com foto pra você começar sem travar.",
    valor: "R$ 12,90",
  },
  {
    img: "bonus2",
    alt: "Bônus 2 — Costura e Acabamento Sem Erro",
    titulo: "🎁 BÔNUS 2 — COSTURA E ACABAMENTO SEM ERRO",
    texto: "Como costurar os bolsos no painel, esconder as pontas do fio e deixar a peça com acabamento de loja.",
    valor: "R$ 9,90",
  },
  {
    img: "bonus3",
    alt: "Bônus 3 — Cartela de Paletas para Decoração",
    titulo: "🎁 BÔNUS 3 — CARTELA DE PALETAS PARA DECORAÇÃO",
    texto: "Combinações prontas de cores (outono terroso, boho neutro, candy e verde-sálvia) pra você deixar cada peça com a cara do seu quarto.",
    valor: "R$ 14,90",
  },
  {
    img: "bonus4",
    alt: "Bônus 4 — Guia de Fios, Agulhas e Estrutura",
    titulo: "🎁 BÔNUS 4 — GUIA DE FIOS, AGULHAS E ESTRUTURA",
    texto: "Qual fio, qual agulha e qual ponto usar pra peça ficar firme e não deformar com o peso do celular, além de como pendurar na parede com segurança.",
    valor: "R$ 12,90",
  },
];

const faq = [
  ["O que é a Coleção Cantinho da Noite?", "É uma coleção digital com 5 receitas de organizadores de parede em crochê. Cada um tem bolsinhos pensados pra guardar celular, óculos, fones, carregador e outros itens do dia a dia."],
  ["Preciso ter experiência em crochê?", "Não. As peças usam pontos básicos, e o Bônus 1 ensina cada um deles do zero. Se você nunca pegou numa agulha, comece pelo Cantinho Arco-Íris ou pelo Painel Varal de Bolsos."],
  ["As peças vêm prontas ou são físicas?", "Nem uma coisa nem outra. Você recebe as receitas em PDF, com gráfico e explicação escrita, pra fazer suas próprias peças em casa."],
  ["Que fio e agulha eu preciso?", "Cada receita traz a lista completa de materiais. Em geral, barbante ou fio de algodão mais grosso e agulha compatível, que você encontra em qualquer armarinho."],
  ["Quanto tempo leva pra fazer uma peça?", "Depende do modelo e do seu ritmo. Dá pra fazer os modelos mais simples em poucas noites de crochê."],
  ["Como eu recebo o material?", "Logo após a confirmação do pagamento, você recebe o acesso à área de membros no seu e-mail."],
  ["Posso vender as peças que eu fizer?", "Sim! Você pode vender as peças prontas que fizer com as suas mãos. Só não é permitido revender ou repassar os arquivos das receitas."],
  ["Por quanto tempo tenho acesso?", "O acesso é vitalício. Você pode baixar as receitas e consultar sempre que quiser."],
  ["E se eu não gostar?", "Você tem 15 dias de garantia incondicional. É só pedir o reembolso e devolvemos 100% do valor."],
];

function Botao({ href, children, className = "" }) {
  const externo = href.startsWith("http");
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-block w-full max-w-md rounded-full bg-terracota px-6 py-4 text-center text-base font-extrabold uppercase tracking-wide text-white shadow-[0_10px_25px_-8px_rgba(184,92,56,0.7)] transition hover:-translate-y-0.5 hover:bg-terracota-escuro sm:text-lg ${className}`}
    >
      {children}
    </a>
  );
}

function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-[1100px] px-5 ${className}`}>{children}</div>;
}

function Titulo({ children, className = "" }) {
  return (
    <h2 className={`text-center font-serif text-2xl font-bold uppercase leading-snug text-cacau sm:text-3xl ${className}`}>
      {children}
    </h2>
  );
}

function Check({ children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-salvia text-sm font-bold text-white">✓</span>
      <span>{children}</span>
    </li>
  );
}

// Esteira rolante para a direita; a lista é repetida para o loop não ter emenda
function Esteira({ itens, prefixo, largura, altura, classeImg, copias = 2 }) {
  return (
    <div className="esteira mt-10 overflow-hidden">
      <div className="esteira-trilho flex w-max gap-4">
        {Array.from({ length: copias }, (_, copia) =>
          itens.map((alt, i) => (
            <img
              key={`${copia}-${i}`}
              src={`/imgs/${prefixo}${i + 1}.svg`}
              alt={alt}
              aria-hidden={copia > 0 ? true : undefined}
              width={largura}
              height={altura}
              loading={copia === 0 && i < 4 ? "eager" : "lazy"}
              decoding="async"
              className={`shrink-0 rounded-2xl object-cover shadow-md ${classeImg}`}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* BARRA SUPERIOR */}
      <header className="bg-terracota px-4 py-2.5 text-center text-sm font-bold tracking-wide text-white sm:text-base">
        ⚡ OFERTA ESPECIAL DISPONÍVEL APENAS HOJE:
      </header>

      <main>
        {/* HERO */}
        <section className="bg-gradient-to-b from-areia/70 via-cru to-creme pb-16 pt-10">
          <Container className="flex flex-col items-center text-center">
            <p className="mb-4 rounded-full bg-salvia-claro px-4 py-1.5 text-xs font-extrabold tracking-[0.2em] text-salvia-escuro">
              MATERIAL EXCLUSIVO
            </p>
            <h1 className="max-w-3xl font-serif text-3xl font-bold leading-tight text-cacau sm:text-4xl md:text-5xl">
              Crie organizadores de cabeceira de crochê, mesmo sem nunca ter tocado em uma agulha
            </h1>
            <img
              src="/imgs/kit-completo.webp"
              alt="Coleção Cantinho da Noite com as 5 receitas de organizadores de parede em crochê e os quatro bônus"
              width={900}
              height={900}
              fetchPriority="high"
              className="mt-8 w-full max-w-2xl rounded-3xl shadow-[0_20px_50px_-20px_rgba(78,51,38,0.45)]"
            />
            <p className="mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl">
              Crie painéis de parede com um bolsinho pra cada coisa: celular, óculos, fones, carregador e tudo que vive espalhado pela mesinha.{" "}
              <strong className="text-terracota">Tudo isso com o passo a passo pra você decorar seu quarto ainda hoje!</strong>
            </p>
            <ul className="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
              {["🧶 Escolha o seu modelo", "🪡 Acompanhe o passo a passo", "🏡 Pendure na parede"].map((b) => (
                <li key={b} className="rounded-2xl bg-white px-4 py-4 font-semibold shadow-sm ring-1 ring-areia">
                  {b}
                </li>
              ))}
            </ul>
            <Botao href="#planos" className="mt-10">QUERO MEU CANTINHO DA NOITE</Botao>
            <p className="mt-4 text-xs font-bold tracking-wider text-salvia-escuro sm:text-sm">
              ACESSO IMEDIATO • MATERIAL DIGITAL • RECEITAS EM PDF
            </p>
          </Container>
        </section>

        {/* MODELOS */}
        <section className="py-16">
          <Container>
            <Titulo>VEJA OS MODELOS DA COLEÇÃO CANTINHO DA NOITE</Titulo>
          </Container>
          <Esteira itens={modelos} prefixo="modelo" largura={800} altura={533} classeImg="h-48 w-auto sm:h-64" />
          <Container>
            <p className="mt-10 text-center text-lg font-semibold">
              São 5 receitas completas, cada uma com uma peça inteira do primeiro ponto ao último botão.
            </p>
          </Container>
        </section>

        {/* EXPERIÊNCIA */}
        <section className="bg-salvia-claro/60 py-16">
          <Container className="flex flex-col items-center">
            <Titulo>A EXPERIÊNCIA DE QUEM JÁ FEZ</Titulo>
            <p className="mt-4 max-w-xl text-center text-lg">
              Este material pega na sua mão até você criar a sua primeira peça de loja de decoração.
            </p>
          </Container>
          <Esteira itens={pessoas} prefixo="pessoa" largura={600} altura={600} classeImg="h-48 w-48 ring-4 ring-white sm:h-64 sm:w-64" />
          <Container className="flex flex-col items-center">
            <Botao href="#planos" className="mt-12">QUERO OS MODELOS AGORA</Botao>
          </Container>
        </section>

        {/* PASSOS */}
        <section className="py-16">
          <Container>
            <Titulo>DA RECEITA À PEÇA PENDURADA EM POUCOS PASSOS</Titulo>
            <ol className="mx-auto mt-10 grid max-w-3xl gap-4">
              {passos.map(([t, d], i) => (
                <li key={t} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-areia">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-areia font-serif text-xl font-bold text-terracota">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-extrabold tracking-wide text-terracota">{t}</h3>
                    <p className="mt-1">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-center text-lg font-semibold">
              Sem precisar ser expert, sem pontos complicados, sem gastar com peça pronta de loja.
            </p>
          </Container>
        </section>

        {/* FEITO PARA QUEM */}
        <section className="bg-areia/50 py-16">
          <Container className="flex flex-col items-center">
            <Titulo>FEITO PARA QUEM...</Titulo>
            <ul className="mt-10 grid w-full max-w-4xl gap-4 sm:grid-cols-2">
              {paraQuem.map(([e, t]) => (
                <li key={t} className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="text-2xl">{e}</span>
                  <span className="pt-1">{t}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-12 max-w-2xl text-center font-serif text-xl font-bold text-terracota sm:text-2xl">
              VOCÊ NÃO PRECISA SER EXPERIENTE PARA COMEÇAR
            </h3>
            <Botao href="#planos" className="mt-8">QUERO RECEBER AS RECEITAS</Botao>
          </Container>
        </section>

        {/* OFERTA */}
        <section className="py-16">
          <Container className="flex flex-col items-center">
            <Titulo>TUDO O QUE VOCÊ VAI RECEBER</Titulo>
            <p className="mt-3 text-sm font-bold tracking-wider text-salvia-escuro">ACESSO IMEDIATO</p>
            <img
              src="/imgs/kit-completo.webp"
              alt="Coleção Cantinho da Noite completa com os quatro bônus"
              width={900}
              height={900}
              loading="lazy"
              className="mt-8 w-full max-w-xl rounded-3xl shadow-[0_20px_50px_-20px_rgba(78,51,38,0.45)]"
            />
            <ul className="mt-10 grid w-full max-w-2xl gap-4 rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-areia sm:p-8">
              {entregaveis.map((t) => (
                <Check key={t}>{t}</Check>
              ))}
            </ul>
            <p className="mt-8 text-center font-serif text-xl font-bold text-terracota">E MUITO MAIS…</p>
            <p className="mt-2 text-center text-lg">Escolha o modelo, pegue a agulha e comece hoje.</p>
          </Container>
        </section>

        {/* BÔNUS */}
        <section className="bg-cru py-16">
          <Container className="flex flex-col items-center">
            <h3 className="max-w-3xl text-center font-serif text-2xl font-bold leading-snug sm:text-3xl">
              E NÃO PARA POR AÍ…{" "}
              <strong className="text-terracota">NO KIT COMPLETO, VOCÊ TAMBÉM RECEBE 4 BÔNUS EXCLUSIVOS</strong>
            </h3>
            <p className="mt-3 text-sm font-bold tracking-wider text-salvia-escuro">BÔNUS EXCLUSIVOS INCLUÍDOS</p>
            <div className="mt-10 grid w-full gap-6 lg:grid-cols-2">
              {bonus.map((b) => (
                <article
                  key={b.img}
                  className="flex flex-col items-center gap-5 rounded-3xl bg-white p-5 shadow-md ring-1 ring-areia sm:flex-row sm:items-stretch"
                >
                  <img
                    src={`/imgs/${b.img}.svg`}
                    alt={b.alt}
                    width={600}
                    height={848}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-48 shrink-0 self-center rounded-xl shadow-[0_12px_30px_-12px_rgba(78,51,38,0.5)] sm:w-40"
                  />
                  <div className="flex flex-1 flex-col text-center sm:text-left">
                    <h4 className="font-extrabold leading-snug text-cacau">{b.titulo}</h4>
                    <p className="mt-3 flex-1">{b.texto}</p>
                    <p className="mt-5 text-sm font-bold">
                      VALOR: <span className="text-cacau/60 line-through">{b.valor}</span>{" "}
                      <span className="ml-1 rounded-full bg-salvia px-3 py-1 text-white">GRÁTIS</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* BARRA URGÊNCIA */}
        <div className="bg-cacau px-4 py-3 text-center text-sm font-extrabold tracking-wide text-white sm:text-base">
          ⏰ ÚLTIMA CHANCE: OFERTA TERMINA HOJE
        </div>

        {/* PREÇOS */}
        <section id="planos" className="scroll-mt-4 bg-gradient-to-b from-creme to-areia/50 py-16">
          <Container className="flex flex-col items-center">
            <Titulo>ESCOLHA A OPÇÃO IDEAL PARA VOCÊ</Titulo>

            {/* Ordem: no celular o Kit Completo vem primeiro; a partir de md, Kit Básico primeiro */}
            <div className="flex w-full flex-col items-center">
              {/* KIT BÁSICO */}
              <article className="order-3 mt-12 w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-md ring-1 ring-areia sm:p-8 md:order-1 md:mt-10">
                <img
                  src="/imgs/kit-basico.svg"
                  alt="Kit Básico com as 5 receitas de organizadores de parede em crochê"
                  width={640}
                  height={640}
                  loading="lazy"
                  className="w-full rounded-2xl"
                />
                <ul className="mt-6 grid gap-3 text-left">
                  <Check>5 receitas de organizadores em crochê</Check>
                  <Check>Gráficos + explicação escrita</Check>
                  <Check>Material organizado + Acesso imediato</Check>
                  <li className="flex items-start gap-3 text-cacau/60">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-areia text-sm font-bold text-terracota">✕</span>
                    <span>Sem os 4 bônus</span>
                  </li>
                </ul>
                <p className="mt-6 text-sm font-bold text-cacau/60">
                  VALOR: <span className="line-through">R$ 39,90</span>
                </p>
                <p className="mt-1 text-sm font-semibold">Hoje Pagamento Único</p>
                <p className="font-serif text-5xl font-bold text-terracota">R$ 17,90</p>
                <p className="mt-1 text-sm">Ou 2x de R$ 10,23 no cartão</p>
                <Botao href={CHECKOUT_BASICO} className="mt-6 !bg-salvia hover:!bg-salvia-escuro">QUERO O KIT BÁSICO</Botao>
              </article>

              <p className="order-1 mt-10 text-center font-extrabold tracking-wide text-terracota md:order-2 md:mt-12">
                92% DAS PESSOAS APROVEITAM A OFERTA COMPLETA:
              </p>

              {/* KIT COMPLETO */}
              <article className="relative order-2 mt-8 w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-[0_25px_60px_-20px_rgba(184,92,56,0.55)] ring-4 ring-terracota sm:p-8 md:order-3">
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-terracota px-5 py-1.5 text-sm font-extrabold text-white shadow">
                  ⚡ MAIS VENDIDO
                </span>
                <img
                  src="/imgs/kit-completo.webp"
                  alt="Kit Completo da coleção Cantinho da Noite com os quatro bônus"
                  width={900}
                  height={900}
                  loading="lazy"
                  className="mt-2 w-full rounded-2xl"
                />
                <p className="mt-6 rounded-xl bg-areia/70 px-3 py-2 font-bold">⚡ 5 receitas + cartela de paletas + 4 bônus</p>
                <ul className="mt-6 grid gap-3 text-left">
                  <Check>Todos os modelos da coleção</Check>
                  <Check>Material organizado + Acesso imediato</Check>
                  <Check>Atualizações incluídas</Check>
                  <Check>🎁 Bônus 1: Guia de Crochê para Iniciantes</Check>
                  <Check>🎁 Bônus 2: Costura e Acabamento Sem Erro</Check>
                  <Check>🎁 Bônus 3: Cartela de Paletas para Decoração</Check>
                  <Check>🎁 Bônus 4: Guia de Fios, Agulhas e Estrutura</Check>
                </ul>
                <p className="mt-6 text-sm font-bold text-cacau/60">
                  VALOR TOTAL: <span className="line-through">R$ 87,00</span>
                </p>
                <p className="mt-1 text-sm font-semibold">Hoje Pagamento Único</p>
                <p className="font-serif text-5xl font-bold text-terracota">R$ 27,90</p>
                <p className="mt-1 text-sm">Ou 3x de R$ 10,54 no cartão</p>
                <Botao href={CHECKOUT_COMPLETO} className="mt-6">QUERO O KIT COMPLETO</Botao>
              </article>
            </div>

            <p className="mt-10 max-w-xl text-center text-sm">
              Último dia com desconto no Material Completo. A partir de , o preço será ajustado.
            </p>
          </Container>
        </section>

        {/* GARANTIA */}
        <section className="py-16">
          <Container>
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 rounded-3xl bg-salvia-claro/70 p-8 text-center sm:flex-row sm:text-left">
              <img
                src="/imgs/garantia-15-dias.svg"
                alt="Selo de garantia incondicional de 15 dias"
                width={400}
                height={400}
                loading="lazy"
                className="w-40 shrink-0 drop-shadow-[0_10px_18px_rgba(78,51,38,0.3)] sm:w-48"
              />
              <div>
                <h2 className="font-serif text-2xl font-bold sm:text-3xl">Garantia Incondicional de 15 Dias</h2>
                <p className="mt-4">
                  <strong>Confiamos tanto no nosso material</strong> que você tem 15 dias completos pra testar tudo sem nenhum risco.
                </p>
                <p className="mt-3">
                  Se por qualquer motivo você não ficar satisfeita, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia, sem enrolação.
                </p>
                <p className="mt-3 font-bold text-terracota">O risco é todo nosso!</p>
              </div>
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section className="bg-cru py-16">
          <Container>
            <Titulo>PERGUNTAS FREQUENTES</Titulo>
            <div className="mx-auto mt-10 grid max-w-3xl gap-3">
              {faq.map(([q, a], i) => (
                <details key={q} className="group rounded-2xl bg-white shadow-sm ring-1 ring-areia">
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 font-bold">
                    <span>
                      {i + 1}. {q}
                    </span>
                    <span className="faq-icon shrink-0 text-2xl leading-none text-terracota transition-transform">+</span>
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA FINAL */}
        <section className="py-16">
          <Container className="flex flex-col items-center text-center">
            <Botao href="#planos">QUERO COMEÇAR AGORA</Botao>
            <p className="mt-4 text-xs font-bold tracking-wider text-salvia-escuro sm:text-sm">ACESSO IMEDIATO • GARANTIA DE 15 DIAS</p>
          </Container>
        </section>
      </main>

      <footer className="bg-cacau py-10 text-center text-sm text-white/80">
        <Container>
          <p className="font-semibold text-white">© — Todos os direitos reservados.</p>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed">
            Este produto é um material digital com receitas de crochê. As peças são feitas pela própria pessoa, e o resultado depende da dedicação e do capricho de cada uma. Não é permitida a revenda ou redistribuição dos arquivos digitais.
          </p>
        </Container>
      </footer>
    </>
  );
}
