package com.financeiro.api.dto;

import java.math.BigDecimal;

public record CategoriaResumoDTO(
        String nome,
        String cor,
        BigDecimal total
) {}
