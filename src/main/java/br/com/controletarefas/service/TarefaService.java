package br.com.controletarefas.service;

import br.com.controletarefas.model.Tarefa;
import br.com.controletarefas.repository.TarefaRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TarefaService {

    @Autowired
    private TarefaRepository repo;

    public Tarefa salvar(Tarefa t) {
        return repo.save(t);
    }

    public List<Tarefa> listar() {
        return repo.findAll();
    }

    public void remover(Long id) {
        repo.deleteById(id);
    }

    public Tarefa concluir(Long id) {
        Tarefa t = repo.findById(id).get();
        t.setConcluida(true);
        return repo.save(t);
    }
}
