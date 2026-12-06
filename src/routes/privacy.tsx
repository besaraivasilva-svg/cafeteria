import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

const COMPANY = {
  name: "Sua Empresa",
  email: "contato@suaempresa.com",
  whatsapp: "(00) 00000-0000",
  lastUpdate: "05 de dezembro de 2026",
};

function PrivacyPage() {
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
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-zinc-400">
            Última atualização: {COMPANY.lastUpdate}
          </p>
        </header>

        <main className="mt-10 space-y-8 text-base leading-8 text-zinc-300">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              1. Informações Coletadas
            </h2>
            <p className="mt-3">
              Este site pode coletar informações fornecidas diretamente pelo
              usuário, como nome, telefone, mensagem de contato e dados
              enviados para realização de pedidos ou atendimento.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              2. Uso das Informações
            </h2>
            <p className="mt-3">
              As informações coletadas são utilizadas para responder contatos,
              processar pedidos, melhorar o atendimento, manter a comunicação
              com o usuário e cumprir obrigações operacionais da empresa.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              3. Compartilhamento de Dados
            </h2>
            <p className="mt-3">
              A empresa não vende dados pessoais. Informações poderão ser
              compartilhadas apenas quando necessário para a prestação do
              serviço, cumprimento de obrigação legal ou uso de ferramentas
              essenciais ao funcionamento do site.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              4. Cookies e Tecnologias Semelhantes
            </h2>
            <p className="mt-3">
              O site pode utilizar cookies ou tecnologias semelhantes para
              melhorar a navegação, lembrar preferências e analisar o uso da
              página. O usuário pode ajustar as configurações do navegador para
              limitar esse uso, se desejar.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              5. Armazenamento e Segurança
            </h2>
            <p className="mt-3">
              A empresa adota medidas razoáveis de segurança para proteger as
              informações coletadas. No entanto, nenhum sistema é totalmente
              livre de riscos, e não é possível garantir segurança absoluta em
              ambientes digitais.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              6. Direitos do Usuário
            </h2>
            <p className="mt-3">
              O usuário pode solicitar acesso, correção, atualização ou
              exclusão de seus dados pessoais, conforme aplicável e de acordo
              com os canais de contato informados pela empresa.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              7. Links para Terceiros
            </h2>
            <p className="mt-3">
              O site pode conter links para serviços de terceiros, como
              aplicativos de mensagem, mapas ou plataformas externas. A empresa
              não se responsabiliza pelas práticas de privacidade desses
              terceiros.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              8. Alterações desta Política
            </h2>
            <p className="mt-3">
              Esta Política de Privacidade pode ser atualizada a qualquer
              momento para refletir mudanças no site, nos serviços ou nas
              práticas da empresa. Recomendamos que o usuário consulte esta
              página periodicamente.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">9. Contato</h2>
            <p className="mt-3">
              Em caso de dúvidas sobre esta Política de Privacidade, entre em
              contato com a empresa pelo e-mail{" "}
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
          <p>
            © {new Date().getFullYear()} {COMPANY.name}
          </p>
        </footer>
      </div>
    </div>
  );
}


