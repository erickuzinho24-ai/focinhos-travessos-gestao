# Focinhos Travessos — Gestão Pet (base inicial)

Aplicação web responsiva para evoluir o protótipo para um sistema online. Esta entrega é um **starter de desenvolvimento**, não um sistema pronto para receber clientes.

## O que está incluído
- Interface responsiva para painel, agenda, animais e limites de hotel/creche.
- Conexão preparada para Supabase.
- Estrutura SQL inicial para perfis, animais, agendamentos, hospedagens, pacotes, usos de pacotes e pagamentos.
- Configurações de negócio documentadas: hotel 5 cães simultâneos; creche 3 cães/dia; 2 usuários de equipe; WhatsApp Business 32 99961-6388.

## Requisitos
- Node.js 20+
- Conta Supabase
- Conta de hospedagem (por exemplo, Vercel)

## Rodar localmente
1. Instale Node.js.
2. Descompacte o projeto e abra a pasta no terminal.
3. Execute `npm install`.
4. Copie `.env.example` para `.env.local`.
5. Crie um projeto Supabase e preencha URL e chave pública no `.env.local`.
6. No Supabase, abra SQL Editor e execute `supabase/schema.sql`.
7. Execute `npm run dev` e abra `http://localhost:3000`.

## Atenção: segurança antes de uso real
O SQL contém políticas permissivas de exemplo para acelerar o ambiente de desenvolvimento. **Não publique com essas políticas.** Antes de cadastrar clientes reais, implementar políticas RLS por papel e garantir que cada tutor só veja seus próprios animais, reservas, pacotes e pagamentos. Criar usuários e atribuir papéis pelo backend administrativo seguro; nunca colocar chave `service_role` no navegador.

## O que ainda precisa ser concluído
- Login, recuperação de senha e gestão segura de papéis.
- Portal do tutor com isolamento de dados por usuário.
- Validação transacional de capacidade (hotel 5 simultâneos; creche 3 por dia) e conflitos de agenda.
- Aprovação de reservas e cancelamentos.
- Controle real de créditos e vencimentos de pacotes.
- Financeiro completo e relatórios.
- Integração oficial WhatsApp Business Platform, templates aprovados e consentimento dos clientes.
- Testes, backup, monitoramento e publicação.

## WhatsApp
Número de referência: `32 99961-6388`. A integração não está ativa neste código. É necessário configurar a Meta WhatsApp Business Platform e verificar a elegibilidade para coexistência com o aplicativo WhatsApp Business. Não compartilhe senhas, tokens ou códigos de verificação no chat.
