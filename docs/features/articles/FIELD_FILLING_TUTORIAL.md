# Tutorial de Preenchimento dos Campos de Artigo

Este tutorial mostra como preencher corretamente cada campo de um artigo no Sanity Studio.

O exemplo base e o artigo em destaque publicado:

```text
Titulo: ENTRE O REGISTRO E O RECONHECIMENTO: COLONIALIDADE DO SER E O DIREITO AO NOME NA SOCIEDADE BRASILEIRA
Publicado em: 20/04/2026, 09:00
Destaque: marcado
```

Use este documento como checklist antes de publicar ou revisar um artigo.

## Passo a Passo

1. Acesse o Studio em `/studio`.
2. No menu lateral, clique em **Artigo**.
3. Clique em **Novo artigo** ou abra um artigo existente.
4. Preencha os campos na ordem abaixo.
5. Revise os campos obrigatorios, principalmente titulo, slug, temas, publicacao, SEO, autoria, abertura e secoes.
6. Clique em **Publicar** somente depois da revisao final.

## Identidade do Artigo

### Titulo

Descricao: titulo principal do artigo. Deve ser claro, especifico e ter entre 12 e 140 caracteres.

Exemplo:

```text
ENTRE O REGISTRO E O RECONHECIMENTO: COLONIALIDADE DO SER E O DIREITO AO NOME NA SOCIEDADE BRASILEIRA
```

### Slug

Descricao: endereco do artigo no site. Gere a partir do titulo e revise para ficar legivel, sem acentos, sem espacos e sem caracteres especiais.

Exemplo:

```text
entre-registro-e-reconhecimento-colonialidade-direito-ao-nome
```

### CID

Descricao: identificador tecnico estavel do conteudo. O Studio gera automaticamente; nao preencha manualmente.

Exemplo:

