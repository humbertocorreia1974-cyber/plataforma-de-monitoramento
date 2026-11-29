import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Termos de Uso | Plataforma de Monitoramento',
  description:
    'Termos de Uso da Plataforma de Monitoramento: objeto, cadastro, uso permitido e proibido, responsabilidades do cliente, planos, pagamento e limitações do serviço.',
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

export default function TermosPage() {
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
        Termos de Uso
      </h1>
      <p className="mt-3 text-sm text-fg-muted">Última atualização: {atualizadoEm}</p>

      <p className="mt-6 text-sm leading-relaxed text-fg-muted">
        Estes Termos de Uso regulam o acesso e a utilização da Plataforma de Monitoramento
        (&quot;Plataforma&quot;), um serviço de software como serviço (SaaS) de monitoramento de
        segurança eletrônica com inteligência artificial sobre câmeras IP já instaladas. Ao criar
        uma conta ou utilizar a Plataforma, você concorda integralmente com estes Termos. Se não
        concordar, não utilize o serviço.
      </p>

      <nav className="mt-8 rounded-lg border border-border bg-surface/70 p-5 text-sm">
        <p className="font-semibold text-fg">Nesta página</p>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {[
            ['objeto', 'Objeto do serviço'],
            ['cadastro', 'Cadastro e conta'],
            ['uso-permitido', 'Uso permitido e proibido'],
            ['responsabilidades', 'Responsabilidades do cliente'],
            ['limitacoes', 'Limitações do serviço'],
            ['disponibilidade', 'Disponibilidade'],
            ['planos', 'Planos e pagamento'],
            ['propriedade', 'Propriedade intelectual'],
            ['suspensao', 'Suspensão e encerramento'],
            ['responsabilidade', 'Limitação de responsabilidade'],
            ['alteracoes', 'Alterações destes Termos'],
            ['lei', 'Lei aplicável e foro'],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={`#${href}`} className="text-brand hover:underline">{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-4">
        <Section id="objeto" title="1. Objeto do serviço">
          <p>
            A Plataforma permite que empresas de segurança, integradores, condomínios e demais
            organizações (&quot;Cliente&quot;) cadastrem seus clientes, sites, câmeras e contratos,
            e operem o monitoramento de segurança eletrônica com apoio de inteligência artificial.
          </p>
          <p>
            Um conector instalado na rede do Cliente filtra movimento e envia à Plataforma apenas
            imagens e eventos relevantes. A inteligência artificial classifica pessoas e veículos,
            e operadores classificam, descartam ou escalam eventos para incidentes. Cada ação é
            registrada em uma trilha de auditoria com autor, horário e IP, e o acesso é controlado
            por perfil (administrador, operador e demais perfis), com isolamento de dados por
            cliente.
          </p>
          <p>
            A Plataforma também oferece alertas push, controle de estoque de equipamentos,
            assinatura paga processada por meio do Stripe e autenticação por e-mail e senha.
          </p>
        </Section>

        <Section id="cadastro" title="2. Cadastro e conta">
          <p>
            Para utilizar a Plataforma é necessário criar uma conta com informações verdadeiras,
            completas e atualizadas. O Cliente é responsável pela exatidão dos dados informados.
          </p>
          <p>
            As credenciais de acesso (e-mail e senha) são pessoais e intransferíveis. O Cliente e
            cada usuário são integralmente responsáveis pela guarda e pelo uso de suas credenciais,
            bem como por todas as atividades realizadas em sua conta. Em caso de suspeita de uso
            não autorizado, o Cliente deve comunicar imediatamente a Plataforma pelo canal de
            atendimento do próprio aplicativo.
          </p>
          <p>
            O Cliente é responsável por gerenciar os perfis de acesso dos seus usuários e por
            garantir que cada um utilize a conta apenas dentro das atribuições do perfil concedido.
          </p>
        </Section>

        <Section id="uso-permitido" title="3. Uso permitido e proibido">
          <p>
            A Plataforma deve ser utilizada exclusivamente para finalidades lícitas de segurança
            eletrônica e monitoramento, observada a legislação aplicável, em especial a Lei Geral
            de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018).
          </p>
          <p>É expressamente proibido ao Cliente e aos seus usuários:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Monitorar pessoas ou áreas sem base legal adequada ou sem o conhecimento dos titulares quando exigido pela lei;</li>
            <li>Instalar câmeras ou direcionar o monitoramento a áreas onde há expectativa de privacidade, como banheiros, vestiários e locais equivalentes;</li>
            <li>Utilizar a Plataforma para praticar discriminação, constrangimento, assédio ou qualquer forma de violação de direitos;</li>
            <li>Utilizar a Plataforma para fins ilícitos, para vigília indevida de pessoas ou para qualquer finalidade diversa da segurança eletrônica;</li>
            <li>Tentar acessar dados de outros clientes, burlar o isolamento de dados, comprometer a segurança ou a integridade da Plataforma;</li>
            <li>Realizar engenharia reversa, copiar, revender ou sublicenciar a Plataforma sem autorização expressa.</li>
          </ul>
        </Section>

        <Section id="responsabilidades" title="4. Responsabilidades do cliente">
          <p>O Cliente é o único responsável por:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Garantir que possui base legal para o monitoramento realizado por meio da Plataforma;</li>
            <li>Sinalizar, de forma clara e visível, as áreas monitoradas, conforme exigido pela legislação aplicável;</li>
            <li>Informar os titulares de dados sobre o monitoramento e sobre o tratamento de seus dados pessoais;</li>
            <li>Definir os prazos de retenção das imagens, eventos e registros gerados na operação;</li>
            <li>Manter a infraestrutura de rede, as câmeras IP e o conector em condições adequadas de funcionamento;</li>
            <li>Utilizar a Plataforma em conformidade com estes Termos e com a legislação vigente.</li>
          </ul>
        </Section>

        <Section id="limitacoes" title="5. Limitações do serviço">
          <p>
            A classificação realizada pela inteligência artificial é um apoio à operação e
            <strong> pode conter erros</strong>, incluindo falsos positivos e falsos negativos.
            Ela <strong>não substitui a avaliação humana</strong> dos operadores, que são
            responsáveis pela classificação, descarte ou escalonamento dos eventos para incidentes.
          </p>
          <p>
            A Plataforma <strong>não garante a detecção</strong> de todos os eventos, pessoas,
            veículos ou situações de risco, nem se responsabiliza por falhas decorrentes de
            qualidade de imagem, posicionamento de câmeras, indisponibilidade de rede ou de
            energia, ou de fatores fora do seu controle.
          </p>
        </Section>

        <Section id="disponibilidade" title="6. Disponibilidade">
          <p>
            A Plataforma envidará esforços comercialmente razoáveis para manter o serviço
            disponível e operacional. Contudo, o serviço pode ficar temporariamente indisponível
            em razão de manutenções programadas, atualizações, falhas de terceiros (como provedores
            de infraestrutura ou de rede) ou eventos de força maior.
          </p>
          <p>
            A disponibilidade não é garantida de forma ininterrupta ou livre de erros, salvo se
            houver compromisso específico de nível de serviço (SLA) acordado por escrito entre as
            partes.
          </p>
        </Section>

        <Section id="planos" title="7. Planos e pagamento">
          <p>
            O acesso à Plataforma é oferecido mediante assinatura paga, com planos e condições
            apresentados no momento da contratação. O processamento dos pagamentos é realizado por
            meio do Stripe, provedor de pagamentos terceirizado.
          </p>
          <p>
            A assinatura é renovada conforme a periodicidade contratada, salvo cancelamento. O
            cancelamento pode ser solicitado pelo canal de atendimento do próprio aplicativo e
            passa a valer a partir do ciclo seguinte, permanecendo o acesso até o fim do período
            já pago, salvo disposição em contrário.
          </p>
          <p>
            Eventuais tributos incidentes são de responsabilidade do Cliente, na forma da
            legislação aplicável.
          </p>
        </Section>

        <Section id="propriedade" title="8. Propriedade intelectual">
          <p>
            A Plataforma, incluindo seu software, código, layout, marca, textos, funcionalidades e
            demais elementos, é protegida por direitos de propriedade intelectual e permanece de
            titularidade da Plataforma ou de seus licenciantes.
          </p>
          <p>
            Estes Termos não transferem ao Cliente qualquer direito de propriedade sobre a
            Plataforma, concedendo apenas uma licença de uso limitada, não exclusiva e
            intransferível, restrita à finalidade do serviço contratado.
          </p>
          <p>
            Os dados inseridos pelo Cliente na Plataforma permanecem de titularidade do Cliente,
            que é o controlador desses dados nos termos da LGPD.
          </p>
        </Section>

        <Section id="suspensao" title="9. Suspensão e encerramento">
          <p>
            A Plataforma poderá suspender ou encerrar o acesso do Cliente, a qualquer tempo, em
            caso de violação destes Termos, de uso ilícito, de inadimplemento ou de risco à
            segurança e à integridade da Plataforma ou de terceiros, sem prejuízo de outras
            medidas cabíveis.
          </p>
          <p>
            O Cliente poderá encerrar sua conta a qualquer momento pelo canal de atendimento do
            aplicativo. O encerramento não afasta obrigações já assumidas, especialmente as de
            pagamento pendentes e as obrigações legais de retenção de dados.
          </p>
        </Section>

        <Section id="responsabilidade" title="10. Limitação de responsabilidade">
          <p>
            Na máxima extensão permitida pela legislação aplicável, a Plataforma não será
            responsável por danos indiretos, incidentais, especiais, punitivos ou por lucros
            cessantes decorrentes do uso ou da impossibilidade de uso do serviço.
          </p>
          <p>
            A responsabilidade da Plataforma, quando cabível, limita-se aos valores efetivamente
            pagos pelo Cliente pelo serviço nos doze meses anteriores ao evento que deu origem à
            reclamação, ressalvadas as hipóteses que a lei não permita limitar.
          </p>
          <p>
            O Cliente responde integralmente pelo uso que faz da Plataforma e pelo cumprimento das
            obrigações legais relacionadas ao monitoramento realizado.
          </p>
        </Section>

        <Section id="alteracoes" title="11. Alterações destes Termos">
          <p>
            A Plataforma poderá alterar estes Termos a qualquer momento para refletir mudanças
            legais, técnicas ou de negócio. A versão vigente estará sempre disponível nesta
            página, com a data de última atualização.
          </p>
          <p>
            Alterações relevantes serão comunicadas pelos canais disponíveis no aplicativo. O uso
            continuado da Plataforma após a atualização implica concordância com os Termos
            revisados.
          </p>
        </Section>

        <Section id="lei" title="12. Lei aplicável e foro">
          <p>
            Estes Termos são regidos pelas leis da República Federativa do Brasil, em especial pela
            LGPD (Lei nº 13.709/2018) e pelo Código de Defesa do Consumidor, quando aplicável.
          </p>
          <p>
            Fica eleito o foro da comarca do domicílio do consumidor, quando aplicável a legislação
            consumerista, ou o foro da comarca do domicílio da contratante, para dirimir eventuais
            controvérsias decorrentes destes Termos, com renúncia a qualquer outro, por mais
            privilegiado que seja.
          </p>
        </Section>
      </div>
    </main>
  );
}
