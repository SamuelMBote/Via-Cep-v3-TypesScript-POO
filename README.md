# Consulta de CEP e endereços com TypeScript e POO

**[Acesse a demonstração online](https://via-cep-v3-types-script-poo-snowy.vercel.app/)** · [Repositório no GitHub](https://github.com/SamuelMBote/Via-Cep-v3-TypesScript-POO)

Aplicação web para consultar endereços brasileiros a partir de um CEP ou encontrar CEPs informando estado, cidade e logradouro. Os resultados são organizados em uma tabela interativa e salvos no navegador para consultas posteriores.

Este projeto faz parte do meu portfólio e foi desenvolvido para praticar **TypeScript e programação orientada a objetos na construção de uma aplicação sem framework de interface**. A proposta é trabalhar diretamente com o DOM e organizar as responsabilidades em classes, integrando APIs públicas, validação de dados e persistência local.

## Demonstração online

O projeto está publicado na **Vercel** e pode ser utilizado diretamente pelo navegador, sem instalação local:

[Abrir a aplicação](https://via-cep-v3-types-script-poo-snowy.vercel.app/)

Para explorar o código e executar a aplicação no seu computador, siga as instruções de execução local abaixo.

## Proposta e objetivos

A aplicação reúne dois caminhos de consulta em uma única interface: descobrir um endereço pelo CEP e pesquisar CEPs a partir de um endereço. A lista de resultados permanece disponível ao recarregar a página, permitindo reunir e consultar diferentes endereços durante o uso.

Do ponto de vista técnico, o projeto explora:

- Modelagem de dados com classes e interfaces TypeScript.
- Encapsulamento e herança para compartilhar comportamentos de elementos da interface e serviços.
- Separação entre controle da tela, comunicação HTTP e armazenamento local.
- Injeção de dependências pelo construtor do controlador e dos serviços.
- Consumo de APIs com `fetch`, `async` e `await`.
- Validação em tempo de execução de dados recebidos de fontes externas.
- Tratamento de erros e comunicação com o usuário.
- Controle de respostas assíncronas ao trocar rapidamente o estado selecionado.
- Estilização responsiva com Tailwind CSS e empacotamento com Vite.

## Funcionalidades

| Recurso | Comportamento |
| --- | --- |
| Busca por CEP | Consulta um endereço usando um CEP com ou sem hífen. |
| Busca por endereço | Consulta CEPs a partir da UF, do município e do logradouro. |
| Seleção de localidades | Carrega estados e municípios por meio da API do IBGE. |
| Tabela interativa | Exibe os resultados com pesquisa, ordenação e paginação fornecidas pelo DataTables. |
| Detalhes do endereço | O botão `+` abre um modal com informações adicionais do registro. |
| Exclusão individual | O botão `x` remove o endereço da tabela e da lista salva. |
| Persistência local | Mantém os endereços encontrados no `localStorage`. |
| Prevenção de duplicatas | Evita adicionar novamente um CEP que já esteja salvo. |
| Atualização da tabela | O botão **Atualizar** recarrega a lista a partir do armazenamento local. |
| Limpeza da lista | O botão **Limpar** remove todos os resultados e a lista de CEPs salva. |
| Validação dos formulários | Verifica os campos obrigatórios e o formato do CEP antes da busca. |
| Recuperação de dados locais | Descarta registros inválidos e recupera uma lista vazia quando o JSON salvo está corrompido. |

Se o carregamento de estados pelo IBGE falhar, a consulta por CEP e o acesso aos resultados salvos continuam disponíveis. As novas consultas ainda dependem da disponibilidade do ViaCEP e de conexão com a internet.

## Tecnologias utilizadas

| Tecnologia | Papel no projeto |
| --- | --- |
| TypeScript | Tipagem dos dados e implementação das classes, interfaces e regras da aplicação. |
| HTML5 | Estrutura da página, formulários e validação nativa. |
| Tailwind CSS | Estilização da interface e adaptação do layout a diferentes tamanhos de tela. |
| Vite | Servidor de desenvolvimento e geração do build de produção. |
| DataTables | Organização e interação com a tabela de resultados. |
| SweetAlert2 | Exibição de alertas e detalhes dos endereços em modais. |
| Fetch API | Requisições HTTP realizadas pelo navegador. |
| Web Storage API | Persistência dos dados no `localStorage`. |

As versões das dependências estão declaradas no [package.json](./package.json). O [package-lock.json](./package-lock.json) registra as versões resolvidas para instalação reproduzível com npm.

## Integrações

### ViaCEP

O serviço `ViaCepClientService` consulta os endereços e valida os resultados antes de salvá-los. Os componentes textuais da URL são codificados com `encodeURIComponent` na busca por endereço.

Rotas utilizadas, com os valores substituídos em tempo de execução:

```text
https://viacep.com.br/ws/{cep}/json/
https://viacep.com.br/ws/{uf}/{cidade}/{logradouro}/json/
```

### IBGE

O serviço `IBGEClientService` fornece as opções dos seletores de estado e município.

```text
https://servicodados.ibge.gov.br/api/v1/localidades/estados
https://servicodados.ibge.gov.br/api/v1/localidades/estados/{idUF}/municipios
```

As requisições são feitas diretamente pelo navegador. A aplicação não exige chave de API, arquivo `.env`, backend próprio ou banco de dados para funcionar.

## Como executar localmente

### 1. Pré-requisitos

- **Node.js 22.12 ou superior na linha 22**, ou uma versão posterior compatível com as dependências. O Vite instalado também declara suporte à linha Node.js 20 a partir da versão 20.19.
- **npm**, distribuído com o Node.js.
- **Git**, para clonar o repositório. Também é possível baixar o código em ZIP.
- Um navegador moderno com JavaScript e armazenamento local habilitados.
- Conexão com a internet para instalar as dependências e realizar novas consultas.

Confira as ferramentas instaladas:

```bash
node --version
npm --version
git --version
```

### 2. Obtenha o código

```bash
git clone https://github.com/SamuelMBote/Via-Cep-v3-TypesScript-POO.git
cd Via-Cep-v3-TypesScript-POO
```

Se você baixou o ZIP, extraia o conteúdo e abra um terminal na pasta que contém o arquivo `package.json`.

### 3. Instale as dependências

```bash
npm ci
```

Esse comando utiliza o `package-lock.json` para instalar as dependências nas versões registradas no repositório. Para adicionar ou atualizar dependências durante o desenvolvimento, utilize os comandos apropriados do npm, como `npm install`.

### 4. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Abra o endereço exibido no terminal. Por padrão, o Vite utiliza:

```text
http://localhost:5173
```

Se essa porta estiver ocupada, o servidor poderá selecionar outra. Use o endereço informado pelo terminal. As alterações nos arquivos são refletidas durante o desenvolvimento sem a necessidade de gerar um novo build manualmente.

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

> **Windows / PowerShell:** se aparecer uma mensagem informando que a execução de scripts está desabilitada para `npm.ps1`, utilize `npm.cmd` no lugar de `npm`. Exemplos: `npm.cmd ci` e `npm.cmd run dev`.

## Como utilizar

### Consultar um endereço pelo CEP

1. Selecione **Buscar por CEP**.
2. Informe um CEP no formato `01001000` ou `01001-000`.
3. Clique em **Buscar**.
4. Consulte o endereço retornado na tabela.
5. Utilize o botão `+` para visualizar os detalhes disponíveis.

Um CEP com formato válido ainda pode não existir na base consultada. Nesse caso, a aplicação apresenta um aviso e não salva a resposta como endereço.

### Encontrar CEPs pelo endereço

1. Selecione **Buscar por endereço**.
2. Escolha o estado e aguarde o carregamento dos municípios.
3. Escolha a cidade.
4. Informe o logradouro, por exemplo, `Avenida Paulista` em São Paulo/SP.
5. Clique em **Buscar** e consulte os resultados.

A quantidade de registros e as informações disponíveis dependem da resposta da API. Novas consultas acrescentam à lista os CEPs que ainda não estão salvos.

### Gerenciar os resultados

- Use os controles da tabela para pesquisar, ordenar e navegar entre as páginas.
- Clique em `+` para abrir os detalhes de um endereço.
- Clique em `x` para excluir um registro.
- Clique em **Atualizar** para sincronizar a tabela com a lista salva no navegador. Essa ação não realiza novas consultas às APIs.
- Clique em **Limpar** para apagar a lista de CEPs e os resultados exibidos.

## Build e visualização de produção

Gere os arquivos de produção:

```bash
npm run build
```

O comando executa a verificação de tipos com `tsc` e, em seguida, gera o build com Vite. Os arquivos resultantes ficam na pasta `dist/`.

Para verificar esse build localmente:

```bash
npm run preview
```

Abra a URL indicada no terminal, normalmente `http://localhost:4173`. O comando `preview` serve para conferir o resultado do build localmente; ele não publica o projeto na internet.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm ci` | Instala as dependências com base no arquivo de lock. |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Verifica os tipos e gera os arquivos de produção em `dist/`. |
| `npm run preview` | Disponibiliza localmente o build já gerado. |

## Organização do projeto

```text
.
├── public/                         # Arquivos públicos, como ícones
├── src/
│   ├── app/
│   │   ├── Controllers/
│   │   │   └── SearchFormController.ts
│   │   ├── Exceptions/             # Exceções da aplicação
│   │   ├── Interfaces/             # Tipos dos dados de localidades
│   │   ├── Services/
│   │   │   ├── APIClientService.ts
│   │   │   ├── IBGEClientService.ts
│   │   │   ├── LocalStorageService.ts
│   │   │   └── ViaCepClientService.ts
│   │   ├── Support/                # Modelo CEP e classes de apoio ao DOM
│   │   └── app.ts                  # Composição dos serviços e controlador
│   ├── assets/
│   ├── main.ts                     # Ponto de entrada da aplicação
│   └── style.css                   # Tailwind e estilos complementares
├── index.html                      # Estrutura da interface
├── package.json                    # Dependências e scripts
├── package-lock.json
├── tsconfig.json                   # Configuração do TypeScript
└── vite.config.ts                  # Configuração do Vite e Tailwind
```

### Responsabilidades e fluxo

O arquivo `main.ts` instancia `App`. Essa classe compõe os serviços e os entrega ao `SearchFormController`, responsável por registrar os eventos, controlar os formulários e atualizar a tabela.

Os serviços do ViaCEP e do IBGE concentram a comunicação HTTP. O `LocalStorageService` encapsula as operações de armazenamento, enquanto as classes de `Support` oferecem comportamentos reutilizáveis para elementos da interface. O modelo `CEP` também disponibiliza uma validação em tempo de execução para os registros recebidos e persistidos.

Na busca por endereço, a seleção da UF dispara o carregamento dos municípios. Identificadores de requisição impedem que uma resposta antiga sobrescreva o seletor ou os dados locais depois de uma troca de estado. Na consulta ao ViaCEP, os resultados válidos são comparados com a lista salva antes de serem persistidos e exibidos.

## Persistência no navegador

O projeto utiliza as seguintes chaves no `localStorage`:

| Chave | Conteúdo |
| --- | --- |
| `lista_ceps` | Lista de endereços encontrados e salvos. |
| `estados` | Dados dos estados carregados pelo IBGE. |
| `cidades` | Dados dos municípios da última seleção válida. |

Os endereços ficam vinculados ao navegador e à origem acessada, incluindo protocolo, host e porta. Por isso, os dados de `localhost:5173` e `localhost:4173` são independentes. A lista também não é compartilhada entre navegadores ou dispositivos.

Os dados de estados e municípios são usados como apoio às consultas da interface e são recarregados nas respectivas requisições. Eles não constituem um mecanismo completo de funcionamento offline. Limpar os dados do site no navegador também remove as informações persistidas.

## Validação e verificação manual

O repositório ainda não possui uma suíte automatizada de testes configurada. O build verifica os tipos e o empacotamento, mas a integração com o navegador e com as APIs deve ser conferida separadamente.

Um roteiro para validar os principais comportamentos:

1. Consulte um CEP existente, com e sem hífen, e confira se ele aparece uma única vez na lista.
2. Tente buscar com campos obrigatórios vazios ou com um CEP malformado e confira a validação.
3. Busque um endereço por UF, cidade e logradouro.
4. Troque de estado rapidamente e confira se os municípios pertencem à última UF selecionada.
5. Recarregue a página e confira se os endereços salvos continuam disponíveis.
6. Abra os detalhes, exclua um registro e confira sua ausência após recarregar a página.
7. Use **Atualizar** e **Limpar** para verificar o gerenciamento da lista.
8. Bloqueie a requisição de estados nas ferramentas do navegador e confira se a busca por CEP e os resultados salvos continuam disponíveis.

## Possíveis evoluções

Como continuidade do projeto, algumas possibilidades são:

- Adicionar testes automatizados dos serviços e dos fluxos da interface.
- Exibir indicadores de carregamento durante as consultas.
- Permitir exportação dos resultados.
- Ampliar a navegação por teclado e revisar os recursos de acessibilidade.
- Adicionar capturas da interface à documentação.

Esses itens são oportunidades de evolução e não funcionalidades já implementadas.

## Autor

Desenvolvido por [SamuelMBote](https://github.com/SamuelMBote) como parte do portfólio de projetos de desenvolvimento web.

[Acessar o repositório](https://github.com/SamuelMBote/Via-Cep-v3-TypesScript-POO)