```text
cidv1-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## Taxonomia

### Temas

Descricao: assuntos principais do artigo. O site exige pelo menos um tema e aceita ate 6.

Exemplo:

```text
Direito ao Nome
Colonialidade do ser
Identidade etnico-racial
Direito de familia e registros publicos
```

Orientacao: use nomes consistentes entre artigos. Evite criar variacoes desnecessarias, como `Direito de Família`, `Familia` e `Família e Sucessões` para o mesmo assunto.

## Publicacao

### Publicado em

Descricao: data e horario usados para ordenar os artigos no site. Para publicar imediatamente, use a data real de publicacao.

Exemplo:

```text
20/04/2026, 09:00
```

### Publicacao original

Descricao: origem editorial do artigo. Use quando o texto veio de revista, evento, publicacao academica, entrevista ou outro canal. Se for exclusivo do site, use `Blog`.

Exemplo:

```text
Artigo editorial academico
```

### Publicacao > Titulo

Descricao: titulo da publicacao externa quando houver link para a fonte original.

Exemplo:

```text
Nathalia Valadares Advocacia
```

### Publicacao > Link

Descricao: URL completa da publicacao externa. Preencha somente quando houver um link publico e confiavel.

Exemplo:

```text
https://nathaliavaladares.com.br/artigos/entre-registro-e-reconhecimento-colonialidade-direito-ao-nome
```

### Edicao

Descricao: edicao da revista, serie ou publicacao original. Campo opcional.

Exemplo:

```text
Edicao 74.1
```

### Volume

Descricao: volume da publicacao original. Campo opcional.

Exemplo:

```text
Vol. 1
```

### Paginas

Descricao: intervalo de paginas da publicacao original. Campo opcional.

Exemplo:

```text
1-6
```

## SEO

### Resumo

Descricao: chamada curta exibida nos cards, na busca e em previsualizacoes. Deve ter entre 60 e 260 caracteres.

Exemplo:

```text
Analise sobre o direito ao nome no Brasil e como praticas institucionais reproduzem padroes de apagamento identitario em escolhas de matriz africana.
```

Orientacao: escreva uma sintese do artigo, nao uma introducao longa. O resumo precisa funcionar sozinho em um card.

### Destaque

Descricao: controla se o artigo aparece no carrossel de destaque da pagina `/artigos`.

Exemplo:

```text
Marcado
```

Orientacao: marque apenas artigos que devem receber prioridade visual. Muitos artigos marcados como destaque competem pelo mesmo espaco.

## Hero

### Imagem de capa

Descricao: imagem principal do artigo. Campo opcional.

Exemplo:

```text
Sem imagem de capa
```

Orientacao: use imagem quando ela realmente melhorar a apresentacao do artigo. Para artigo academico ou editorial, o modo sem imagem pode funcionar melhor.

### Texto alternativo da capa

Descricao: texto usado por leitores de tela e acessibilidade. Obrigatorio quando houver imagem.

Exemplo:

```text
Retrato editorial relacionado ao direito ao nome e identidade.
```

Orientacao: descreva o que aparece na imagem. Nao use frases genericas como `imagem do artigo`.

### Modo de exibicao

Descricao: define a apresentacao visual do topo do artigo.

Exemplo:

```text
Cabecalho editorial
```

Opcoes:

- `Cabecalho editorial`: recomendado para artigos academicos, juridicos ou sem imagem.
- `Capa`: use quando a imagem for parte importante da leitura.
- `Minimal`: use para textos mais curtos ou simples.

## Autoria

### Autor > Nome

Descricao: nome da pessoa que assina o artigo como autora principal.

Exemplo:

```text
Nathalia de Campos Valadares
```

### Autor > Descricao editorial

Descricao: mini bio exibida no artigo. Deve explicar a autoridade editorial da autora.

Exemplo:

```text
Mestra cum laude em Direito Privado. Pos-Graduada em Direito Civil. Autora do livro Familias Coparentais. Professora. Advogada Especialista em Direito de Familia, Sucessoes e Infancia e Juventude.
```

### Coautores

Descricao: lista de pessoas que tambem assinam o artigo. Use somente quando houver coautoria real. O limite e de 4 coautores.

Exemplo:

```text
Nome: Isadora de Oliveira Costa e Silva
Descricao editorial: Mestranda em Direito pelo Programa de Pos-Graduacao da Pontificia Universidade Catolica de Minas Gerais na linha Teorias do Direito e da Justica. Advogada.
```

## Abertura

### Kicker

Descricao: linha curta acima do titulo. Serve para contextualizar o formato, tema ou editoria.

Exemplo:

```text
Editorial academico
```

### Subtitulo

Descricao: complemento do titulo. Deve explicar o recorte do artigo sem repetir o titulo.

Exemplo:

```text
Colonialidade do ser e o direito ao nome na sociedade brasileira em uma leitura juridico-social.
```

### Resumo academico

Descricao: resumo mais detalhado do conteudo. Obrigatorio e indicado para artigos juridicos, academicos ou analiticos.

Exemplo:

```text
Uma das preocupacoes primarias de todas as familias quando se espera uma nova crianca e como este novo ser ira se chamar. O nome e um marco identitario importante e atua como mediador entre o individuo e as estruturas sociais.
```

Orientacao: explique objeto, contexto e tese central. Evite transformar este campo no texto completo do artigo.

### Nota de titulo

Descricao: observacao editorial vinculada ao titulo. Obrigatoria no schema atual.

Exemplo:

```text
Texto estruturado em formato editorial-academico com autoria expandida, secoes numeradas, notas e referencias.
```

### Itens de sumario

Descricao: lista de 2 a 6 itens que antecipa a estrutura do artigo.

Exemplo:

```text
1. O DIREITO AO NOME.
2. ESTUDOS DE CASOS EM MINAS GERAIS - PIIE E TUMI.
3. A ESTRUTURA DA IDENTIDADE FAMILIAR NO BRASIL COLONIAL.
4. COLONIALIDADE DO SER E A IDENTIFICACAO DO NEGRO NA SOCIEDADE MODERNA.
5. CONSIDERACOES FINAIS.
```

Orientacao: os itens devem refletir as secoes reais do texto.

### Lead

Descricao: paragrafo inicial de abertura. Obrigatorio e exibido como entrada editorial do artigo.

Exemplo:

```text
A centralidade do nome na formacao da identidade revela-se especialmente evidente em contextos marcados por assimetrias historicas de poder, nos quais os mecanismos de nomeacao participam da producao social das diferencas.
```

## Secoes

Cada artigo precisa ter pelo menos uma secao. Use uma secao para cada bloco tematico relevante do texto.

### Secoes > ID

Descricao: identificador curto da secao. Use letras minusculas, numeros e hifens.

Exemplo:

```text
sec-1
```

### Secoes > Numero

Descricao: numero exibido para organizar a leitura.

Exemplo:

```text
1
```

### Secoes > Titulo

Descricao: titulo da secao. Deve corresponder ao intertitulo do artigo.

Exemplo:

```text
O DIREITO AO NOME
```

### Secoes > Conteudo

Descricao: blocos que formam o corpo da secao. Use o tipo adequado para cada trecho.

Exemplo:

```text
Bloco de texto com os paragrafos introdutorios da secao.
```

## Blocos de Conteudo

### Bloco de texto > Conteudo

Descricao: texto corrido do artigo. Aceita paragrafo, titulo 2, titulo 3, citacao, negrito, italico e links.

Exemplo:

```text
No ordenamento juridico brasileiro, o nome recebe especial protecao na Constituicao de 1988 por meio dos principios da dignidade da pessoa humana.
```

Orientacao: cole os paragrafos aqui. Nao repita o titulo da secao dentro do conteudo.

### Pull quote > Citacao

Descricao: frase destacada no meio do artigo. Use para uma passagem curta e forte.

Exemplo:

```text
O nome atua como mediador entre o individuo e as estruturas sociais.
```

### Pull quote > Atribuicao

Descricao: autoria ou origem da citacao destacada. Campo opcional.

Exemplo:

```text
Nathalia de Campos Valadares
```

### Trecho legal > Fonte

Descricao: lei, decisao, codigo ou documento juridico de onde o trecho foi retirado.

Exemplo:

```text
Lei de Registros Publicos - Lei n. 6.015/1973
```

### Trecho legal > Citacao

Descricao: artigo, paragrafo, inciso ou referencia curta do trecho legal. Campo opcional.

Exemplo:

```text
Art. 55, § 1º
```

### Trecho legal > Trecho

Descricao: texto legal, ementa ou transcricao juridica.

Exemplo:

```text
O oficial de registro civil nao registrara prenomes suscetiveis de expor ao ridiculo os seus portadores.
```

### Callout > Tom

Descricao: tipo de chamada visual no texto.

Exemplo:

```text
Nota
```

Opcoes:

- `Nota`: informacao complementar.
- `Atencao`: alerta ou ponto sensivel.

### Callout > Titulo

Descricao: titulo curto do aviso. Campo opcional.

Exemplo:

```text
Ponto de atencao
```

### Callout > Conteudo

Descricao: texto do aviso ou nota editorial.

Exemplo:

```text
Confirme se a fonte citada esta atualizada antes de publicar o artigo.
```

## Notas

Use notas quando houver nota de rodape real no artigo.

### Notas > Identificador

Descricao: numero ou codigo da nota.

Exemplo:

```text
1
```

### Notas > Conteudo

Descricao: texto completo da nota.

Exemplo:

```text
Este trabalho foi realizado com apoio da Coordenacao de Aperfeicoamento de Pessoal de Nivel Superior - Brasil (CAPES) - Codigo de Financiamento 001.
```

## Referencias

Use referencias para fontes, leis, decisoes, livros, artigos, noticias e links citados.

### Referencias > Rotulo

Descricao: codigo opcional para organizar a lista de referencias.

Exemplo:

```text
REF-01
```

### Referencias > Texto

Descricao: referencia completa, preferencialmente com autor, titulo, veiculo, ano, URL e data de acesso quando for online.

Exemplo:

```text
BRASIL. Lei nº 6.015, de 31 de dezembro de 1973. Dispoe sobre os registros publicos, e da outras providencias. Brasilia, DF: Presidente da Republica. Disponivel em: https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm. Acesso em: 4 jan. 2026.
```

### Referencias > Matches > Padrao

Descricao: texto literal ou regex usado para localizar o trecho que deve virar link no artigo.

Exemplo:

```text
https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm
```

### Referencias > Matches > URL

Descricao: link de destino do trecho encontrado pelo padrao.

Exemplo:

```text
https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm
```

### Referencias > Matches > Usar regex

Descricao: marque somente quando o padrao for uma expressao regular. Para links simples, deixe desmarcado.

Exemplo:

```text
Desmarcado
```

## Checklist Final

Antes de publicar, confirme:

- o titulo esta completo e sem erro de digitacao;
- o slug foi gerado e revisado;
- ha pelo menos um tema;
- a data de publicacao esta correta;
- o resumo SEO tem entre 60 e 260 caracteres;
- o campo destaque esta correto;
- a imagem tem texto alternativo, se houver imagem;
- autor e coautores tem nome e descricao editorial;
- abertura tem resumo academico, nota de titulo, sumario e lead;
- ha pelo menos uma secao com conteudo;
- notas e referencias foram preenchidas quando existirem no texto;
- links externos usam URL completa com `https://`.
