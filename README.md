# GILGAMESH Photography — Estúdio digital

Aplicação full-stack em português, com página pública, painel administrativo e pedidos de orçamento persistentes. O retrato de Gilgamesh já está incluído em `public/portrait.webp`. A partir da v1.2, o front-end público é React + Framer Motion (pasta `src/`), recriando os efeitos editoriais da prévia original (nome gigante com paralaxe, splash de abertura, cursor de tinta). O back-end (`server.mjs`, `api/`, `lib/`) continua em Node puro, sem framework, e não muda com essa migração. O painel administrativo (`public/admin.*`) continua vanilla JS, sem necessidade de efeitos editoriais.

## 1. Executar localmente (Linux, macOS ou Windows)

Requisito: Node.js 22.13 ou posterior da série 22. O módulo SQLite nativo pode emitir um aviso experimental. O back-end não tem dependências npm externas; o front-end React usa `react`, `react-dom`, `motion` e `lucide-react`, com Vite como build tool.

```bash
npm install     # baixa react/vite/framer-motion (só precisa rodar 1x, ou quando o package.json mudar)
npm run setup   # cadastra a senha do admin (só roda 1x; recusa se o .env já existir)
npm run build   # gera o front-end em dist/
npm start       # serve dist/ + API em http://localhost:3000
```

Defina uma senha longa e exclusiva quando solicitada pelo `setup`. O arquivo `.env` é criado com um hash da senha e um segredo aleatório de sessão. Guarde-o em segurança; não o envie por e-mail, nem faça commit no Git.

- Site: http://localhost:3000
- Painel: http://localhost:3000/admin

**Desenvolvendo o front-end com recarregamento automático:** rode `npm run dev:api` num terminal (API na porta 3000) e `npm run dev` em outro (Vite na porta 5173, com proxy de `/api` para a 3000). Edite os arquivos em `src/` e veja o resultado em http://localhost:5173 na hora. Isso não precisa de `npm run build` — o build só é necessário para `npm start` (produção local) e para o deploy.

O banco `data/gilgamesh.sqlite` é criado automaticamente. A aplicação escuta apenas no computador local por padrão. Não exponha o servidor local diretamente à internet. Os dados permanecem no banco depois de fechar o navegador ou reiniciar o servidor.

## 2. Operar o estúdio

O contato inicial é **+54 9 11 3791-0139**, exclusivo para mensagens pelo WhatsApp (`https://wa.me/5491137910139`). O e-mail fica em branco e oculto até ser configurado. O formulário solicita o WhatsApp internacional do cliente. A conta WhatsApp precisa estar ativa para receber mensagens.

Em **Publicações**, use Nova publicação, envie a imagem, salve como rascunho e confira a prévia. Clique em Publicar para exibir no site ou Despublicar para retirar sem excluir. Busque por título ou coleção e filtre por situação.

1. Acesse `/admin` com sua senha.
2. Em **Site e contatos**, configure WhatsApp com DDI/DDD, e-mail profissional, Instagram, região atendida e textos. Esses contatos aparecem no site imediatamente quando salvos.
3. Em **Publicações**, envie as suas próprias fotos. Defina título, categoria, descrição, texto alternativo, ordem e publicação. Rascunhos são privados. A imagem é comprimida no navegador para até 1600 px, preservando o original no seu dispositivo.
4. Em **Serviços**, adicione, edite, oculte ou exclua modalidades. As quatro modalidades iniciais são sugestões editáveis, não alegações sobre experiência anterior. Preços e condições são opcionais.
5. Em **Orçamentos**, consulte solicitações reais, pesquise, filtre, altere status, registre notas internas, responda pelo WhatsApp/e-mail e exporte CSV. O cliente recebe um protocolo somente após a gravação bem-sucedida. A confirmação no site não confirma uma reserva ou pagamento.
6. O painel exibe contagens calculadas a partir dos dados armazenados, não números de demonstração. Atualize a página para consultar pedidos novos.

## 3. Publicação na Vercel

A aplicação está preparada para utilizar um banco PostgreSQL persistente do Supabase via REST quando hospedada na Vercel. O SQLite local **não é usado no ambiente serverless**, pois o sistema de arquivos da Vercel não é armazenamento persistente.

A publicação ainda não foi executada nem validada no ambiente remoto. Faça primeiro um deploy de preview e teste antes de tornar o site comercialmente disponível. Confirme que os planos contratados de Vercel e Supabase permitem o uso comercial e que seus limites atendem ao seu volume de fotos e pedidos; não é necessário contratar um plano automaticamente para testar localmente.

