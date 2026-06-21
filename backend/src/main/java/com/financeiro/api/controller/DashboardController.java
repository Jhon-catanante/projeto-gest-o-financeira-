package com.financeiro.api.controller;

import com.financeiro.api.dto.CategoriaResumoDTO;
import com.financeiro.api.dto.ResumoDTO;
import com.financeiro.api.model.TipoTransacao;
import com.financeiro.api.repository.TransacaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private TransacaoRepository transacaoRepository;

    @GetMapping("/resumo")
    public ResumoDTO resumo(
            @RequestParam(required = false) LocalDate inicio,
            @RequestParam(required = false) LocalDate fim) {

        LocalDate dataInicio = inicio != null ? inicio : LocalDate.now().withDayOfMonth(1);
        LocalDate dataFim = fim != null ? fim : LocalDate.now();

        BigDecimal totalReceitas = transacaoRepository.somaPorTipoEPeriodo(TipoTransacao.RECEITA, dataInicio, dataFim);
        BigDecimal totalDespesas = transacaoRepository.somaPorTipoEPeriodo(TipoTransacao.DESPESA, dataInicio, dataFim);

        List<CategoriaResumoDTO> despesasPorCategoria = transacaoRepository
                .somaPorCategoria(TipoTransacao.DESPESA, dataInicio, dataFim)
                .stream()
                .map(row -> new CategoriaResumoDTO((String) row[0], (String) row[1], (BigDecimal) row[2]))
                .collect(Collectors.toList());

        List<CategoriaResumoDTO> receitasPorCategoria = transacaoRepository
                .somaPorCategoria(TipoTransacao.RECEITA, dataInicio, dataFim)
                .stream()
                .map(row -> new CategoriaResumoDTO((String) row[0], (String) row[1], (BigDecimal) row[2]))
                .collect(Collectors.toList());

        return new ResumoDTO(
                totalReceitas,
                totalDespesas,
                totalReceitas.subtract(totalDespesas),
                despesasPorCategoria,
                receitasPorCategoria
        );
    }
}
