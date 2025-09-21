# Custom n8n Node: True Random Number Generator

Este repositório contém um conector personalizado (custom node) para a plataforma de automação n8n. O conector, chamado *Random*, se integra com a API pública do [Random.org](https://www.random.org/) para gerar números inteiros verdadeiramente aleatórios.

## Funcionalidades

-   **Operação Única**: "True Random Number Generator".
-   **Inputs Configuráveis**: Define um valor **Mínimo** e **Máximo** (inclusivos) para o intervalo do número a ser gerado.
-   **Ícone Personalizado**: Um ícone de dado para fácil identificação na interface do n8n.
-   **Integração Direta**: Utiliza a API GET `integers` do Random.org, sem necessidade de chaves de API.

## Pré-requisitos

Para executar este projeto, você precisará ter o seguinte software instalado em sua máquina:

-   [Docker](https://www.docker.com/get-started)
-   [Docker Compose](https://docs.docker.com/compose/install/)
-   [Node.js](https://nodejs.org/) (v22 LTS ou superior, para desenvolvimento do conector)
-   [Git](https://git-scm.com/)

## Instalação e Execução

Siga os passos abaixo para subir a infraestrutura do n8n e carregar o conector personalizado.

### 1. Clonar o Repositório

```bash
git clone https://github.com/lucasutx/n8n-random-challenge.git
cd n8n-random-challenge
```

### 2. Compilar o Conector Personalizado

O conector precisa ser compilado de TypeScript para JavaScript antes que o n8n possa utilizá-lo.

```bash
# Navegue até o diretório do conector
cd custom-nodes/n8n-nodes-random

# Instale as dependências de desenvolvimento
npm install

# Compile o código
npm run build

# Volte para a raiz do projeto
cd ../../
```

### 3. Iniciar os Serviços com Docker Compose

Com o conector já compilado na pasta `dist`, podemos iniciar o n8n e o banco de dados PostgreSQL.

```bash
# A partir da raiz do projeto
docker-compose up -d
```

O serviço do n8n estará disponível em seu navegador no endereço: **http://localhost:5678**

Ao configurar sua conta de administrador, você poderá criar um novo workflow e encontrará o nó **"Random"** na lista de conectores.


Se você desejar modificar o conector, pode usar o modo de "watch" para compilar automaticamente os arquivos TypeScript a cada alteração.

1.  **Inicie o compilador em modo watch:**
    ```bash
    cd custom-nodes/n8n-nodes-random
    npm run dev
    ```

2.  **Reinicie o contêiner do n8n:**
    Após salvar suas alterações (e o `tsc` recompilar os arquivos na pasta `dist`), você precisa reiniciar o contêiner do n8n para que ele recarregue o conector.
    ```bash
    # Em outro terminal, na raiz do projeto
    docker-compose restart n8n
    ```

## Estrutura do Projeto

```
/n8n-random-challenge
|
├── docker-compose.yml        # Orquestrador dos serviços n8n e Postgres
|
├── custom-nodes/
|   └── n8n-nodes-random/     # O pacote NPM do nosso conector
|       ├── src/
|       |   └── Random.node.ts  # Código-fonte do conector em TypeScript
|       ├── assets/
|       |   └── random.svg      # Ícone do conector
|       ├── package.json      # Definições e dependências do pacote
|       └── tsconfig.json     # Configurações do compilador TypeScript
|
└── README.md                 # Este arquivo de instruções
```
