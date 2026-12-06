import { createFileRoute, Link } from "@tanstack/react-router";

  

export const Route = createFileRoute("/terms")({

  component: TermsPage,

});

  

const COMPANY = {

  name: "Sua Empresa",

  email: "contato@suaempresa.com",

  whatsapp: "(00) 00000-0000",

  lastUpdate: "05 de dezembro de 2026",

};

  

function TermsPage() {

  return (

    <div className="min-h-screen bg-zinc-950 text-zinc-100">

      <div className="mx-auto flex w-full max-w-4xl flex-col px-6 py-10 sm:px-8 lg:px-10">

        <Link

          to="/"

          className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition hover:border-orange-500 hover:text-orange-400"

        >

          ← Voltar para o início

        </Link>

  

        <header className="mt-8">

          <p className="text-sm uppercase tracking-[0.3em] text-orange-400">

            Documentos legais

          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">

            Termos de Uso

          </h1>

          <p className="mt-3 text-sm text-zinc-400">

            Última atualização: {COMPANY.lastUpdate}

          </p>

        </header>

  

        <main className="mt-10 space-y-8 text-base leading-8 text-zinc-300">

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">

              1. Aceitação dos Termos

            </h2>

            <p className="mt-3">

              Ao acessar este cardápio digital, o usuário declara que leu,

              entendeu e concorda com estes Termos de Uso. Caso não concorde,

              recomenda-se não utilizar o site.

            </p>

          </section>

  

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">

              2. Finalidade do Cardápio

            </h2>

            <p className="mt-3">

              Este site tem como finalidade apresentar produtos, preços,

              descrições, imagens e demais informações relacionadas ao menu da

              empresa. O conteúdo pode ser usado apenas para consulta e

              realização de pedidos conforme os canais disponibilizados pela

              empresa.

            </p>

          </section>

  

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">

              3. Pedidos e Confirmação

            </h2>

            <p className="mt-3">

              O envio de um pedido por este site ou por aplicativos de

              mensagens não garante sua confirmação automática. A aceitação do

              pedido dependerá da disponibilidade dos itens, do horário de

              funcionamento e da confirmação da empresa responsável.

            </p>

          </section>

  

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">

              4. Preços e Disponibilidade

            </h2>

            <p className="mt-3">

              Os preços exibidos podem ser alterados a qualquer momento, sem

              aviso prévio. A disponibilidade de produtos também pode variar

              conforme estoque, produção ou operação da empresa.

            </p>

          </section>

  

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">

              5. Uso Permitido

            </h2>

            <p className="mt-3">

              O usuário concorda em utilizar este site de forma adequada, sem

              tentar copiar, modificar, danificar, explorar ou prejudicar o

              funcionamento da página, de seus conteúdos ou de seus sistemas.

            </p>

          </section>

  

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">

              6. Propriedade Intelectual

            </h2>

            <p className="mt-3">

              Todo o conteúdo do site, incluindo textos, identidade visual,

              imagens, logotipos, ilustrações e demais elementos, pertence à

              empresa ou a seus respectivos titulares, não podendo ser

              reproduzido sem autorização.

            </p>

          </section>

  

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">

              7. Limitação de Responsabilidade

            </h2>

            <p className="mt-3">

              A empresa não se responsabiliza por instabilidades de conexão,

              falhas temporárias do serviço, indisponibilidade de plataforma de

              terceiros ou quaisquer outros problemas externos que impeçam o

              acesso ao site em determinado momento.

            </p>

          </section>

  

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">

              8. Alterações destes Termos

            </h2>

            <p className="mt-3">

              Estes Termos de Uso podem ser alterados ou atualizados a qualquer

              momento, sem aviso prévio, para refletir mudanças no site, nos

              serviços ou nas práticas da empresa.

            </p>

          </section>

  

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">

            <h2 className="text-xl font-semibold text-white">9. Contato</h2>

            <p className="mt-3">

              Em caso de dúvidas, entre em contato com a empresa pelo e-mail{" "}

              <span className="font-semibold text-white">{COMPANY.email}</span>{" "}

              ou pelo WhatsApp{" "}

              <span className="font-semibold text-white">

                {COMPANY.whatsapp}

              </span>

              .

            </p>

          </section>

        </main>

  

        <footer className="mt-12 border-t border-zinc-800 pt-6 text-sm text-zinc-500">

          <p>© {new Date().getFullYear()} {COMPANY.name}</p>

        </footer>

      </div>

    </div>

  );

}

