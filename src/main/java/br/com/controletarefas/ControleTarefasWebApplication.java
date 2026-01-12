package br.com.controletarefas;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "br.com.controletarefas")
public class ControleTarefasWebApplication {
    public static void main(String[] args) {
        SpringApplication.run(ControleTarefasWebApplication.class, args);
    }
}
