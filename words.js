// Every word on the page, in English and in Portuguese.
// To change the wording, edit the text between the quotes. Keep both languages saying the same thing.
// The questionnaire's link and the email people write to. Change them here only.
const LINKS = { form: 'https://docs.google.com/forms/d/e/1FAIpQLSfcgUQ-VEyDqYzzBiZHcFkpr8UY3dY_9EQ5lySNRRUXFYa1uQ/viewform', email: 'fernandoafiallos@gmail.com' };
const WORDS = {
  // ---- Start ----
  title: { en: 'Your idea, growing', pt: 'Sua ideia, crescendo' },
  hero: { en: 'How your monthly membership could work, from the first hello to the harvest. It takes about 15 minutes.', pt: 'Como o seu plano mensal pode funcionar, do primeiro oi até a colheita. Leva uns 15 minutos.' },
  by: { en: 'Made for O.A.T Health Clinic by Fernando', pt: 'Feito para a O.A.T Health Clinic por Fernando' },
  hint: { en: 'All you have to do is scroll', pt: 'É só rolar a página' },
  // The little note under the language button is written in the other language.
  switch: { en: 'Prefere em português? Clique aqui.', pt: 'Prefer English? Click here.' }, switchp: { en: 'Em português? Toque aqui.', pt: 'Prefer English? Tap here.' },
  other: { en: 'Português', pt: 'English' },

  // ---- 1. Your idea ----
  n1: { en: 'Your idea', pt: 'Sua ideia' },
  told: { en: 'It starts with what you told me', pt: 'Começa com o que você me contou' },
  facts: [
    { en: ['One monthly plan', 'Patients pay each month and know what’s included.'], pt: ['Um plano mensal', 'O paciente paga todo mês e sabe o que está incluído.'] },
    { en: ['2 in-person visits', 'After those, every in-person visit has a discount.'], pt: ['2 consultas presenciais', 'Depois delas, toda consulta presencial tem desconto.'] },
    { en: ['1 virtual visit a month', 'From home, and in Portuguese.'], pt: ['1 consulta virtual por mês', 'De casa e em português.'] },
    { en: ['Hellos on WhatsApp, details by phone', 'The way your team already works.'], pt: ['Oi no WhatsApp, dados por telefone', 'Do jeito que a sua equipe já trabalha.'] },
  ],
  guess: { en: 'This is what I first came up with', pt: 'Foi isto que eu imaginei primeiro' },
  guessp: { en: 'It’s what I think you want most. If something isn’t as you envisioned it, tell me in the questionnaire at the end.', pt: 'É o que eu acho que você mais quer. Se algo não for como você imaginou, me conte no questionário do final.' },
  guesses: [
    { en: ['Income you can count on', 'You know in the first days of the month what’s coming in.'], pt: ['Uma renda previsível', 'Você já sabe, no começo do mês, quanto vai entrar.'] },
    { en: ['No more chasing payments', 'Cards are charged on their own. You only hear about the ones that fail.'], pt: ['Chega de correr atrás de pagamento', 'A cobrança é automática. Você só fica sabendo das que falham.'] },
    { en: ['Patients who feel at home', 'Portuguese first, from the first hello to the visit.'], pt: ['Pacientes que se sentem em casa', 'Português em primeiro lugar, do primeiro oi até a consulta.'] },
    { en: ['One place to see how it’s going', 'Visits, replies, payments and members on one page.'], pt: ['Um lugar só para ver tudo', 'Consultas, respostas, pagamentos e membros em uma página.'] },
  ],

  // ---- 2. Ana finds you ----
  n2: { en: 'Ana finds you', pt: 'A Ana encontra você' },
  anap: { en: 'There are three ways to get to you. Ana is made up, but she could be your next patient.', pt: 'Há três jeitos de chegar até você. A Ana é fictícia, mas poderia ser a sua próxima paciente.' },
  whose: { en: ['Ana’s side', 'Your side'], pt: ['O lado da Ana', 'O seu lado'] },
  steps: [
    { en: ['One way: the code at your front desk', 'A small sign with a QR code. Whoever scans it lands on your plans.'], pt: ['Um jeito: o código na recepção', 'Uma plaquinha com um QR code. Quem aponta a câmera cai direto nos seus planos.'] },
    { en: ['Another way: a Google search', 'She looks for care in Portuguese, and your clinic shows up.'], pt: ['Outro jeito: a busca do Google', 'Ela procura atendimento em português e a sua clínica aparece.'] },
    { en: ['The third way: a friend’s link', '“They speak Portuguese.” That’s often all it takes.'], pt: ['O terceiro jeito: o link de uma amiga', '“Eles falam português.” Muitas vezes, isso basta.'] },
    { en: ['All three open your website', 'It opens in Portuguese, with your oats and your name.'], pt: ['Os três abrem o seu site', 'Ele abre em português, com a aveia e o nome da clínica.'] },
    { en: ['Ana picks a plan', 'For herself, for two or for the whole family, side by side.'], pt: ['A Ana escolhe um plano', 'Para ela, para o casal ou para a família inteira, lado a lado.'] },
    { en: ['One click says hello', 'Her message is already written.'], pt: ['Um clique manda o oi', 'A mensagem dela já vai escrita.'] },
    { en: ['You call her', 'Your team explains the plan and takes her details by phone, like today.'], pt: ['Vocês ligam para ela', 'A equipe explica o plano e anota os dados por telefone, como hoje.'] },
    { en: ['You send her a link', 'When the call ends, your team sends a link made only for her. It opens her agreement.'], pt: ['Vocês mandam um link', 'Quando a ligação termina, a equipe manda um link feito só para ela. Ele abre o contrato.'] },
    { en: ['She reads and signs', 'Everything the law asks for is on this page. No signature, no payment.'], pt: ['Ela lê e assina', 'Tudo o que a lei pede está nesta página. Sem assinatura, não há pagamento.'] },
    { en: ['She pays on another company’s page', 'Her card is typed there, not on your website. You and I never see it.'], pt: ['Ela paga na página de outra empresa', 'O cartão é digitado lá, e não no seu site. Nem você nem eu vemos o número.'] },
    { en: ['Her first visit', 'Your team already knows it’s included.'], pt: ['A primeira consulta', 'A equipe já sabe que está incluída.'] },
    { en: ['And she stays', 'The charge is automatic, and a kind reminder goes out when her virtual visit is still unused.'], pt: ['E ela fica', 'A cobrança é automática, e um lembrete gentil avisa quando a consulta virtual ainda não foi usada.'] },
  ],
  plans: [
    { en: 'Individual', pt: 'Individual', price: 79 },
    { en: 'Couple', pt: 'Casal', price: 139 },
    { en: 'Family', pt: 'Família', price: 199 },
  ],
  month: { en: 'a month', pt: 'por mês' },
  sample: { en: 'Example prices', pt: 'Preços de exemplo' },
  // On Ana's screen
  friend: { en: 'Paula', pt: 'Paula' },
  f1: { en: 'Found a clinic for you!', pt: 'Achei uma clínica para você!' },
  f2: { en: 'They speak Portuguese 💛', pt: 'Eles falam português 💛' },
  site: { en: 'Care that speaks Portuguese', pt: 'Cuidado que fala português' },
  sitep: { en: 'Monthly plans for you, for two or for the whole family.', pt: 'Planos mensais para você, para o casal ou para a família inteira.' },
  siteb: { en: 'See the plans', pt: 'Ver os planos' },
  choose: { en: 'Choose your plan', pt: 'Escolha o seu plano' },
  inc: { en: ['2 in-person visits', '1 virtual visit a month', 'Discount after that'], pt: ['2 consultas presenciais', '1 consulta virtual por mês', 'Desconto depois delas'] },
  hi: { en: 'Hello! I would like to know more about the {plan} plan.', pt: 'Olá! Quero saber mais sobre o plano {plan}.' },
  hir: { en: 'Hi, Ana! Thank you for writing. When can we call you?', pt: 'Oi, Ana! Que bom receber a sua mensagem. Quando podemos ligar?' },
  hit: { en: 'Today after 3', pt: 'Hoje, depois das 15h' },
  calling: { en: 'is calling', pt: 'está ligando' },
  decline: { en: 'Decline', pt: 'Recusar' },
  accept: { en: 'Accept', pt: 'Atender' },
  lnk: { en: 'It was lovely talking to you, Ana! This link is only for you. Read it calmly, then sign.', pt: 'Foi ótimo falar com você, Ana! Este link é só seu. Leia com calma e depois assine.' },
  lnkt: { en: 'Your membership agreement', pt: 'O seu contrato do plano mensal' },
  lnkp: { en: 'Works once. Ends in 3 days.', pt: 'Funciona uma vez. Vale por 3 dias.' },
  notins: { en: 'This agreement is not health insurance.', pt: 'Este contrato não é um seguro de saúde.' },
  // The sample agreement. The clauses follow Florida Statute 624.27. A lawyer writes the real one.
  tos: {
    en: { t: 'Membership agreement', d: 'Sample text. A Florida lawyer writes the final version.', on: 'On this page', steps: ['Read and sign', 'Pay'], agree: 'I have read this agreement and I agree to it.', date: 'Date', day: 'January 4, 2027', sign: 'Your signature', go: 'Sign and continue to payment', box: 'Important notice', boxt: 'This agreement is not health insurance, and the clinic will not file any claims against your health insurance for the care covered here. It does not count as minimum essential coverage under federal law. It is not workers’ compensation insurance.',
      c: [['Who is agreeing', 'This agreement is between O.A.T Health Clinic (“the clinic”) and Ana Ribeiro (“you”). Both sides sign it before the plan starts.'],
        ['What the plan includes', 'Two in-person visits, one virtual visit each month, and a discount on in-person visits after the first two. Tests, medicines and care given by other providers are not included.'],
        ['What you pay', 'The monthly fee is ${price}. Anything not included has its own price, and the clinic tells you that price before the visit.'],
        ['How long it lasts', 'The plan runs month to month. It renews on the same day each month, and your card is charged, until you or the clinic ends it.'],
        ['How to end it', 'You or the clinic can end this agreement at any time, in writing, with at least 30 days’ notice. You can ask by message, by email or at the front desk.'],
        ['Refunds', 'If the clinic stops offering this care for any reason, it returns every month you paid ahead.'],
        ['Your privacy', 'Your health information stays in the clinic’s medical records. Your card number goes only to the payment company.']] },
    pt: { t: 'Contrato do plano mensal', d: 'Texto de exemplo. A versão final é escrita por um advogado da Flórida.', on: 'Nesta página', steps: ['Ler e assinar', 'Pagar'], agree: 'Li este contrato e concordo com ele.', date: 'Data', day: '4 de janeiro de 2027', sign: 'Sua assinatura', go: 'Assinar e ir para o pagamento', box: 'Aviso importante', boxt: 'Este contrato não é um seguro de saúde, e a clínica não vai cobrar do seu seguro os atendimentos incluídos aqui. Ele não conta como cobertura mínima essencial pela lei federal. Ele não é um seguro de acidentes de trabalho.',
      c: [['Quem faz este contrato', 'Este contrato é entre a O.A.T Health Clinic (“a clínica”) e Ana Ribeiro (“você”). Os dois lados assinam antes de o plano começar.'],
        ['O que o plano inclui', 'Duas consultas presenciais, uma consulta virtual por mês e desconto nas consultas presenciais depois das duas primeiras. Exames, remédios e atendimentos de outros profissionais não estão incluídos.'],
        ['Quanto você paga', 'A mensalidade é de ${price}. O que não está incluído tem um preço próprio, e a clínica informa esse preço antes da consulta.'],
        ['Quanto tempo dura', 'O plano vale mês a mês. Ele renova no mesmo dia de cada mês, com cobrança no seu cartão, até que você ou a clínica encerre.'],
        ['Como encerrar', 'Você ou a clínica pode encerrar este contrato quando quiser, por escrito, com pelo menos 30 dias de aviso. Você pode pedir por mensagem, por email ou na recepção.'],
        ['Devoluções', 'Se a clínica parar de oferecer este atendimento por qualquer motivo, ela devolve todos os meses que você pagou adiantado.'],
        ['Sua privacidade', 'As suas informações de saúde ficam no prontuário da clínica. O número do seu cartão vai apenas para a empresa de pagamentos.']] },
  },
  // The payment page. It belongs to another company, so it looks different from the clinic's website on purpose.
  chk: {
    en: { tab: 'Payment', url: 'pay.payment-company.com', own: 'This page belongs to the payment company', wait: 'Taking you to the payment company', sub: '{plan} plan, monthly', mo: 'per month', line: '{plan} plan', due: 'Due today', renew: 'Renews every month until you cancel', with: 'Pay with card', em: 'Email', card: 'Card information', name: 'Name on card', go: 'Pay $139.00', ok: 'Payment received' },
    pt: { tab: 'Pagamento', url: 'pagar.empresa-de-pagamentos.com', own: 'Esta página é da empresa de pagamentos', wait: 'Levando você para a empresa de pagamentos', sub: 'Plano {plan}, mensal', mo: 'por mês', line: 'Plano {plan}', due: 'Total hoje', renew: 'Renova todo mês até você cancelar', with: 'Pagar com cartão', em: 'Email', card: 'Dados do cartão', name: 'Nome no cartão', go: 'Pagar $139.00', ok: 'Pagamento recebido' },
  },
  // The search page and the sign at the front desk
  goo: {
    en: { tab: 'Search', q: 'clinic that speaks Portuguese near me', all: ['All', 'Maps', 'Images', 'News'], rs: [['O.A.T Health Clinic', 'Care that speaks Portuguese. Monthly plans for you, for two or for the whole family.'], ['Clinics in your area', 'A list of clinics, with hours and phone numbers.'], ['How to choose a clinic', 'Seven questions to ask before your first visit.']] },
    pt: { tab: 'Busca', q: 'clínica que fala português perto de mim', all: ['Tudo', 'Mapas', 'Imagens', 'Notícias'], rs: [['O.A.T Health Clinic', 'Cuidado que fala português. Planos mensais para você, para o casal ou para a família inteira.'], ['Clínicas na sua região', 'Uma lista de clínicas, com horários e telefones.'], ['Como escolher uma clínica', 'Sete perguntas para fazer antes da primeira consulta.']] },
  },
  desk: { en: ['Our monthly plans', 'Point your camera here'], pt: ['Nossos planos mensais', 'Aponte a câmera aqui'] },
  visit: { en: 'See you on Tuesday', pt: 'Até terça-feira' },
  visitd: { en: 'January 12 at 10:00', pt: '12 de janeiro, às 10:00' },
  visiti: { en: 'Included in your plan', pt: 'Incluída no seu plano' },
  visitl: { en: 'Visit 1 of 2', pt: 'Consulta 1 de 2' },
  rem: { en: 'Hi, Ana! Your virtual visit for this month is still open. Shall we find a time?', pt: 'Oi, Ana! A sua consulta virtual deste mês ainda está disponível. Vamos marcar?' },
  remr: { en: 'Yes, please! Thursday?', pt: 'Quero sim! Quinta-feira?' },
  remt: { en: 'Thursday at 6 it is 😊', pt: 'Combinado, quinta às 18h 😊' },

  // ---- 3. A day at the clinic ----
  n3: { en: 'A day at the clinic', pt: 'Um dia na clínica' },
  turn: { en: ['That was Ana’s side.', 'Now, *your* side.'], pt: ['Esse foi o lado da Ana.', 'Agora, o *seu* lado.'] },
  dayp: { en: 'Same clinic, same Ana. This is what you and your team see. Every patient here is made up.', pt: 'A mesma clínica, a mesma Ana. É isto que você e a sua equipe veem. Todos os pacientes aqui são fictícios.' },
  beats: [
    { en: ['7:50', 'Your own sign-in', 'Email, password, then a code from an app on your phone. No shared passwords.'], pt: ['7:50', 'Cada um com o seu acesso', 'Email, senha e um código de um app no celular. Nada de senha compartilhada.'] },
    { en: ['8:00', 'The whole day on one page', 'Each stalk is a visit. Gold is in person, white is virtual.'], pt: ['8:00', 'O dia inteiro em uma página', 'Cada pé de aveia é uma consulta. Dourado é presencial, branco é virtual.'] },
    { en: ['9:15', 'Nobody gets forgotten', 'A new message stays on the list until someone answers.'], pt: ['9:15', 'Ninguém fica esquecido', 'A mensagem nova fica na lista até alguém responder.'] },
    { en: ['10:00', 'Ana calls', 'You see her plan and her visits before you finish saying good morning.'], pt: ['10:00', 'A Ana liga', 'Você vê o plano e as consultas dela antes mesmo de dizer bom dia.'] },
    { en: ['1:30', 'A card doesn’t go through', 'The system tries again. If it fails twice, you see who to call.'], pt: ['13:30', 'Um cartão não passa', 'O sistema tenta de novo. Se falhar duas vezes, você vê para quem ligar.'] },
    { en: ['5:00', 'Nothing left to add up', 'Income, members and who left are ready to download.'], pt: ['17:00', 'Nada para somar', 'Receita, membros e quem saiu, tudo pronto para baixar.'] },
  ],
  hours: { en: ['8 AM', '11 AM', '2 PM', '5 PM'], pt: ['8h', '11h', '14h', '17h'] },
  glance: { en: [['20', 'visits today'], ['3', 'waiting for a reply'], ['1', 'payment to check']], pt: [['20', 'consultas hoje'], ['3', 'esperando resposta'], ['1', 'pagamento para ver']] },
  waits: { en: ['Waiting 25 minutes', 'Waiting 2 hours', 'Waiting 3 hours'], pt: ['Espera há 25 minutos', 'Espera há 2 horas', 'Espera há 3 horas'] },
  reply: { en: 'Reply', pt: 'Responder' },
  send: { en: 'Send on WhatsApp', pt: 'Enviar pelo WhatsApp' },
  replied: { en: 'Answered', pt: 'Respondida' },
  card: { en: [['Plan', '{plan}, ${price} a month'], ['In-person visits', '1 of 2 used'], ['Virtual visit this month', 'Not used yet'], ['Last contact', 'Yesterday, by phone']], pt: [['Plano', '{plan}, ${price} por mês'], ['Consultas presenciais', '1 de 2 usada'], ['Virtual deste mês', 'Ainda não usada'], ['Último contato', 'Ontem, por telefone']] },
  member: { en: 'Active member', pt: 'Plano ativo' },
  tries: { en: [['Today', 'Card declined'], ['Thursday', 'The system tries again'], ['Sunday', 'Last try, then you call']], pt: [['Hoje', 'Cartão recusado'], ['Quinta', 'O sistema tenta de novo'], ['Domingo', 'Última tentativa, depois você liga']] },
  income: { en: 'from plans this month', pt: 'em planos neste mês' },
  months: { en: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], pt: ['jul', 'ago', 'set', 'out', 'nov', 'dez'] },
  design: { en: 'Example with made-up people and numbers', pt: 'Exemplo com pessoas e números fictícios' },

  // ---- Inside the filmed screens ----
  scr: {
    en: {
      find: 'Search', chats: [['Paula', 'They speak Portuguese 💛', '9:41'], ['Camila', 'See you on Sunday!', '9:12'], ['Família', 'Photos from the beach', '8:55'], ['Trabalho', 'Thank you, Ana', 'Yesterday']], type: 'Type a message', tab: 'Messages',
      nav: ['Plans', 'How it works', 'Contact'], who: ['For one adult', 'For two adults', 'Two adults and up to three children'], ask: 'Ask about this plan', talk: 'Let’s talk', say: 'Pick a plan and your message is ready. Our team will then call you.',
      online: 'online', talking: 'On the call', pay1: 'Your plan', here: 'Sign here', welcome: 'Welcome, Ana',
      bar: ['Overview', 'Patients', 'Analytics'], reg: 'Register patient', need: '4 people need attention today.', sub: '20 visits today', kinds: ['In person', 'Virtual'], done: 'Mark done', did: 'Done',
      hours: ['8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'], lists: ['Waiting for a reply', 'Needs attention', 'Today’s visits', 'Virtual visits not used'], pal: 'Find a patient', month: 'December', days: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      tabs: ['Details', 'Contact history', 'Reports'], view: 'See steps', kpi: [['Income', '$5,058', '22%'], ['Active members', '88', '21%'], ['New patients', '18', '80%'], ['Visits done', '50', '4%']], span: 'This month', down: 'Download', ready: 'Report ready', dec: 'Dec ', rp: 'Hi, Lúcia! We’ll call you in 5 minutes.', plus: '1 virtual visit a month', left: '1 included visit left', back: 'Compared with last month',
    },
    pt: {
      find: 'Buscar', chats: [['Paula', 'Eles falam português 💛', '9:41'], ['Camila', 'Até domingo!', '9:12'], ['Família', 'Fotos da praia', '8:55'], ['Trabalho', 'Obrigado, Ana', 'Ontem']], type: 'Digite uma mensagem', tab: 'Mensagens',
      nav: ['Planos', 'Como funciona', 'Contato'], who: ['Para um adulto', 'Para dois adultos', 'Dois adultos e até três filhos'], ask: 'Quero saber mais', talk: 'Vamos conversar', say: 'Escolha um plano e a sua mensagem já fica pronta. Depois, nossa equipe liga para você.',
      online: 'online', talking: 'Em ligação', pay1: 'O seu plano', here: 'Assine aqui', welcome: 'Bem-vinda, Ana',
      bar: ['Visão geral', 'Pacientes', 'Análises'], reg: 'Cadastrar paciente', need: '4 pessoas precisam de atenção hoje.', sub: '20 consultas hoje', kinds: ['Presencial', 'Virtual'], done: 'Concluir', did: 'Concluída',
      hours: ['8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h'], lists: ['Sem resposta', 'Pendências', 'Consultas de hoje', 'Virtuais não usadas'], pal: 'Buscar paciente', month: 'Dezembro', days: ['do', 'se', 'te', 'qu', 'qu', 'se', 'sá'],
      tabs: ['Detalhes', 'Contatos', 'Relatórios'], view: 'Ver passos', kpi: [['Receita', '$5,058', '22%'], ['Membros ativos', '88', '21%'], ['Novos pacientes', '18', '80%'], ['Consultas feitas', '50', '4%']], span: 'Este mês', down: 'Baixar', ready: 'Relatório pronto', dec: '', rp: 'Oi, Lúcia! Ligamos para você em 5 minutos.', plus: '1 consulta virtual por mês', left: 'Resta 1 consulta incluída', back: 'Comparado com o mês passado',
    },
  },

  // The staff sign-in, at the start of the clinic's day.
  gate: {
    en: { hi: 'Good morning', em: 'Email', pw: 'Password', go: 'Sign in', two: 'One more step', how: 'Type the 6-digit code from the app on your phone.', ok: 'Hi, Diana', role: 'Owner', sees: 'Sees visits, members and income', log: 'Sign-in recorded at 7:52' },
    pt: { hi: 'Bom dia', em: 'Email', pw: 'Senha', go: 'Entrar', two: 'Só mais um passo', how: 'Digite o código de 6 números do app no seu celular.', ok: 'Oi, Diana', role: 'Proprietária', sees: 'Vê consultas, membros e receita', log: 'Entrada registrada às 7:52' },
  },

  // ---- 4. The rules ----
  n4: { en: 'The rules we have to follow', pt: 'As regras que temos que seguir' },
  carep: { en: 'These are not suggestions. Most are the law. The rest are terms we accept when we use another company. Breaking one can mean fines, a closed payment account or a lost patient’s trust.', pt: 'Não são sugestões. A maior parte é lei. O resto são condições que aceitamos ao usar outra empresa. Descumprir pode trazer multa, conta de pagamentos encerrada ou a perda da confiança de um paciente.' },
  carep2: { en: 'It starts with the agreement your patients sign. Florida says what has to be in it.', pt: 'Começa pelo contrato que os seus pacientes assinam. A Flórida diz o que ele precisa ter.' },
  paper: { en: 'What the law puts in your agreement', pt: 'O que a lei coloca no seu contrato' },
  paperl: { en: 'Florida Statute 624.27', pt: 'Lei da Flórida 624.27' },
  lines: [
    { en: ['It’s in writing, and both sides sign', 'The patient and the clinic, before the plan starts.'], pt: ['É por escrito, e os dois lados assinam', 'O paciente e a clínica, antes de o plano começar.'] },
    { en: ['What the monthly price covers', 'Each service, described in the agreement.'], pt: ['O que a mensalidade cobre', 'Cada serviço, descrito no contrato.'] },
    { en: ['The monthly price and any other fees', 'Including what costs extra.'], pt: ['O preço mensal e qualquer outra taxa', 'Inclusive o que é cobrado à parte.'] },
    { en: ['How long it lasts and how it renews', 'If it renews on its own, it has to say so.'], pt: ['Quanto tempo dura e como renova', 'Se renova sozinho, isso precisa estar escrito.'] },
    { en: ['30 days’ notice to end it', 'Either side can end it, in writing.'], pt: ['30 dias de aviso para encerrar', 'Qualquer um dos lados pode encerrar, por escrito.'] },
    { en: ['Money back for months paid ahead', 'If the clinic stops offering the care, for any reason.'], pt: ['Devolução dos meses pagos adiantado', 'Se a clínica parar de oferecer o atendimento, por qualquer motivo.'] },
    { en: ['“This agreement is not health insurance”', 'The full notice goes on the page people sign, in a contrasting color and at least 12-point type.'], pt: ['“Este contrato não é um seguro de saúde”', 'O aviso completo vai na página da assinatura, em cor de contraste e letra tamanho 12 ou maior.'] },
  ],
  sign1: { en: 'Patient', pt: 'Paciente' },
  sign2: { en: 'Clinic', pt: 'Clínica' },
  who4: { en: 'Required by', pt: 'Quem exige' },
  asks4: { en: 'What it requires', pt: 'O que exige' },
  plan4: { en: 'How I plan to handle it', pt: 'Como pretendo resolver' },
  // Each rule: name, what it requires, how I plan to handle it, and whose rule it is, with a link to the source.
  laws: [
    { g: { en: ['Florida law', 'It applies to every clinic in the state.'], pt: ['Lei da Flórida', 'Vale para toda clínica do estado.'] }, r: [
      { en: ['It can’t look like insurance', 'Florida doesn’t treat a monthly plan as insurance, but only if the agreement has everything on that page. It also has to come from certain licensed professionals, like doctors and nurse practitioners.', 'The signing page is built from that list, and no one reaches the payment without signing. The website never calls the plan insurance or coverage.', 'Florida Statute 624.27'], pt: ['Não pode parecer seguro', 'A Flórida não trata um plano mensal como seguro, mas só se o contrato tiver tudo o que está naquela página. E o plano precisa ser de certos profissionais licenciados, como médicos e nurse practitioners.', 'A página da assinatura segue essa lista, e ninguém chega ao pagamento sem assinar. O site nunca chama o plano de seguro nem de cobertura.', 'Lei da Flórida 624.27'], u: 'https://www.flsenate.gov/Laws/Statutes/2026/624.27' },
      { en: ['Careful with “free” and “discount”', 'When a licensed professional advertises a free or discounted service, a fixed notice in capital letters has to go with it. It tells patients they can refuse to pay for other services done within 72 hours because of that ad.', 'The website says “included in your plan”, not “free”. Your plan does have a discount after the first visits, so I’ll leave room for the notice. The lawyer decides where it goes.', 'Florida Statute 456.062'], pt: ['Cuidado com “grátis” e “desconto”', 'Quando um profissional licenciado anuncia um serviço grátis ou com desconto, um aviso fixo em letras maiúsculas precisa ir junto. Ele diz que o paciente pode se recusar a pagar por outros serviços feitos em até 72 horas por causa do anúncio.', 'O site diz “incluído no seu plano”, e não “grátis”. O seu plano tem desconto depois das primeiras consultas, então deixo um espaço para o aviso. O advogado decide onde ele vai.', 'Lei da Flórida 456.062'], u: 'https://www.flsenate.gov/Laws/Statutes/2026/456.062' },
      { en: ['Patient information stays in the US or Canada', 'Clinics with a certified records system must keep patient information stored there, even when another company or the cloud holds it.', 'Anything with a patient’s name goes only to data centers in the United States. I’ll put the location in writing for each company we use.', 'Florida Statute 408.051'], pt: ['Os dados dos pacientes ficam nos EUA ou no Canadá', 'Clínicas com um sistema de prontuário certificado precisam manter lá os dados dos pacientes, mesmo quando quem guarda é outra empresa ou a nuvem.', 'Tudo o que tiver nome de paciente fica só em servidores nos Estados Unidos. Para cada empresa que usarmos, deixo o local por escrito.', 'Lei da Flórida 408.051'], u: 'https://www.flsenate.gov/Laws/Statutes/2026/408.051' },
      { en: ['If information leaks, the clock starts', 'The clinic must protect personal information, and tell the people affected within 30 days. At 500 people or more, the state too. A supplier like me has 10 days to tell the clinic.', 'We store as little as possible. Each person has their own sign-in with a second step, and the system records who opened what. Before we open, we write down who calls whom.', 'Florida Statute 501.171'], pt: ['Se houver vazamento, o prazo começa a correr', 'A clínica precisa proteger os dados pessoais e avisar as pessoas afetadas em até 30 dias. Com 500 pessoas ou mais, o estado também. Um fornecedor como eu tem 10 dias para avisar a clínica.', 'Guardamos o mínimo possível. Cada pessoa tem o seu acesso com segunda etapa, e o sistema registra quem abriu o quê. Antes de abrir, deixamos escrito quem avisa quem.', 'Lei da Flórida 501.171'], u: 'https://www.flsenate.gov/Laws/Statutes/2026/501.171' },
      { en: ['Virtual visits count as visits', 'Whoever does them needs a Florida license or registration, and has to write them in the medical record just like an in-person visit.', 'The website only helps to book. The visit and its notes stay with the professional and eClinicalWorks. In the questionnaire I ask who does them.', 'Florida Statute 456.47'], pt: ['Consulta virtual também é consulta', 'Quem atende precisa de licença ou registro na Flórida e tem que anotar no prontuário, igual à consulta presencial.', 'O site só ajuda a marcar. A consulta e as anotações ficam com o profissional e no eClinicalWorks. No questionário eu pergunto quem atende.', 'Lei da Flórida 456.47'], u: 'https://www.flsenate.gov/Laws/Statutes/2026/456.47' },
      { en: ['No recording calls without a yes', 'In Florida, everyone on the call has to agree before it’s recorded.', 'We don’t record. Your team types the details into eClinicalWorks during the call, like today.', 'Florida Statute 934.03'], pt: ['Nada de gravar ligações sem um sim', 'Na Flórida, todos na ligação precisam concordar antes de gravar.', 'Não gravamos. A equipe digita os dados no eClinicalWorks durante a ligação, como hoje.', 'Lei da Flórida 934.03'], u: 'https://www.flsenate.gov/Laws/Statutes/2026/934.03' } ] },
    { g: { en: ['Federal law', 'It applies in every state.'], pt: ['Lei federal', 'Vale em todos os estados.'] }, r: [
      { en: ['Even a list of names is private', 'A list of members shows who is a patient, so health privacy law (HIPAA) protects it. Every company that stores it or can see it must sign a privacy agreement with the clinic, called a BAA. That includes me.', 'The public website holds no patient information. The daily page starts with made-up patients, and real names go in only after every agreement is signed. No ad trackers on the pages where people join.', 'HIPAA, 45 CFR 164.504'], pt: ['Até uma lista de nomes é privada', 'Uma lista de membros mostra quem é paciente, então a lei de privacidade em saúde (HIPAA) a protege. Toda empresa que guarda ou pode ver essa lista precisa assinar um acordo de privacidade com a clínica, chamado BAA. Isso inclui a mim.', 'O site público não guarda nenhum dado de paciente. A página do dia começa com pacientes fictícios, e os nomes reais só entram depois de todos os acordos assinados. Nada de rastreadores de anúncio nas páginas de adesão.', 'HIPAA, 45 CFR 164.504'], u: 'https://www.ecfr.gov/current/title-45/section-164.504' },
      { en: ['The clinic has to check its own risks', 'In writing: where patient information is, who can get in, and what could go wrong. One person at the clinic must be in charge of it.', 'I write the part about the new system: what it stores, where, and who can open it. You choose the person in charge.', 'HIPAA, 45 CFR 164.308'], pt: ['A clínica precisa avaliar os próprios riscos', 'Por escrito: onde estão os dados dos pacientes, quem pode entrar e o que pode dar errado. Uma pessoa da clínica precisa ser a responsável.', 'Eu escrevo a parte do sistema novo: o que ele guarda, onde e quem pode abrir. Você escolhe a pessoa responsável.', 'HIPAA, 45 CFR 164.308'], u: 'https://www.ecfr.gov/current/title-45/section-164.308' },
      { en: ['Everyone signs in as themselves', 'Each person needs their own user name. The system has to check who is signing in and keep a record of activity. The law doesn’t name a second step yet, but a proposed update would require one.', 'A password plus a code from an app, from the first day. The screen locks when nobody is using it, and the system records who opened what. You decide what each person sees.', 'HIPAA, 45 CFR 164.312'], pt: ['Cada um entra com o próprio acesso', 'Cada pessoa precisa do próprio usuário. O sistema tem que confirmar quem está entrando e registrar a atividade. A lei ainda não cita um segundo passo, mas uma proposta de mudança tornaria isso obrigatório.', 'Senha mais um código de um app, desde o primeiro dia. A tela trava quando ninguém está usando, e o sistema registra quem abriu o quê. Você decide o que cada pessoa vê.', 'HIPAA, 45 CFR 164.312'], u: 'https://www.ecfr.gov/current/title-45/section-164.312' },
      { en: ['Monthly charges need a clear yes', 'Before asking for a card, the page has to show the price and that it renews. The person has to agree to that, and stopping has to be simple.', 'Price and renewal sit right next to the button. People can cancel by message, by email or at the desk, and they get it confirmed in writing.', 'Federal law, 15 U.S.C. 8403'], pt: ['Cobrança mensal precisa de um sim claro', 'Antes de pedir o cartão, a página precisa mostrar o preço e avisar que renova. A pessoa tem que concordar com isso, e cancelar tem que ser simples.', 'O preço e a renovação ficam bem ao lado do botão. Dá para cancelar por mensagem, por email ou na recepção, com confirmação por escrito.', 'Lei federal, 15 U.S.C. 8403'], u: 'https://www.law.cornell.edu/uscode/text/15/8403' },
      { en: ['Medicare and insurance change the rules', 'The problem is being paid twice for the same visit. If Medicare or an insurer already covers a visit, the clinic usually can’t also charge the patient for it through a monthly plan.', 'I can’t decide this one, and neither can the website. It’s the first question for the lawyer, and I ask about it in the questionnaire.', 'Medicare, 42 CFR 405.400'], pt: ['Medicare e seguro mudam as regras', 'O problema é receber duas vezes pela mesma consulta. Se o Medicare ou um seguro já cobre a consulta, a clínica geralmente não pode cobrar do paciente por ela também no plano mensal.', 'Isso não sou eu quem decide, nem o site. É a primeira pergunta para o advogado, e eu também pergunto no questionário.', 'Medicare, 42 CFR 405.400'], u: 'https://www.ecfr.gov/current/title-42/section-405.400',
        // Part of a cell in [square brackets](address) becomes a link.
        table: {
          en: [['Patient has', 'What it means for the monthly plan'], ['No insurance', 'The simplest case. Florida’s agreement rules still apply.'], ['Medicare', 'The fee [can only cover things Medicare doesn’t](https://www.medicare.gov/coverage/concierge-care). Your plans include regular visits, which Medicare usually covers.'], ['Medicaid', 'The clinic must [accept Medicaid’s payment as full payment](https://www.ecfr.gov/current/title-42/section-447.15), plus any copay.'], ['Private insurance', 'It depends on the clinic’s contract with each insurer, so the lawyer should read those.']],
          pt: [['O paciente tem', 'O que isso muda no plano mensal'], ['Nenhum seguro', 'O caso mais simples. As regras da Flórida para o contrato continuam valendo.'], ['Medicare', 'A mensalidade [só pode cobrir o que o Medicare não cobre](https://www.medicare.gov/coverage/concierge-care). Os seus planos incluem consultas comuns, que o Medicare geralmente cobre.'], ['Medicaid', 'A clínica tem que [aceitar o pagamento do Medicaid como pagamento total](https://www.ecfr.gov/current/title-42/section-447.15), mais o copay, se houver.'], ['Seguro particular', 'Depende do contrato da clínica com cada seguradora, então o advogado precisa ler esses contratos.']] } } ] },
    { g: { en: ['The companies we’d use', 'Not laws, but they can close an account that breaks them.'], pt: ['As empresas que usaríamos', 'Não são leis, mas elas podem encerrar a conta de quem descumpre.'] }, r: [
      { en: ['The payment company has to accept the plan', 'Each one has a list of businesses it won’t take. Stripe bans some medical benefit plans and reviews virtual care case by case. Square lists membership clubs as not supported.', 'We ask for a yes in writing before I connect anything. They get a name, an email and a plan. Never a health detail.', 'Stripe’s restricted businesses', ], pt: ['A empresa de pagamentos precisa aceitar o plano', 'Cada uma tem uma lista de negócios que não aceita. A Stripe proíbe alguns planos de benefícios médicos e analisa atendimento virtual caso a caso. A Square lista clubes de assinatura como não aceitos.', 'Pedimos um sim por escrito antes de eu conectar qualquer coisa. Elas recebem nome, email e plano. Nunca um dado de saúde.', 'Negócios restritos na Stripe'], u: 'https://stripe.com/legal/restricted-businesses' },
      { en: ['WhatsApp isn’t for health details', 'Its rules don’t allow care by message, or sending health information that the law protects. People must agree before the clinic writes to them. I found no privacy agreement from WhatsApp.', 'Only hellos, times, links and “please call us”. Symptoms, documents and ID numbers go by phone, like you already do.', 'WhatsApp Business policy'], pt: ['WhatsApp não é para dados de saúde', 'As regras não permitem atendimento por mensagem nem o envio de dados de saúde que a lei protege. A pessoa precisa aceitar antes de a clínica escrever. Não encontrei acordo de privacidade do WhatsApp.', 'Só oi, horários, links e “ligue para nós”. Sintomas, documentos e números de identidade vão por telefone, como vocês já fazem.', 'Política do WhatsApp Business'], u: 'https://whatsappbusiness.com/policy/' },
      { en: ['Medical records stay in eClinicalWorks', 'Only the clinic can open a connection to it. Some parts are free, and others need a contract with a price they don’t publish.', 'I don’t copy, move or see medical records. The new page starts without the connection. If you want it later, we ask them in the clinic’s name.', 'eClinicalWorks for developers'], pt: ['Os prontuários ficam no eClinicalWorks', 'Só a clínica pode liberar uma conexão. Algumas partes são de graça, e outras precisam de um contrato com preço que eles não publicam.', 'Eu não copio, não movo e não vejo prontuários. A página nova começa sem essa conexão. Se você quiser depois, pedimos em nome da clínica.', 'eClinicalWorks para desenvolvedores'], u: 'https://fhir.eclinicalworks.com/ecwopendev' },
      { en: ['Phone lines aren’t all the same', 'A regular landline is outside the digital security rules. Internet lines, WhatsApp calls and recorded calls are inside them.', 'Keep taking details on the clinic’s phone. In the questionnaire I ask which kind of line you have.', 'HHS guidance on phone visits'], pt: ['Nem toda linha de telefone é igual', 'Uma linha fixa comum fica fora das regras de segurança digital. Linhas pela internet, ligações de WhatsApp e ligações gravadas ficam dentro.', 'Continuem anotando os dados pelo telefone da clínica. No questionário eu pergunto que tipo de linha vocês têm.', 'Orientação do HHS sobre telefone'], u: 'https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-audio-telehealth/index.html' } ] },
  ],
  never: { en: 'So the website will never', pt: 'Por isso, o site nunca vai' },
  nevers: { en: ['Give medical advice or answer health questions', 'Ask for symptoms, exams, documents or medical history', 'Keep or show a card number', 'Replace eClinicalWorks', 'Show a real patient before the agreements are signed', 'Open to the public without your written yes'], pt: ['Dar conselho médico nem responder perguntas de saúde', 'Pedir sintomas, exames, documentos ou histórico médico', 'Guardar ou mostrar o número de um cartão', 'Substituir o eClinicalWorks', 'Mostrar um paciente real antes dos acordos assinados', 'Abrir ao público sem o seu sim por escrito'] },
  lawyer: { en: 'I’m a developer, not a lawyer. This is my reading of each source, checked on December 24 and 25, 2026. A Florida health care lawyer has to confirm it, and the agreement, before anyone signs.', pt: 'Eu sou desenvolvedor, não advogado. Esta é a minha leitura de cada fonte, conferida em 24 e 25 de dezembro de 2026. Um advogado de saúde da Flórida precisa confirmar tudo isso, e o contrato, antes de qualquer assinatura.' },

  // ---- 4b. Who takes the payments ----
  pays: { en: 'Who could take the payments', pt: 'Quem pode receber os pagamentos' },
  paysp: { en: 'Four companies could charge the cards each month. The money goes straight to the clinic’s bank, never through me.', pt: 'Quatro empresas podem fazer a cobrança no cartão todo mês. O dinheiro vai direto para o banco da clínica, nunca passa por mim.' },
  payrows: { en: ['Good', 'Watch out', 'Cost', 'Privacy agreement', 'Time to get going'], pt: ['Vantagens', 'Desvantagens', 'Custo', 'Acordo de privacidade', 'Tempo para começar'] },
  payers: [
    { n: 'Stripe', u: 'https://stripe.com/pricing', en: ['The lowest-cost way to start', 'The payment page comes ready, also in Portuguese. You can give me limited access without sharing your bank details or password.', 'It may see the plan as a “medical benefit package”, which it bans. We need its answer in writing first.', '2.9% + 30¢ per payment, plus 0.7% for monthly charges. No monthly fee.', 'None that I found, so it never gets a health detail.', 'Often approved right away. Health care can take longer, with no date given. The first money arrives 7 to 14 days after the first payment.'], pt: ['O jeito mais barato de começar', 'A página de pagamento já vem pronta, também em português. Você pode me dar um acesso limitado sem passar dados do banco nem senha.', 'Ela pode entender o plano como “pacote de benefícios médicos”, que é proibido lá. Precisamos da resposta por escrito antes.', '2,9% + 30¢ por pagamento, mais 0,7% na cobrança mensal. Sem mensalidade.', 'Não encontrei. Por isso, ela nunca recebe um dado de saúde.', 'Muitas vezes aprova na hora. Na área da saúde pode demorar mais, sem prazo informado. O primeiro dinheiro chega de 7 a 14 dias depois do primeiro pagamento.'] },
    { n: 'Square', u: 'https://squareup.com/us/en/legal/general/payment', en: ['Maybe already on your desk', 'Your card reader looks like one of theirs. If it is, the desk and the website could share one account.', 'Its terms list membership clubs as not supported, even though it sells monthly charges. We need its answer in writing too.', '3.3% + 30¢ online on the free plan. 2.9% + 30¢ on the paid ones.', 'Yes, but it names appointments and invoices, not monthly charges. We’d ask.', 'Usually the same day, or 1 to 2 business days more. Only the owner can prove who they are.'], pt: ['Talvez já esteja na sua recepção', 'A sua maquininha parece ser da Square. Se for, a recepção e o site podem usar a mesma conta.', 'As condições listam clubes de assinatura como não aceitos, embora ela venda cobrança mensal. Também precisamos da resposta por escrito.', '3,3% + 30¢ pela internet no plano gratuito. 2,9% + 30¢ nos planos pagos.', 'Sim, mas ele cita agendamentos e faturas, não a cobrança mensal. Teríamos que perguntar.', 'Em geral no mesmo dia, ou mais 1 a 2 dias úteis. Só a pessoa dona da conta pode confirmar a própria identidade.'] },
    { n: 'Hint', u: 'https://www.hint.com/pricing', en: ['Made for plans like yours', 'Built for clinics with monthly members. Joining, charging and the member list come together.', 'The highest fixed cost, and it does part of what I’d build. I couldn’t confirm that it works in Portuguese.', 'From $290 a month, plus 3% + 30¢ per payment. They say new clinics pay nothing until they open.', 'Yes. They require one.', 'No public time for a new clinic. Bringing in existing members can take 6 weeks or more.'], pt: ['Feita para planos como o seu', 'Criada para clínicas com membros mensais. Adesão, cobrança e lista de membros vêm juntas.', 'O maior custo fixo, e ela já faz parte do que eu construiria. Não consegui confirmar se funciona em português.', 'A partir de $290 por mês, mais 3% + 30¢ por pagamento. Dizem que clínicas novas não pagam nada até abrir.', 'Sim. Eles exigem um.', 'Sem prazo público para uma clínica nova. Trazer membros que já existem pode levar 6 semanas ou mais.'] },
    { n: 'healow Pay', u: 'https://www.eclinicalworks.com/products-services/pricing/', en: ['From eClinicalWorks', 'The same company that keeps your records, so there’s one less company to trust with patient names.', 'I found no sign that it can charge a monthly plan, and only English and Spanish.', 'Not public. We’d ask your eClinicalWorks contact.', 'You should already have one with eClinicalWorks. Please check.', 'Not public. We’d ask at the same time.'], pt: ['Do próprio eClinicalWorks', 'É a mesma empresa que guarda os seus prontuários, então é uma empresa a menos com nomes de pacientes.', 'Não vi sinal de que cobre um plano mensal, e só encontrei inglês e espanhol.', 'Não é público. Perguntaríamos ao seu contato no eClinicalWorks.', 'A clínica já deve ter um com o eClinicalWorks. Vale conferir.', 'Não é público. Perguntaríamos junto.'] },
  ],
  paypick: { en: ['Where I’d start', 'Ask Stripe and Square in writing now, because asking is free. If both say no, Hint is the safe choice, since it was made for this.'], pt: ['Por onde eu começaria', 'Perguntar agora, por escrito, para a Stripe e para a Square, porque perguntar é de graça. Se as duas disserem não, a Hint é a escolha segura, já que foi feita para isso.'] },

  // ---- 4c. Where it lives ----
  hosts: { en: 'Where it would live', pt: 'Onde tudo ficaria' },
  hostsp: { en: 'A website needs a company that keeps it online all day. There are two parts, and they need different care.', pt: 'Um site precisa de uma empresa que o mantenha no ar o dia todo. São duas partes, e cada uma pede um cuidado diferente.' },
  hosth: { en: ['Good', 'Watch out'], pt: ['Vantagens', 'Desvantagens'] },
  homes: [
    { en: ['The public website', 'Plans, prices and contact. No patient names, so a simple and nearly free home is enough.'], pt: ['O site público', 'Planos, preços e contato. Sem nomes de pacientes, então um lugar simples e quase de graça já basta.'], l: [
      { n: 'Cloudflare Pages', top: 1, u: 'https://developers.cloudflare.com/pages/platform/limits/', en: ['Free', 'Fast, works with your own web address, and I can keep the files private.', 'A privacy agreement only on its biggest plan. Nothing about patients can go here.'], pt: ['De graça', 'Rápido, funciona com o seu próprio endereço, e os arquivos podem ficar privados.', 'Acordo de privacidade só no maior plano. Nada sobre pacientes pode ficar aqui.'] },
      { n: 'GitHub Pages', u: 'https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits', en: ['Free', 'I already keep the code there. Good for showing you designs, like this page.', 'Its rules say it isn’t meant for running an online business.'], pt: ['De graça', 'Eu já guardo o código lá. Bom para mostrar designs a você, como esta página.', 'As regras dizem que não serve para operar um negócio pela internet.'] },
      { n: 'Netlify', u: 'https://www.netlify.com/pricing/', en: ['Free, or from $9 a month', 'Easy to update, and also works with your own address.', 'I found no privacy agreement. The free plan has a monthly limit.'], pt: ['De graça, ou a partir de $9 por mês', 'Fácil de atualizar, e também funciona com o seu endereço.', 'Não encontrei acordo de privacidade. O plano gratuito tem limite mensal.'] } ] },
    { en: ['Your daily page', 'It shows patient names, so the company has to sign the privacy agreement (BAA) and keep everything in the United States.'], pt: ['A sua página do dia', 'Ela mostra nomes de pacientes, então a empresa precisa assinar o acordo de privacidade (BAA) e manter tudo nos Estados Unidos.'], l: [
      { n: 'Google Cloud', top: 1, u: 'https://cloud.google.com/security/compliance/hipaa', en: ['Pay for what you use', 'Signs the agreement at no extra cost, and it covers most of its services.', 'It takes careful setup, and the bill changes a little each month.'], pt: ['Paga o que usar', 'Assina o acordo sem custo extra, e ele cobre a maioria dos serviços.', 'Precisa de uma configuração cuidadosa, e a conta varia um pouco a cada mês.'] },
      { n: 'Amazon (AWS)', u: 'https://aws.amazon.com/compliance/hipaa-compliance/', en: ['Pay for what you use', 'The agreement can be accepted online, by the account owner.', 'Only some services are covered, and it has the most settings to get right.'], pt: ['Paga o que usar', 'O acordo pode ser aceito pela internet, por quem é dono da conta.', 'Só alguns serviços estão cobertos, e é o que tem mais configurações para acertar.'] },
      { n: 'Vercel', u: 'https://vercel.com/pricing', en: ['$370 a month', 'The simplest to update. That’s $20, plus $350 for the privacy agreement.', 'A lot for a clinic that has just opened.'], pt: ['$370 por mês', 'O mais simples de atualizar. São $20, mais $350 pelo acordo de privacidade.', 'Pesado para uma clínica que acabou de abrir.'] },
      { n: 'Supabase', u: 'https://supabase.com/pricing', en: ['From $599 a month', 'Storage and sign-ins come ready, so it’s the quickest to build on.', 'The most expensive, and the health option costs extra.'], pt: ['A partir de $599 por mês', 'Armazenamento e acessos já vêm prontos, então é o mais rápido para construir.', 'O mais caro, e a opção para saúde é cobrada à parte.'] } ] },
  ],
  hostpick: { en: 'My first choice', pt: 'Minha primeira escolha' },
  checked: { en: 'Prices and rules from each company’s own website, checked on December 24 and 25, 2026. They can change.', pt: 'Preços e regras do site de cada empresa, conferidos em 24 e 25 de dezembro de 2026. Podem mudar.' },

  // ---- 4d. What only the clinic can do ----
  only: { en: 'Some things only *you* can do', pt: 'Algumas coisas só *você* pode fazer' },
  onlyp: { en: 'They need the clinic’s bank, its tax number or your signature, so I can’t do them for you. I’ll email you each step and be there while you do it.', pt: 'Elas precisam do banco da clínica, do número fiscal ou da sua assinatura, então não posso fazer por você. Mando cada passo por email e acompanho você.' },
  onlys: [
    { en: ['Open the payment account', 'It asks for the clinic’s bank account, its tax number (EIN), and the owner’s ID and Social Security number.'], pt: ['Abrir a conta de pagamentos', 'Ela pede a conta do banco da clínica, o número fiscal (EIN), o documento e o Social Security de quem é dono.'] },
    { en: ['Answer their questions', 'License numbers, what the plan includes and how virtual visits work.'], pt: ['Responder às perguntas deles', 'Números de licença, o que o plano inclui e como são as consultas virtuais.'] },
    { en: ['Sign the privacy agreements', 'One with each company that sees patient names, and one with me.'], pt: ['Assinar os acordos de privacidade', 'Um com cada empresa que vê nomes de pacientes, e um comigo.'] },
    { en: ['Choose the lawyer', 'And approve the final text of the membership agreement.'], pt: ['Escolher o advogado', 'E aprovar o texto final do contrato do plano.'] },
    { en: ['Ask eClinicalWorks', 'They only open a connection when the clinic asks.'], pt: ['Falar com o eClinicalWorks', 'Eles só liberam uma conexão quando a clínica pede.'] },
    { en: ['Own the web address and accounts', 'In the clinic’s name and with the clinic’s card, so they’re always yours.'], pt: ['Ser dona do endereço e das contas', 'No nome e no cartão da clínica, para serem sempre seus.'] },
  ],
  hands: { en: 'What I never touch', pt: 'No que eu nunca mexo' },
  handsl: { en: ['Your bank account and tax number', 'Your passwords', 'Card numbers', 'Medical records', 'Medical decisions'], pt: ['A sua conta no banco e o número fiscal', 'As suas senhas', 'Números de cartão', 'Prontuários', 'Decisões médicas'] },
  how: { en: 'Once an account is open, you invite me with limited access. I can connect the website, but I can’t see or move your money to a bank.', pt: 'Com a conta aberta, você me convida com um acesso limitado. Consigo conectar o site, mas não vejo os dados do seu banco nem movo o seu dinheiro.' },

  // ---- 5. What's possible ----
  n5: { en: 'What’s possible', pt: 'O que é possível' },
  ideasp: { en: 'Nine ideas. Just keep scrolling. In the questionnaire, you pick your three favorites.', pt: 'Nove ideias. É só continuar rolando. No questionário, você escolhe as suas três favoritas.' },
  need: { en: 'What it takes', pt: 'O que precisa' },
  cost: { en: 'Paid to others', pt: 'Pago a outros' },
  when: { en: ['Ready soon', 'Needs another company’s yes', 'Later on'], pt: ['Pronto em breve', 'Depende do sim de outra empresa', 'Mais para frente'] },
  ideas: [
    { en: ['A website in two languages', 'People read about your plans in Portuguese or English.', 'Your plans, logo and photos', 'About $10 to $15 a year'], pt: ['Um site em dois idiomas', 'As pessoas leem sobre os planos em português ou inglês.', 'Seus planos, logo e fotos', 'Uns $10 a $15 por ano'], when: 0 },
    { en: ['Message buttons', 'One click opens WhatsApp with the message already started.', 'The number you want to use', 'Nothing'], pt: ['Botões de mensagem', 'Um clique abre o WhatsApp com a mensagem já começada.', 'O número que você quer usar', 'Nada'], when: 0 },
    { en: ['Automatic payments', 'Each card is charged every month, without you asking.', 'A payment company that accepts your plan', 'About 3% plus 30 cents each time'], pt: ['Pagamentos automáticos', 'Cada cartão é cobrado todo mês, sem você precisar pedir.', 'Uma empresa de pagamentos que aceite o seu plano', 'Uns 3% mais 30 centavos por vez'], when: 1 },
    { en: ['One page for your day', 'Visits, replies and payments in the same place.', 'A sign-in for each person on your team', 'Depends on what it stores'], pt: ['Uma página para o seu dia', 'Consultas, respostas e pagamentos no mesmo lugar.', 'Um acesso para cada pessoa da equipe', 'Depende do que ela guarda'], when: 1 },
    { en: ['A visit counter', 'Everyone knows if the next visit is included or discounted.', 'Your rules for each plan', 'Nothing extra'], pt: ['Um contador de consultas', 'Todos sabem se a próxima está incluída ou tem desconto.', 'As suas regras para cada plano', 'Nada a mais'], when: 1 },
    { en: ['Reports', 'Income, new members and who left, ready to download.', 'A list of what you and your accountant need', 'Nothing extra'], pt: ['Relatórios', 'Receita, novos membros e quem saiu, prontos para baixar.', 'Uma lista do que você e o contador precisam', 'Nada a mais'], when: 1 },
    { en: ['WhatsApp reminders', '“Your payment is due. Please call us.” Sent automatically.', 'Each patient’s OK, and WhatsApp’s approval', 'A small fee per message'], pt: ['Lembretes no WhatsApp', '“Seu pagamento vence hoje. Ligue para nós.” O envio é automático.', 'O ok de cada paciente e a aprovação do WhatsApp', 'Um valor pequeno por mensagem'], when: 2 },
    { en: ['Answers at any hour', 'Your hours, address and plans, even at night. Never health questions.', 'The answers you want it to give', 'A small fee per message'], pt: ['Respostas a qualquer hora', 'Horário, endereço e planos, até de noite. Nunca sobre saúde.', 'As respostas que você quer dar', 'Um valor pequeno por mensagem'], when: 2 },
    { en: ['Visits from eClinicalWorks', 'Today’s visits appear without typing them twice.', 'eClinicalWorks’ permission, likely a contract', 'No public price. I’d ask.'], pt: ['Consultas do eClinicalWorks', 'As consultas do dia aparecem sem digitar duas vezes.', 'A permissão do eClinicalWorks, talvez um contrato', 'Sem preço público. Eu pergunto.'], when: 2 },
  ],
  v: { en: { hi: 'Hello! I saw your plans', due: 'Your payment is due. Please call us.', ask: 'Are you open on Saturday?', ans: 'Yes, from 9:00 to 1:00', left: '1 included visit left' }, pt: { hi: 'Oi! Vi os planos de vocês', due: 'Seu pagamento vence hoje. Ligue para nós.', ask: 'Vocês abrem no sábado?', ans: 'Sim, das 9:00 às 13:00', left: 'Resta 1 consulta incluída' } },

  // ---- 6. The road map ----
  n6: { en: 'The road map', pt: 'O caminho' },
  pathp: { en: 'I build while the companies answer, so nobody waits for anybody.', pt: 'Eu construo enquanto as empresas respondem, e ninguém fica esperando ninguém.' },
  get: { en: 'You get', pt: 'Você recebe' },
  give: { en: 'I need', pt: 'Eu preciso de' },
  stops: [
    { en: ['By December 28', 'The first design', 'The look and layout of every page, ready to open on your computer.', 'Your plans, prices and logo, and what you’d change, by email'], pt: ['Até 28 de dezembro', 'O primeiro design', 'A aparência e a organização de todas as páginas, prontas para abrir no seu computador.', 'Seus planos, preços e logo, e o que você mudaria, por email'] },
    { en: ['December 29 and 30', 'Working, at the clinic', 'I come in on both days, install what’s needed and test it with your team. Every patient in it is made up.', 'A computer, a little of your team’s time each day, and your OK to install'], pt: ['29 e 30 de dezembro', 'Funcionando, na clínica', 'Vou aí nos dois dias, instalo o que for preciso e testo com a sua equipe. Todos os pacientes são fictícios.', 'Um computador, um pouco do tempo da equipe em cada dia e o seu ok para instalar'] },
    { en: ['At the same time, from December 28', 'Accounts and approvals', 'Stripe and Square often answer in 1 to 3 days. Health care can take longer, so we ask early.', 'You to open the accounts, with the clinic’s bank, and to call the lawyer'], pt: ['Ao mesmo tempo, desde 28 de dezembro', 'Contas e aprovações', 'A Stripe e a Square costumam responder em 1 a 3 dias. Na área da saúde pode demorar mais, então pedimos logo.', 'Que você abra as contas, com o banco da clínica, e ligue para o advogado'] },
    { en: ['After every yes', 'Real patients, real payments', 'It opens for real. Then come your favorite ideas, one at a time.', 'The company’s yes, the lawyer’s check, the signed privacy agreements and your OK, all in writing'], pt: ['Depois de cada sim', 'Pacientes e pagamentos de verdade', 'Abre para valer. Depois vêm as suas ideias favoritas, uma de cada vez.', 'O sim da empresa, a revisão do advogado, os acordos de privacidade assinados e o seu ok, tudo por escrito'] },
  ],
  lanes: { en: { d: ['28', '29', '30', '31', 'January'], me: 'Me', you: 'You', b: ['Design', 'At the clinic', 'Fixes'], y: ['Accounts, approvals and lawyer'], open: 'Opens' }, pt: { d: ['28', '29', '30', '31', 'janeiro'], me: 'Eu', you: 'Você', b: ['Design', 'Na clínica', 'Ajustes'], y: ['Contas, aprovações e advogado'], open: 'Abre' } },

  // ---- 7. Your answers ----
  n7: { en: 'Your answers', pt: 'Suas respostas' },
  ansp: { en: 'Everything goes in one questionnaire. It takes about 15 minutes, and we each keep a copy with the date. Yours arrives by email. “Not sure yet” is a good answer.', pt: 'Tudo vai em um questionário só. Leva uns 15 minutos, e cada um de nós fica com uma cópia, com a data. A sua chega por email. “Ainda não sei” é uma boa resposta.' },
  topics: [
    { en: ['Your plan', 'What I got right and what you’d change. Names, prices, who can join, when visits renew and how people cancel.'], pt: ['O seu plano', 'O que eu acertei e o que você mudaria. Nomes, preços, quem pode entrar, quando as consultas renovam e como cancelar.'] },
    { en: ['Payments', 'Which company you prefer, whether you see Medicare or insurance patients, and who opens the account.'], pt: ['Pagamentos', 'Qual empresa você prefere, se vocês atendem Medicare ou seguro e quem abre a conta.'] },
    { en: ['Day to day', 'How people join, who uses the daily page, and your three favorite ideas.'], pt: ['O dia a dia', 'Como as pessoas aderem, quem usa a página do dia e as suas três ideias favoritas.'] },
    { en: ['Who does what', 'Who has the final say, who takes care of privacy, and what only the clinic can do.'], pt: ['Quem faz o quê', 'Quem dá a palavra final, quem cuida da privacidade e o que só a clínica pode fazer.'] },
    { en: ['Your vision', 'What worries you, what a good summer looks like, and what fits your budget.'], pt: ['A sua visão', 'O que preocupa você, como seria um bom verão e o que cabe no seu orçamento.'] },
  ],
  form: { en: 'Open the questionnaire', pt: 'Abrir o questionário' },
  formsoon: { en: 'I’ll send you the link by email.', pt: 'Vou mandar o link por email.' },
  nopat: { en: 'Please leave out patient names and anything about their health.', pt: 'Por favor, não inclua nomes de pacientes nem nada sobre a saúde deles.' },

  // ---- 8. Let's work together ----
  n8: { en: 'Let’s work together', pt: 'Vamos trabalhar juntos' },
  endp: { en: 'If you like this, I’ll email you a written proposal with a fixed price. The website doesn’t go live, and you owe nothing, until you say yes in writing.', pt: 'Se você gostar, mando por email uma proposta escrita, com preço fixo. O site não vai ao ar e nada é cobrado até você dizer sim por escrito.' },
  mail: { en: 'You can contact me by *email*', pt: 'Você pode falar comigo por *email*' },
  mailp: { en: 'Questions, changes, prices and every yes or no. That way we both always have a written record, with the date. If we talk in person at the clinic, I send you a summary by email the same day.', pt: 'Dúvidas, mudanças, preços e cada sim ou não. Assim, nós dois sempre temos tudo por escrito, com a data. Se conversarmos pessoalmente na clínica, mando um resumo por email no mesmo dia.' },
  count: { en: 'You can count on', pt: 'Você pode contar com' },
  counts: { en: ['A price in writing before each step', 'An email every week with what’s done and what’s next', 'An answer to your emails within 1 business day', '30 days of free fixes after each step', 'The website, accounts and data in the clinic’s name', 'If we ever stop, 30 days’ notice and everything handed over'], pt: ['Um preço por escrito antes de cada etapa', 'Um email toda semana com o que ficou pronto e o que vem depois', 'Resposta aos seus emails em até 1 dia útil', '30 dias de correções grátis depois de cada etapa', 'O site, as contas e os dados no nome da clínica', 'Se um dia pararmos, 30 dias de aviso e tudo entregue a você'] },
  ask: { en: 'I’d count on you for', pt: 'Da sua parte, preciso de' },
  asks: { en: ['One person who can answer my emails', 'Answers within a few days', 'The accounts that only the clinic can open', 'Your OK, by email, before the website goes live'], pt: ['Uma pessoa que possa responder aos meus emails', 'Respostas em poucos dias', 'As contas que só a clínica pode abrir', 'O seu ok, por email, antes de o site ir ao ar'] },
  bye: { en: 'Any question, just write to me.', pt: 'Qualquer dúvida, é só me escrever.' },
  byes: { en: 'About the presentation', pt: 'Sobre a apresentação' },
  madeup: { en: 'The patients, prices and plan names here are made up. Photos:', pt: 'Os pacientes, os preços e os nomes dos planos aqui são fictícios. Fotos:' },
};
