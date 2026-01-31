
import { Book } from './types';

export const BOOK_CONTENT: Book = {
  title: "Boas Práticas de Cibersegurança: Um Guia Prático para Pessoas, Empresas e Desenvolvedores",
  author: "Allan Anjos",
  site: "allananjos.dev.br",
  chapters: [
    {
      id: "intro",
      title: "1. Introdução",
      content: "No cenário atual, a cibersegurança deixou de ser um luxo de grandes corporações para se tornar uma necessidade básica de sobrevivência digital.",
      subSections: [
        {
          title: "Por que ela é crítica hoje?",
          text: "Nossa vida está codificada em bits. Desde transações bancárias até registros de saúde e conversas privadas. Um incidente de segurança não afeta apenas computadores, ele afeta reputações, finanças e a própria privacidade humana. Em um mundo hiperconectado, a superfície de ataque é infinita."
        },
        {
          title: "Principais ameaças modernas",
          text: "Vivemos a era do Ransomware-as-a-Service e dos ataques baseados em Inteligência Artificial. Criminosos agora utilizam Deepfakes para fraudes de identidade e bots automatizados que tentam milhões de senhas por segundo. O phishing evoluiu para o 'Spear Phishing', onde a mensagem é personalizada e extremamente convincente.",
          alert: "A maioria dos ataques bem-sucedidos não exploram falhas de software, mas sim falhas humanas."
        },
        {
          title: "Erros comuns",
          text: "A reutilização de senhas entre sites differentes, a negligência com atualizações de sistema e o excesso de confiança em redes Wi-Fi públicas são os 'pecados capitais' que abrem as portas para os invasores."
        }
      ]
    },
    {
      id: "fundamentos",
      title: "2. Fundamentos da Cibersegurança",
      content: "Para proteger algo, precisamos entender as bases que sustentam essa proteção.",
      subSections: [
        {
          title: "A Tríade CIA",
          text: "Confidencialidade (apenas quem deve ver, vê), Integridade (a informação não foi alterada) e Disponibilidade (o sistema está funcionando quando necessário). Se um desses pilares cai, a segurança falha."
        },
        {
          title: "Engenharia Social",
          text: "É a arte de enganar. O atacante não usa código, usa psicologia. Ele se passa por um suporte técnico, um chefe ou um banco para extrair informações. A curiosidade e o medo são as ferramentas favoritas deles.",
          tip: "Sempre desconfie de urgência excessiva em mensagens digitais."
        },
        {
          title: "Ataques Comuns",
          text: "Malware: Software malicioso genérico. Ransomware: Sequestro de dados para resgate. Phishing: Pesca de dados via mensagens falsas. Brute Force: Tentativa exaustiva de adivinhar credenciais."
        },
        {
          title: "Tipos de Ataque Comuns",
          text: "Além do básico, existem ataques técnicos que visam derrubar sistemas ou roubar dados silenciosamente:\n\n• DDoS (Negação de Serviço Distribuída): Imagine uma loja pequena que, de repente, é invadida por mil pessoas que não querem comprar nada, apenas ficar paradas na frente do balcão. Clientes reais não conseguem entrar e a loja para de funcionar. No digital, computadores zumbis inundam um site de acessos até ele cair.\n\n• Man-in-the-Middle (MitM): É o ataque do 'homem no meio'. Imagine que você envia uma carta e o carteiro a abre, lê o conteúdo (ou até muda o que está escrito) e a sela novamente antes de entregar. Isso acontece muito em redes Wi-Fi públicas sem proteção.\n\n• SQL Injection: É como se você desse um formulário de cadastro para um funcionário, mas em vez de escrever seu nome no campo 'Nome', você escrevesse uma ordem: 'Apague todos os arquivos do armário'. Se o sistema não for bem programado, ele executará essa ordem por engano.",
          tip: "Utilizar HTTPS e evitar Wi-Fi público são as melhores defesas contra o ataque de 'homem no meio' (MitM)."
        }
      ]
    },
    {
      id: "usuarios",
      title: "3. Boas Práticas para Usuários",
      content: "Você é a primeira linha de defesa da sua vida digital.",
      subSections: [
        {
          title: "Senhas e Gerenciadores",
          text: "Uma senha forte deve ter pelo menos 12 caracteres, misturando maiúsculas, minúsculas, números e símbolos. Como é impossível decorar dezenas dessas, utilize Gerenciadores de Senhas (como Bitwarden ou 1Password). Eles criam e guardam tudo para você."
        },
        {
          title: "Autenticação Multifator (MFA)",
          text: "A senha sozinha morreu. Ative o MFA (ou 2FA) em tudo: e-mail, redes sociais e bancos. Preferencialmente use aplicativos de autenticação em vez de SMS.",
          alert: "Nunca compartilhe códigos de MFA recebidos por telefone ou mensagem."
        },
        {
          title: "Navegação e Redes",
          text: "Evite Wi-Fi público para operações sensíveis. Se precisar usar, utilize uma VPN de confiança. Verifique sempre se o site possui o cadeado (HTTPS) antes de inserir dados."
        }
      ]
    },
    {
      id: "empresas",
      title: "4. Boas Práticas para Empresas",
      content: "Segurança corporativa é uma questão de governança e gestão de riscos.",
      subSections: [
        {
          title: "Políticas de Segurança",
          text: "Crie uma Política de Segurança da Informação (PSI) clara. Ela deve definir o que é permitido e o que é proibido, além das responsabilidades de cada colaborador."
        },
        {
          title: "Controle de Acessos",
          text: "Siga o 'Princípio do Menor Privilégio'. O usuário só deve ter acesso ao que ele realmente precisa para trabalhar. Se ele mudar de cargo, os acessos devem ser revistos imediatamente."
        },
        {
          title: "Backup e Recuperação",
          text: "Use a regra 3-2-1: 3 cópias dos dados, em 2 mídias diferentes, com 1 delas fora do ambiente físico da empresa (nuvem). Teste o processo de recuperação periodicamente.",
          tip: "Um backup que nunca foi testado não é um backup, é uma esperança."
        },
        {
          title: "LGPD e Conformidade",
          text: "A Lei Geral de Proteção de Dados exige que empresas cuidem dos dados de terceiros. Vazamentos geram multas pesadas e danos irreparáveis à marca."
        }
      ]
    },
    {
      id: "desenvolvedores",
      title: "5. Boas Práticas para Desenvolvedores",
      content: "Segurança começa na primeira linha de código, não no firewall.",
      subSections: [
        {
          title: "Secure by Design",
          text: "Segurança não é um 'puxadinho' feito no final do projeto. Ela deve ser pensada desde o desenho da arquitetura."
        },
        {
          title: "OWASP Top 10",
          text: "Conheça os riscos principais: Injeção de código (SQLi), Falha de Autenticação, Exposição de Dados Sensíveis e Broken Access Control. Estes são os alvos mais comuns."
        },
        {
          title: "Gestão de Segredos",
          text: "NUNCA suba chaves de API ou senhas de banco de dados no Git. Use variáveis de ambiente e cofres de segredos (Secrets Management).",
          alert: "Mesmo em repositórios privados, segredos expostos no histórico do Git são um risco enorme."
        },
        {
          title: "Segurança em APIs",
          text: "Implemente Rate Limiting para evitar abusos e use tokens de autenticação robustos (JWT com expiração curta, por exemplo)."
        }
      ]
    },
    {
      id: "ambientes",
      title: "6. Dispositivos e Ambientes",
      content: "Onde quer que o dado esteja, ele deve estar seguro.",
      subSections: [
        {
          title: "Desktop e Notebooks",
          text: "Criptografia de disco (BitLocker/FileVault) é obrigatória. Mantenha o sistema operacional e antivírus sempre atualizados."
        },
        {
          title: "Mobile (Smartphones)",
          text: "Use biometria e senhas complexas. Evite instalar aplicativos fora das lojas oficiais. Cuidado com as permissões que você concede aos apps."
        },
        {
          title: "Trabalho Remoto",
          text: "Home office exige redes Wi-Fi domésticas protegidas e, idealmente, o uso de equipamentos fornecidos pela empresa para separar vida pessoal de profissional."
        }
      ]
    },
    {
      id: "incidentes",
      title: "7. Incidentes de Segurança",
      content: "A questão não é 'se' você será atacado, mas 'quando'.",
      subSections: [
        {
          title: "Identificação",
          text: "Lentidão extrema, arquivos com extensões estranhas, contas bloqueadas ou logs de login em horários suspeitos são sinais de alerta."
        },
        {
          title: "Plano de Resposta",
          text: "Contenção (isolar o sistema infectado), Erradicação (remover a ameaça) e Recuperação (restaurar backups). Mantenha a calma."
        },
        {
          title: "Comunicação",
          text: "Se houver vazamento de dados pessoais, a ANPD e os titulares devem ser informados conforme manda a LGPD. Transparência mitiga danos à reputação.",
          alert: "Tentar esconder um vazamento geralmente piora a crise quando ele vier à tona."
        }
      ]
    },
    {
      id: "cultura",
      title: "8. Cultura de Segurança",
      content: "Cibersegurança é 80% comportamento e 20% tecnologia.",
      subSections: [
        {
          title: "Segurança como Processo",
          text: "Não é uma meta que você atinge e esquece. É uma jornada contínua de melhoria e vigilância."
        },
        {
          title: "Mentalidade Preventiva",
          text: "Ensine as pessoas a 'parar e pensar' antes de clicar. Promova a cultura de reporte de incidentes sem punição imediata, incentivando a colaboração."
        },
        {
          title: "Security Champions",
          text: "Identifique pessoas interessadas em segurança dentro de cada departamento para serem multiplicadores da cultura."
        }
      ]
    },
    {
      id: "checklists",
      title: "9. Checklist Prático",
      content: "Use estas listas para verificar sua postura de segurança hoje.",
      subSections: [
        {
          title: "Para Usuários",
          text: "• MFA ativo em e-mail e bancos?\n• Uso gerenciador de senhas?\n• Sistemas atualizados?\n• Backup de fotos e documentos ok?"
        },
        {
          title: "Para Empresas",
          text: "• Política de senhas rigorosa?\n• Backup 3-2-1 testado?\n• Treinamento de phishing feito?\n• Inventário de ativos atualizado?"
        },
        {
          title: "Para Times de TI",
          text: "• Logs sendo monitorados?\n• Portas desnecessárias fechadas?\n• Varredura de vulnerabilidades frequente?\n• Acesso administrativo via MFA?"
        }
      ]
    },
    {
      id: "conclusao",
      title: "10. Conclusão",
      content: "Cibersegurança é sobre proteger pessoas e o futuro da sociedade digital.",
      subSections: [
        {
          title: "Aprendizados",
          text: "A simplicidade é amiga da segurança. Sistemas complexos demais são difíceis de proteger. O básico bem feito (senhas, atualizações, backups) resolve 90% dos problemas."
        },
        {
          title: "Tendências",
          text: "A ascensão da computação quântica forçará novas formas de criptografia. A IA será tanto a maior ameaça quanto a maior aliada na detecção de intrusos."
        },
        {
          title: "Mensagem Final",
          text: "Mantenha-se curioso, mantenha-se vigilante. O conhecimento é o seu melhor firewall.",
          tip: "Visite allananjos.dev.br para mais conteúdos e atualizações."
        }
      ]
    }
  ],
  glossary: [
    { term: "API", definition: "Application Programming Interface. Um conjunto de regras que permite que diferentes aplicativos se comuniquem entre si." },
    { term: "Brute Force", definition: "Ataque de Força Bruta. Técnica onde um invasor tenta repetidamente várias combinações de nomes de usuário e senhas até encontrar a correta." },
    { term: "Criptografia", definition: "O processo de transformar informações em um código ilegível para impedir o acesso não autorizado, sendo reversível apenas com uma chave específica." },
    { term: "DDoS", definition: "Distributed Denial of Service (Negação de Serviço Distribuída). Um ataque que tenta sobrecarregar um servidor ou rede com tráfego excessivo para torná-lo indisponível." },
    { term: "Deepfake", definition: "Mídia sintética que usa inteligência artificial para sobrepor rostos ou vozes em vídeos ou áudios, criando conteúdos falsos extremamente realistas." },
    { term: "Engenharia Social", definition: "Técnica de manipulação psicológica utilizada para enganar pessoas e obter informações confidenciais ou acesso a sistemas." },
    { term: "Firewall", definition: "Barreira de segurança que monitora e controla o tráfego de rede com base em regras de segurança predefinidas." },
    { term: "HTTPS", definition: "Versão segura do protocolo HTTP usado para transferir dados entre um navegador e um site, protegendo as informações através de criptografia." },
    { term: "LGPD", definition: "Lei Geral de Proteção de Dados Pessoais. Legislação brasileira que regula o tratamento de dados pessoais por pessoas e empresas." },
    { term: "Malware", definition: "Abreviação de 'Malicious Software'. Qualquer software desenvolvido intencionalmente para causar danos, roubar dados ou obter acesso não autorizado." },
    { term: "MFA", definition: "Multi-Factor Authentication (Autenticação Multifator). Método de segurança que exige dois ou mais métodos de verificação para conceder acesso a uma conta." },
    { term: "MitM", definition: "Man-in-the-Middle (Homem no Meio). Tipo de ataque onde o invasor intercepta e, às vezes, altera a comunicação entre duas partes sem que elas saibam." },
    { term: "OWASP Top 10", definition: "Um documento de conscientização padrão para desenvolvedores e segurança de aplicativos web, listando os 10 riscos de segurança mais críticos." },
    { term: "Phishing", definition: "Uma forma de ataque digital que usa e-mails, mensagens ou sites falsos para enganar as vítimas e roubar dados sensíveis." },
    { term: "Ransomware", definition: "Tipo de malware que criptografa os arquivos da vítima e exige o pagamento de um resgate (normalmente em criptomoedas) para liberá-los." },
    { term: "Secure by Design", definition: "Abordagem de desenvolvimento de software onde a segurança é integrada em todas as fases do projeto, desde a concepção até a implementação." },
    { term: "SQL Injection", definition: "Tipo de ataque onde um invasor insere comandos SQL maliciosos em campos de entrada de formulários para manipular ou roubar dados do banco de dados." },
    { term: "VPN", definition: "Virtual Private Network (Rede Privada Virtual). Serviço que cria uma conexão segura e criptografada entre seu dispositivo e a internet." }
  ]
};
