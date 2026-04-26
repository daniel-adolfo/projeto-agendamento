# Sistema de Agendamento Fullstack

Este é um projeto completo de sistema de agendamento com backend em Spring Boot e frontend em HTML/CSS/JS.

## Requisitos
- Java 17 ou superior
- Maven
- MySQL

## Estrutura do Projeto
- `backend/`: API REST desenvolvida com Spring Boot.
- `frontend/`: Interface web simples para consumir a API.

## Como Rodar o Backend

1. Certifique-se de que o MySQL está rodando em sua máquina.
2. Crie um banco de dados chamado `agendamento` (ou deixe que o Spring Boot crie automaticamente via configuração `createDatabaseIfNotExist=true`).
3. Verifique as credenciais no arquivo `backend/src/main/resources/application.properties` (usuário padrão: `root`, sem senha).
4. Navegue até a pasta `backend` e execute:
   ```bash
   mvn spring-boot:run
   ```
5. A API estará disponível em `http://localhost:8080`.
6. Acesse a documentação Swagger em `http://localhost:8080/swagger-ui.html`.

## Como Rodar o Frontend

1. O frontend é composto por arquivos estáticos.
2. Você pode simplesmente abrir o arquivo `frontend/index.html` em qualquer navegador.
3. Certifique-se de que o backend está rodando para que as funcionalidades de cadastro e listagem funcionem.

## Funcionalidades
- Cadastro de agendamentos com validação.
- Listagem em tempo real.
- Edição de registros existentes.
- Exclusão de agendamentos.
- Filtro de status (Pendente, Confirmado, Cancelado).
- Interface responsiva.
