const API_URL = 'http://localhost:8080/api/agendamentos';

const form = document.getElementById('agendamento-form');
const agendamentosBody = document.getElementById('agendamentos-body');
const btnCancel = document.getElementById('btn-cancel');
const formTitle = document.getElementById('form-title');

// Carregar agendamentos ao iniciar
document.addEventListener('DOMContentLoaded', listarAgendamentos);

// Adicionar ou Atualizar agendamento
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('agendamento-id').value;
    const agendamento = {
        nome: document.getElementById('nome').value,
        data: document.getElementById('data').value,
        hora: document.getElementById('hora').value,
        descricao: document.getElementById('descricao').value,
        status: document.getElementById('status').value
    };

    try {
        let response;
        if (id) {
            // Atualizar
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(agendamento)
            });
        } else {
            // Criar
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(agendamento)
            });
        }

        if (response.ok) {
            form.reset();
            resetForm();
            listarAgendamentos();
            alert(id ? 'Agendamento atualizado!' : 'Agendamento criado!');
        } else {
            const error = await response.json();
            alert('Erro: ' + JSON.stringify(error));
        }
    } catch (err) {
        console.error('Erro na requisição:', err);
        alert('Erro ao conectar com o servidor.');
    }
});

// Listar agendamentos
async function listarAgendamentos() {
    try {
        const response = await fetch(API_URL);
        const agendamentos = await response.json();

        agendamentosBody.innerHTML = '';
        agendamentos.forEach(ag => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${ag.nome}</td>
                <td>${formatarData(ag.data)}</td>
                <td>${ag.hora.substring(0, 5)}</td>
                <td class="status-${ag.status.toLowerCase()}">${ag.status}</td>
                <td class="action-btns">
                    <button class="btn-edit" onclick="editarAgendamento(${ag.id})">Editar</button>
                    <button class="btn-delete" onclick="excluirAgendamento(${ag.id})">Excluir</button>
                </td>
            `;
            agendamentosBody.appendChild(tr);
        });
    } catch (err) {
        console.error('Erro ao listar:', err);
    }
}

// Editar agendamento (preencher formulário)
async function editarAgendamento(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const ag = await response.json();

        document.getElementById('agendamento-id').value = ag.id;
        document.getElementById('nome').value = ag.nome;
        document.getElementById('data').value = ag.data;
        document.getElementById('hora').value = ag.hora;
        document.getElementById('descricao').value = ag.descricao || '';
        document.getElementById('status').value = ag.status;

        formTitle.innerText = 'Editar Agendamento';
        btnCancel.style.display = 'inline-block';
        window.scrollTo(0, 0);
    } catch (err) {
        console.error('Erro ao buscar para edição:', err);
    }
}

// Excluir agendamento
async function excluirAgendamento(id) {
    if (confirm('Tem certeza que deseja excluir este agendamento?')) {
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (response.ok) {
                listarAgendamentos();
                alert('Agendamento excluído!');
            }
        } catch (err) {
            console.error('Erro ao excluir:', err);
        }
    }
}

// Cancelar edição
btnCancel.addEventListener('click', () => {
    form.reset();
    resetForm();
});

function resetForm() {
    document.getElementById('agendamento-id').value = '';
    formTitle.innerText = 'Novo Agendamento';
    btnCancel.style.display = 'none';
}

function formatarData(dataStr) {
    const [ano, mes, dia] = dataStr.split('-');
    return `${dia}/${mes}/${ano}`;
}
