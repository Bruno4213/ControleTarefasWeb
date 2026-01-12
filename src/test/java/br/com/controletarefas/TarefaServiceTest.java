package br.com.controletarefas;

import br.com.controletarefas.model.Tarefa;
import br.com.controletarefas.repository.TarefaRepository;
import br.com.controletarefas.service.TarefaService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TarefaServiceTest {

    @Mock
    private TarefaRepository repo;

    @InjectMocks
    private TarefaService service;

    @Test
void salvarTarefa() {
    Tarefa t = new Tarefa();
    t.setNome("Estudar");
    t.setDescricao("Java");
    t.setPrioridade(3);

    // Diz ao mock o que devolver
    when(repo.save(any(Tarefa.class))).thenAnswer(i -> i.getArgument(0));

    Tarefa salva = service.salvar(t);

    assertNotNull(salva);
    assertEquals("Estudar", salva.getNome());
}}
