package com.agendamento.api.service;

import com.agendamento.api.dto.AgendamentoDTO;
import com.agendamento.api.model.Agendamento;
import com.agendamento.api.repository.AgendamentoRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AgendamentoService {

    @Autowired
    private AgendamentoRepository repository;

    public List<AgendamentoDTO> listarTodos() {
        return repository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public AgendamentoDTO buscarPorId(Long id) {
        Agendamento agendamento = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Agendamento não encontrado"));
        return convertToDTO(agendamento);
    }

    public AgendamentoDTO salvar(AgendamentoDTO dto) {
        Agendamento agendamento = new Agendamento();
        BeanUtils.copyProperties(dto, agendamento);
        if (agendamento.getStatus() == null) {
            agendamento.setStatus(Agendamento.StatusAgendamento.PENDENTE);
        }
        Agendamento salvo = repository.save(agendamento);
        return convertToDTO(salvo);
    }

    public AgendamentoDTO atualizar(Long id, AgendamentoDTO dto) {
        Agendamento existente = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Agendamento não encontrado"));
        
        BeanUtils.copyProperties(dto, existente, "id");
        Agendamento atualizado = repository.save(existente);
        return convertToDTO(atualizado);
    }

    public void excluir(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Agendamento não encontrado");
        }
        repository.deleteById(id);
    }

    private AgendamentoDTO convertToDTO(Agendamento entity) {
        AgendamentoDTO dto = new AgendamentoDTO();
        BeanUtils.copyProperties(entity, dto);
        return dto;
    }
}
