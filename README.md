# Sushi Japa — site do restaurante

Site do Sushi Japa, em Irecê-BA. É uma página só, feita com HTML, CSS e JavaScript.

O endereço atual no Render é: https://sushi-japa-site.onrender.com

## Como ver o site no seu computador

1. Abra a pasta do projeto.
2. No terminal, rode:

```bash
python3 -m http.server 8000
```

3. Abra no navegador: http://localhost:8000

O servidor Python (`app.py`) continua no projeto. Ele só entrega os arquivos da página. Não precisa apagar.

## O que mudou neste site

- As fotos ficaram bem mais leves (WebP) e só carregam quando a pessoa chega perto delas.
- A seção da cozinha mostra pratos maiores, com nome e legenda.
- Entrou a seção **Destaques**, com o botão **Ver cardápio completo**.
- O contato ganhou o link **Como chegar** no Google Maps.
- Há um botão verde de WhatsApp fixo no canto da tela.
- O link do site, quando compartilhado no WhatsApp, pode mostrar título, texto e foto.
- O carrossel da cozinha não clona mais os cards e não dá aquele salto estranho.

## Como trocar uma foto

Leia o arquivo `img/LEIA-ME.txt`.

Resumo: salve a foto nova com o **mesmo nome** do arquivo antigo, de preferência em WebP. Não use espaço no nome.

## Endereço e horário

O site ainda diz só **Irecê, Bahia** e **Aberto todos os dias — almoço e jantar**.

Quando você tiver o endereço completo e os horários certos:

1. Abra o arquivo `index.html`.
2. Procure o comentário que começa com `TODO Kauan`.
3. Troque os textos de localização e horário.
4. Não invente rua, número ou hora. Use só o que o restaurante confirmar.

O link **Como chegar** já busca “Sushi Japa Irecê Bahia” no Google Maps. Se você tiver o link exato do restaurante no Maps, pode colar esse link no lugar.

## Publicar como site estático no Render (recomendado)

Hoje o site está como **Web Service**. No plano grátis, esse tipo de serviço hiberna: a primeira visita pode demorar vários segundos.

Como a página é só arquivo pronto, ela pode ir para um **Static Site**. Esse tipo não hiberna e continua grátis.

**Não apague o serviço antigo agora.** Primeiro publique o novo, teste, e só depois suspenda o antigo.

### Passo a passo

1. Envie este projeto para o GitHub, se ainda não estiver lá.
2. Entre em https://dashboard.render.com
3. Clique em **New** e depois em **Static Site**.
4. Conecte o mesmo repositório do Sushi Japa.
5. Preencha:
   - **Name:** por exemplo `sushi-japa-site`
   - **Branch:** a mesma branch que você usa hoje (em geral `main`)
   - **Build Command:** deixe vazio. Se o Render obrigar, use `echo site pronto`
   - **Publish Directory:** `.`  
     (o ponto significa: a pasta principal, onde está o `index.html`)
6. Se o Render tentar instalar Python por causa do arquivo `requirements.txt`, abra **Environment** e crie a variável:
   - **Key:** `SKIP_INSTALL_DEPS`
   - **Value:** `true`
7. Clique em **Deploy Static Site** (ou no botão de criar).
8. Espere terminar e abra o endereço novo, algo como `https://sushi-japa-site.onrender.com`
9. Confira no celular:
   - as fotos
   - o botão de delivery
   - o WhatsApp
   - o link Como chegar
10. As tags `og:url` e `og:image` já apontam para `https://sushi-japa-site.onrender.com`. Se o endereço mudar de novo, atualize essas tags.
11. Troque o link antigo no Instagram, no WhatsApp e no Google.
12. Só depois que o site novo estiver certo, vá no serviço antigo (**Web Service**) → **Settings** → **Suspend**.
13. Apague o serviço antigo só quando tiver certeza. Essa exclusão não pode ser desfeita.

O site estático ganha um endereço novo. Por isso é importante divulgar o link novo.

### O serviço Python antigo

O arquivo `app.py` continua funcionando. Se o Web Service antigo ainda estiver no ar, ele segue entregando o site como antes. Nada disso foi removido.

## Contatos que o site já usa

- WhatsApp: (74) 99959-7222
- Instagram: @sushijapairece
- Delivery: https://instadelivery.com.br/sushijapa
