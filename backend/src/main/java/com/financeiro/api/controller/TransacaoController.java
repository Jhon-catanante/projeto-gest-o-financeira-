package com.financeiro.api.controller;

import com.financeiro.api.model.Transacao;
import com.financeiro.api.repository.TransacaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/transacoes")
public class TransacaoController {

    @Autowired
    private TransacaoRepository transacaoRepository;

    @GetMapping
    public List<Transacao> listar(
            @RequestParam(required = false) LocalDate inicio,
            @RequestParam(required = false) LocalDate fim) {
        if (inicio != null && fim != null) {
            return transacaoRepository.findByDataBetween(inicio, fim);
        }
        return transacaoRepository.findAll();
    }

    @PostMapping
    public Transacao criar(@RequestBody Transacao transacao) {
        return transacaoRepository.save(transacao);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Transacao> atualizar(@PathVariable Long id, @RequestBody Transacao dados) {
        return transacaoRepository.findById(id)
                .map(t -> {
                    t.setDescricao(dados.getDescricao());
                    t.setValor(dados.getValor());
                    t.setTipo(dados.getTipo());
                    t.setData(dados.getData());
                    t.setCategoria(dados.getCategoria());
                    return ResponseEntity.ok(transacaoRepository.save(t));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (!transacaoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        transacaoRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
