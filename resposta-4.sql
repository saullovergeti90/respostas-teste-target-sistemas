/*
Questão 4 — Modelagem de Banco de Dados

Para atender aos requisitos do sistema, é necessário organizar o banco de dados
de forma que seja possível armazenar as informações dos clientes, seus telefones,
os tipos de telefone e o estado onde cada cliente se encontra.

Como um cliente pode possuir vários telefones, não é adequado armazenar todos os
números diretamente na tabela de clientes. O mais correto é criar uma tabela
separada para telefones, onde cada número fica registrado individualmente e
associado ao cliente ao qual pertence.

Além disso, cada telefone possui um tipo, como celular, residencial ou comercial,
e o sistema deve permitir o cadastro de novos tipos. Por isso, também é criada
uma tabela específica para armazenar os tipos de telefone.

Também é necessário saber em qual estado brasileiro cada cliente se encontra.
Para isso, cria-se uma tabela chamada "estados", onde ficam armazenados o código
do estado (como SP, RS, RJ) e o nome do estado.

A tabela de clientes terá um campo que referencia o estado correspondente.
Dessa forma, evita-se repetir a mesma informação em vários registros e o banco
de dados fica mais organizado.

Estrutura das tabelas:

estados
- id (PK)
- codigo
- nome

clientes
- id (PK)
- razao_social
- estado_id (FK → estados.id)

tipos_telefone
- id (PK)
- descricao

telefones
- id (PK)
- numero
- cliente_id (FK → clientes.id)
- tipo_telefone_id (FK → tipos_telefone.id)

Relacionamentos:

- Um estado pode possuir vários clientes
- Um cliente pode possuir vários telefones
- Um tipo de telefone pode estar associado a vários telefones

Essa estrutura permite que o sistema registre quantos telefones forem necessários
para cada cliente, mantendo também os tipos de telefone e estados organizados
de forma independente.
*/

-- Consulta solicitada
-- Buscar o código do cliente, razão social e telefones
-- de todos os clientes do estado de São Paulo (SP)

SELECT 
    c.id AS codigo,
    c.razao_social,
    t.numero AS telefone
FROM clientes c
JOIN estados e ON c.estado_id = e.id
LEFT JOIN telefones t ON t.cliente_id = c.id
WHERE e.codigo = 'SP';