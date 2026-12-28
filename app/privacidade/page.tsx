import { Breadcrumbs } from "@/components/ui";
import { brand } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Política de privacidade", "Saiba como a Vivace trata dados de contato e como exercer seus direitos.", "/privacidade");

export default function PrivacyPage() {
  const address = brand.address;
  const direct = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
  return <div className="inner-page shell">
    <Breadcrumbs items={[{ label: "Política de privacidade" }]} />
    <article className="legal-prose">
      <p className="eyebrow eyebrow--line">Vivace Joias</p>
      <h1>Política de <em>privacidade.</em></h1>
      <p>Este aviso descreve o tratamento de dados de quem navega no site e entra em contato com a Vivace.</p>
      <h2>Responsável pelo tratamento</h2>
      <p>Vivace Joias, CNPJ {brand.cnpj}, inscrição estadual {brand.stateRegistration}. Endereço para entregas em {address.street}, {address.district}, {address.city} – {address.region}, CEP {address.postalCode}. Canal de privacidade <a href={`mailto:${brand.email}`}>{brand.email}</a>.</p>
      <h2>Atendimento e mensagens</h2>
      <p>Ao entrar em contato, você pode informar nome, e-mail, assunto e o conteúdo da mensagem. A Vivace usa essas informações para responder à sua solicitação e manter o acompanhamento da conversa. Evite incluir dados sensíveis ou informações de pagamento.</p>
      <p>{direct ? "O formulário utiliza o Resend para encaminhar a mensagem ao e-mail de atendimento." : "O formulário prepara uma mensagem no aplicativo de e-mail do seu dispositivo. Você decide se deseja enviá-la."} Os dados são mantidos pelo tempo necessário para tratar a solicitação ou cumprir obrigações aplicáveis.</p>
      <h2>Navegação e serviços externos</h2>
      <p>Este site não usa cookies de publicidade ou análise de audiência. O serviço de hospedagem pode registrar informações técnicas de acesso para disponibilizar e proteger o site.</p>
      <p>O mapa integrado usa o Google Maps. Os links de atendimento levam ao Linktree da Vivace, onde você pode escolher uma consultora no WhatsApp. O mapa, o Linktree, o WhatsApp e o Instagram seguem suas próprias políticas de privacidade.</p>
      <h2>Seus direitos</h2>
      <p>Você pode solicitar confirmação e acesso aos dados, correção, informações sobre compartilhamento e, quando aplicável, eliminação, anonimização, bloqueio, portabilidade ou revogação do consentimento. Envie sua solicitação a <a href={`mailto:${brand.email}`}>{brand.email}</a>. Você também pode peticionar junto à <a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados" target="_blank" rel="noopener noreferrer">Autoridade Nacional de Proteção de Dados</a>.</p>
    </article>
  </div>;
}
