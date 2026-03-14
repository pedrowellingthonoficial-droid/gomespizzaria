export default function CardapioOnlineGomes() {
  const categorias = [
    {
      titulo: 'Pizzas Tradicionais',
      itens: [
        { nome: 'Calabresa', desc: 'Molho, mussarela, calabresa e cebola', precoM: 'R$ 35', precoG: 'R$ 45' },
        { nome: 'Mussarela', desc: 'Molho, mussarela e orégano', precoM: 'R$ 35', precoG: 'R$ 45' },
        { nome: 'Portuguesa', desc: 'Presunto, ovos, cebola, ervilha e mussarela', precoM: 'R$ 35', precoG: 'R$ 45' },
        { nome: 'Frango com Catupiry', desc: 'Frango desfiado com catupiry', precoM: 'R$ 35', precoG: 'R$ 45' },
      ],
    },
    {
      titulo: 'Pizzas Especiais',
      itens: [
        { nome: '4 Queijos', desc: 'Mussarela, provolone, catupiry e parmesão', precoM: 'R$ 40', precoG: 'R$ 50' },
        { nome: 'Carne Seca', desc: 'Carne seca desfiada, mussarela e cebola', precoM: 'R$ 40', precoG: 'R$ 50' },
        { nome: 'Bacon com Cheddar', desc: 'Bacon, cheddar e mussarela', precoM: 'R$ 40', precoG: 'R$ 50' },
        { nome: 'Gomes Especial', desc: 'Calabresa, bacon, catupiry, cebola e orégano', precoM: 'R$ 50', precoG: '—' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-red-50 text-zinc-900">
      <header className="relative overflow-hidden border-b border-orange-200 bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.18),_transparent_55%)]">
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
          <div className="grid items-center gap-8 md:grid-cols-2 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center rounded-full border border-red-200 bg-white/80 px-4 py-1 text-sm font-medium text-red-700 shadow-sm backdrop-blur">
                Cardápio Online
              </div>
              <div className="mb-4">
                <img src="/logo-gomes.png" alt="Logo Gomes Pizzaria e Lanchonete" className="h-24 w-auto mx-auto md:mx-0 md:h-28" />
              </div>
              <h1 className="text-4xl font-black tracking-tight text-red-700 md:text-6xl">
                Gomes Pizzaria e Lanchonete
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-zinc-700 md:text-lg">
                Escolha sua pizza favorita e faça seu pedido de forma rápida e prática.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/5582982316148?text=Ol%C3%A1%2C%20quero%20fazer%20um%20pedido%20na%20Gomes%20Pizzaria"
                  className="rounded-2xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:scale-[1.02] hover:bg-red-700"
                >
                  Pedir no WhatsApp
                </a>
                <button className="rounded-2xl border border-orange-300 bg-white px-6 py-3 text-sm font-bold text-orange-700 shadow-sm transition hover:bg-orange-50">
                  Ver cardápio
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 shadow-xl shadow-orange-100 ring-1 ring-orange-100">
                <div className="mb-2 text-sm font-semibold text-red-600">Entrega rápida</div>
                <div className="text-2xl font-black">Pizzas quentinhas</div>
                <p className="mt-2 text-sm text-zinc-600">Visual simples, bonito e ideal para receber pedidos online.</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-xl shadow-orange-100 ring-1 ring-orange-100">
                <div className="mb-2 text-sm font-semibold text-red-600">Pedido fácil</div>
                <div className="text-2xl font-black">Sem complicação</div>
                <p className="mt-2 text-sm text-zinc-600">O cliente escolhe, vê o preço e chama direto no WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:px-10 md:py-14">
        <section className="mb-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-lg shadow-orange-100 ring-1 ring-orange-100">
            <div className="text-sm font-semibold text-zinc-500">Funcionamento</div>
            <div className="mt-1 text-2xl font-black text-red-700">Aberto hoje</div>
            <p className="mt-2 text-sm text-zinc-600">Atualize com seu horário de atendimento.</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-lg shadow-orange-100 ring-1 ring-orange-100">
            <div className="text-sm font-semibold text-zinc-500">Pagamento</div>
            <div className="mt-1 text-2xl font-black text-red-700">Pix, dinheiro e cartão</div>
            <p className="mt-2 text-sm text-zinc-600">Edite conforme as formas aceitas no seu restaurante.</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-lg shadow-orange-100 ring-1 ring-orange-100">
            <div className="text-sm font-semibold text-zinc-500">Contato</div>
            <div className="mt-1 text-2xl font-black text-red-700">WhatsApp</div>
            <p className="mt-2 text-sm text-zinc-600">WhatsApp configurado com seu número real.</p>
          </div>
        </section>

        <section className="space-y-8">
          {categorias.map((categoria) => (
            <div key={categoria.titulo} className="rounded-[28px] bg-white p-6 shadow-xl shadow-orange-100 ring-1 ring-orange-100 md:p-8">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-orange-100 pb-4">
                <h2 className="text-2xl font-black text-red-700 md:text-3xl">{categoria.titulo}</h2>
                <div className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
                  Logo selecionada
                </div>
              </div>

              <div className="grid gap-4">
                {categoria.itens.map((item) => (
                  <div key={item.nome} className="grid gap-4 rounded-3xl border border-orange-100 bg-orange-50/50 p-5 md:grid-cols-[1fr_auto] md:items-center">
                    <div>
                      <h3 className="text-xl font-black text-zinc-900">{item.nome}</h3>
                      <p className="mt-1 text-sm text-zinc-600">{item.desc}</p>
                    </div>

                    <div className="flex flex-col items-start gap-2 md:items-end">
                      <div className="text-sm font-semibold text-zinc-500">Média: <span className="text-red-700">{item.precoM}</span></div>
                      <div className="text-sm font-semibold text-zinc-500">Grande: <span className="text-red-700">{item.precoG}</span></div>
                      <a
                        href={`https://wa.me/5582982316148?text=${encodeURIComponent(`Olá, quero pedir a pizza ${item.nome} da Gomes Pizzaria`)}`}
                        className="mt-1 rounded-2xl bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700"
                      >
                        Pedir agora
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-orange-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center md:px-10">
          <p className="text-lg font-black text-red-700">Gomes Pizzaria e Lanchonete</p>
          <p className="mt-2 text-sm text-zinc-600">Cardápio online pronto para receber pedidos.</p>
        </div>
      </footer>
    </div>
  );
}