### Banco remoto

- Crie ou selecione um projeto no Supabase.
- Execute `supabase.sql` no SQL Editor. A tabela tem RLS habilitado e não é acessível pelos papéis `anon` ou `authenticated`.
- No projeto Vercel, configure as variáveis a seguir em Settings → Environment Variables, nos ambientes Preview e Production. Não coloque nenhum segredo na pasta `public` nem em mensagens.

| Variável | Valor |
|---|---|
| `SUPABASE_URL` | URL do projeto Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Chave de serviço do Supabase, somente no servidor |
| `ADMIN_PASSWORD_HASH` | Hash gerado pelo comando de setup (no `.env` local) |
| `SESSION_SECRET` | Segredo de sessão gerado no `.env` local |

A infraestrutura usa o preset Vite (`vite build` gera `dist/`, já configurado em `vercel.json`) para o front-end público e `api/index.mjs` para funções serverless Node — a Vercel instala as dependências (`react`, `motion`, etc.) e roda o build automaticamente a cada deploy. O painel admin e os demais arquivos estáticos (`public/admin.*`, `portrait.webp`, `privacidade.html`) são copiados como estão para dentro de `dist/` pelo próprio Vite. As variáveis do banco precisam estar configuradas antes de testar o formulário e o painel. Não versionar `.env`.

### Deploy

Com a CLI Vercel instalada e autenticada na sua própria conta, na pasta deste projeto:

```bash
npx vercel
```

Vincule a um projeto novo chamado `gilgamesh-photography`. A Vercel deve detectar o preset Vite automaticamente (build `vite build`, saída `dist`), já configurado em `vercel.json` — não é mais preciso selecionar "Other" manualmente. Depois de cadastrar as variáveis acima, faça um novo deploy de prévia com `npx vercel`. Confirme que o site, o login, o salvamento, a galeria e os orçamentos funcionam no endereço gerado. Só então use:

```bash
npx vercel --prod
```

O painel ficará em `/admin` do domínio gerado. Um domínio personalizado pode ser conectado nas configurações da Vercel. A base remota inicia vazia e recebe as modalidades sugeridas automaticamente; ela é independente da base SQLite local. As alterações do painel remoto não exigem um novo deploy.

### Avisos por e-mail (opcional)

Pedidos são armazenados mesmo sem notificações externas. Para receber um aviso de novo pedido, configure `RESEND_API_KEY`, `NOTIFY_FROM` (remetente autorizado no Resend) e `NOTIFY_TO` (e-mail de destino). O aviso contém o protocolo, não os dados pessoais do cliente. O envio só é tentado depois de salvar o pedido; uma falha de notificação não cancela o orçamento. O envio real depende da conta e da autenticação de domínio do serviço. Não foi testado com credenciais reais.

## 4. Segurança e operação

- Login no servidor com hash scrypt e cookie HTTP-only, SameSite Strict, Secure no ambiente Vercel; sessão de 8 horas.
- Rotas administrativas exigem sessão. Operações de escrita exigem origem do próprio site. Há limitação básica de tentativas de login e pedidos por IP, validação de dados e armadilha de formulário contra bots. A limitação não é uma garantia contra ataques distribuídos ou concorrência em várias instâncias.
- As chaves de banco e senha jamais devem ficar no navegador. Faça backups periódicos da base. Para SQLite, pare o servidor antes de copiar a pasta `data/`; para Supabase, configure e verifique os backups disponíveis no plano contratado.
- O armazenamento de fotos em JSON serve a um portfólio de porte pequeno. Para centenas de fotografias, migrar mídia para armazenamento de objetos, com paginação, miniaturas e CDN. A aplicação carrega a coleção publicada em uma resposta; isso deve ser otimizado antes de escalar.
- Rotacione o `SESSION_SECRET` se houver suspeita de comprometimento ou necessidade de invalidar sessões. Para trocar senha, gere novo hash e atualize o ambiente privado. Não há recuperação automática de senha nem múltiplas contas administrativas.
- Antes de abrir o site comercialmente, revise a política de privacidade (identificação do responsável, contato, retenção e fornecedores), confirme a base legal de tratamento dos dados e inclua apenas imagens autorizadas. Não há pagamentos, contratos eletrônicos ou calendário de disponibilidade integrados nesta versão.
- Não há teste de penetração ou auditoria externa de segurança. O teste de integração local verifica autenticação e operações de dados, mas a execução remota e a inspeção visual automatizada ainda precisam ser validadas.
# GILGAMESH-Photography
# GILGAMESH-Photography
