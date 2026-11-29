import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Política de Privacidade | Plataforma de Monitoramento',
  description:
    'Política de Privacidade da Plataforma de Monitoramento: papéis de controlador e operador, dados tratados, finalidades, bases legais, compartilhamento, retenção, segurança e direitos do titular (LGPD).',
};

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-8 first:border-t-0 first:pt-0">
      <h2 className="font-display text-xl font-semibold text-fg">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-fg-muted">{children}</div>
    </section>
  );
}

export default function PrivacidadePage() {
  const atualizadoEm = '29 de novembro de 2026';

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-8">
        <a href="/" aria-label="Plataforma de Monitoramento — página inicial" className="inline-flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="font-display text-lg font-bold tracking-tight text-fg">Plataforma de Monitoramento</span>
        </a>
      </header>
      <p className="text-sm font-medium uppercase tracking-wider text-brand">Plataforma de Monitoramento</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        Política de Privacidade
      </h1>
      <p className="mt-3 text-sm text-fg-muted">Última atualização: {atualizadoEm}</p>

      <p className="mt-6 text-sm leading-relaxed text-fg-muted">
        Esta política explica, em linguagem direta, quais dados a Plataforma de Monitoramento trata
        através deste aplicativo, por quê, por quanto tempo, com quem compartilha e quais direitos
        você tem sobre eles — em conformidade com a Lei Geral de Proteção de Dados Pessoais
        (LGPD — Lei nº 13.709/2018).
      </p>

      <nav className="mt-8 rounded-lg border border-border bg-surface/70 p-5 text-sm">
        <p className="font-semibold text-fg">Nesta página</p>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {[
            ['quem-somos', 'Quem trata seus dados'],
            ['dados-coletados', 'Quais dados tratamos'],
            ['finalidade', 'Por que tratamos'],
            ['base-legal', 'Base legal'],
            ['compartilhamento', 'Com quem compartilhamos'],
            ['retencao', 'Por quanto tempo guardamos'],
            ['seguranca', 'Como protegemos'],
            ['cookies', 'Cookies'],
            ['direitos', 'Seus direitos'],
            ['criancas', 'Dados de crianças'],
            ['alteracoes', 'Alterações nesta política'],
            ['contato', 'Contato'],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={`#${href}`} className="text-brand hover:underline">{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-4">
        <Section id="quem-somos" title="1. Quem trata os seus dados">
          <p>
            A Plataforma de Monitoramento é um SaaS de monitoramento de segurança eletrônica com
            inteligência artificial sobre câmeras IP já instaladas. Ela é utilizada por empresas de
            segurança, integradores, condomínios e demais organizações (&quot;Cliente&quot;), que
            cadastram seus clientes, sites, câmeras e contratos.
          </p>
          <p>
            Em relação aos <strong>dados das imagens e das pessoas captadas</strong> pelas câmeras
            monitoradas, o <strong>Cliente é o controlador</strong> — é ele quem decide as
            finalidades e os elementos essenciais do tratamento. Nesse contexto, a
            <strong> Plataforma atua como operadora</strong>, tratando esses dados apenas conforme
            as instruções do Cliente.
          </p>
          <p>
            Em relação aos <strong>dados de conta e de cobrança dos usuários</strong> da
            Plataforma, a <strong>Plataforma atua como controladora</strong>, decidindo o que é
            coletado e para quê.
          </p>
        </Section>

        <Section id="dados-coletados" title="2. Quais dados tratamos">
          <p>Tratamos apenas os dados necessários para operar o serviço:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong>Dados de conta:</strong> nome, e-mail e perfil de acesso do usuário.</li>
            <li><strong>Dados de operação:</strong> imagens e eventos gerados pelas câmeras monitoradas, registros de incidentes e a trilha de auditoria das ações realizadas na Plataforma (autor, horário e IP).</li>
            <li><strong>Dados técnicos:</strong> endereço IP, logs de acesso e cookies essenciais ao funcionamento do aplicativo.</li>
            <li><strong>Dados de cobrança:</strong> informações necessárias à gestão da assinatura, processadas por meio do Stripe. A Plataforma <strong>não armazena dados de cartão</strong>.</li>
          </ul>
        </Section>

        <Section id="finalidade" title="3. Por que tratamos">
          <p>Tratamos dados pessoais para as seguintes finalidades:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Fornecer, operar e manter a Plataforma de monitoramento de segurança eletrônica;</li>
            <li>Autenticar usuários e controlar o acesso por perfil;</li>
            <li>Registrar eventos, incidentes e a trilha de auditoria das ações;</li>
            <li>Enviar alertas push relacionados à operação;</li>
            <li>Gerenciar a assinatura e o processamento de pagamentos;</li>
            <li>Cumprir obrigações legais e regulatórias;</li>
            <li>Garantir a segurança da Plataforma e prevenir fraudes e usos indevidos.</li>
          </ul>
        </Section>

        <Section id="base-legal" title="4. Base legal">
          <p>Cada tratamento é realizado com fundamento em uma base legal prevista na LGPD, entre elas:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong>Execução de contrato</strong> ou de procedimentos preliminares, para a prestação do serviço contratado e a gestão da conta e da assinatura;</li>
            <li><strong>Legítimo interesse</strong> do Cliente ou da Plataforma, para finalidades de segurança, prevenção a fraudes e melhoria do serviço, sempre observados os direitos e as liberdades do titular;</li>
            <li><strong>Cumprimento de obrigação legal ou regulatória</strong>, quando o tratamento for exigido por lei ou por autoridade competente.</li>
          </ul>
          <p>
            Quando o tratamento depender de consentimento, este será solicitado de forma livre,
            informada e inequívoca, podendo ser revogado a qualquer momento.
          </p>
        </Section>

        <Section id="compartilhamento" title="5. Com quem compartilhamos">
          <p>Os dados podem ser compartilhados apenas quando necessário, com:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong>Provedores de infraestrutura e hospedagem</strong>, que mantêm a Plataforma em funcionamento;</li>
            <li><strong>Stripe</strong>, para o processamento de pagamentos da assinatura;</li>
            <li><strong>Autoridades públicas</strong>, quando houver obrigação legal ou ordem judicial.</li>
          </ul>
          <p>
            Os prestadores atuam conforme as instruções recebidas e estão sujeitos a obrigações de
            confidencialidade e segurança. Não comercializamos dados pessoais.
          </p>
        </Section>

        <Section id="retencao" title="6. Por quanto tempo guardamos">
          <p>
            As <strong>imagens e eventos</strong> das câmeras são retidos pelo prazo definido pelo
            Cliente controlador, conforme a política de retenção por ele estabelecida.
          </p>
          <p>
            Os <strong>registros de auditoria</strong> são mantidos pelo período necessário ao
            cumprimento de obrigações legais e regulatórias e ao exercício regular de direitos.
          </p>
          <p>
            Os <strong>dados de conta e de cobrança</strong> são mantidos enquanto a conta estiver
            ativa e, após o encerramento, pelo prazo necessário ao cumprimento de obrigações legais.
          </p>
        </Section>

        <Section id="seguranca" title="7. Como protegemos">
          <p>Adotamos medidas técnicas e administrativas para proteger os dados pessoais, incluindo:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Controle de acesso por perfil (administrador, operador e demais perfis);</li>
            <li>Isolamento de dados por cliente;</li>
            <li>Trilha de auditoria das ações realizadas na Plataforma (autor, horário e IP);</li>
            <li>Conexão cifrada entre o navegador e a Plataforma.</li>
          </ul>
          <p>
            Apesar dos esforços, nenhum sistema é totalmente imune a incidentes. Caso ocorra
            incidente de segurança relevante, adotaremos as providências cabíveis e as comunicações
            previstas na LGPD.
          </p>
        </Section>

        <Section id="cookies" title="8. Cookies">
          <p>
            Utilizamos apenas <strong>cookies essenciais</strong>, necessários ao funcionamento do
            aplicativo, como os que mantêm a sessão do usuário autenticado. Esses cookies não são
            utilizados para publicidade ou rastreamento comportamental.
          </p>
          <p>
            Você pode gerenciar cookies nas configurações do seu navegador, mas a desativação dos
            cookies essenciais pode impedir o uso adequado da Plataforma.
          </p>
        </Section>

        <Section id="direitos" title="9. Seus direitos">
          <p>
            Nos termos do art. 18 da LGPD, o titular pode exercer, entre outros, os direitos de
            confirmação da existência de tratamento, acesso, correção, anonimização, bloqueio ou
            eliminação de dados desnecessários, portabilidade, informação sobre compartilhamentos,
            revogação do consentimento e oposição a tratamentos realizados com fundamento em
            legítimo interesse.
          </p>
          <p>
            Quanto aos <strong>dados das imagens e das pessoas captadas</strong>, os pedidos devem
            ser dirigidos ao <strong>Cliente controlador</strong>, responsável por atender o
            titular. A Plataforma apoiará o Cliente no que for necessário para o atendimento.
          </p>
          <p>
            Quanto aos <strong>dados de conta e de cobrança dos usuários</strong>, os pedidos podem
            ser feitos à Plataforma pelo canal de atendimento do próprio aplicativo.
          </p>
        </Section>

        <Section id="criancas" title="10. Dados de crianças">
          <p>
            A Plataforma é destinada ao uso profissional por organizações e não se dirige a
            crianças. Eventuais imagens de crianças captadas pelas câmeras monitoradas estão sob
            responsabilidade do Cliente controlador, que deve observar o melhor interesse da
            criança e as regras específicas previstas na LGPD.
          </p>
        </Section>

        <Section id="alteracoes" title="11. Alterações nesta política">
          <p>
            Esta política pode ser atualizada para refletir mudanças legais, técnicas ou de
            negócio. A versão vigente estará sempre disponível nesta página, com a data de última
            atualização.
          </p>
          <p>
            Alterações relevantes serão comunicadas pelos canais disponíveis no aplicativo.
          </p>
        </Section>

        <Section id="contato" title="12. Contato">
          <p>
            Para exercer seus direitos ou esclarecer dúvidas sobre esta política, utilize o canal
            de atendimento do próprio aplicativo. Pedidos relativos a dados de imagens e pessoas
            captadas devem ser dirigidos ao Cliente controlador responsável pelo monitoramento.
          </p>
        </Section>
      </div>
    </main>
  );
}
