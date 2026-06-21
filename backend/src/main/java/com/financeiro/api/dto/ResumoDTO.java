package com.financeiro.api.dto;

import java.math.BigDecimal;
import java.util.List;

public record ResumoDTO(
        BigDecimal totalReceitas,
        BigDecimal totalDespesas,
        BigDecimal saldo,
        List<CategoriaResumoDTO> despesasPorCategoria,
        List<CategoriaResumoDTO> receitasPorCategoria
) {}
