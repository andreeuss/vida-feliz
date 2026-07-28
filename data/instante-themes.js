"use strict";

/**
 * Clasificación temática interna integrada desde
 * Matriz_Tematica_Instante_Espirita_v1.xlsx.
 * Solo los registros con estado Aprobado alimentan filtros públicos.
 */
window.INSTANTE_TOPICS = Object.freeze([
  {
    "id": "amor-y-fraternidad",
    "label": "Amor y fraternidad"
  },
  {
    "id": "caridad-y-servicio",
    "label": "Caridad y servicio"
  },
  {
    "id": "fe-y-confianza",
    "label": "Fe y confianza"
  },
  {
    "id": "esperanza-y-consuelo",
    "label": "Esperanza y consuelo"
  },
  {
    "id": "paz-y-serenidad",
    "label": "Paz y serenidad"
  },
  {
    "id": "perdon-y-reconciliacion",
    "label": "Perdón y reconciliación"
  },
  {
    "id": "oracion-y-conexion-espiritual",
    "label": "Oración y conexión espiritual"
  },
  {
    "id": "reforma-intima",
    "label": "Reforma íntima"
  },
  {
    "id": "autoconocimiento",
    "label": "Autoconocimiento"
  },
  {
    "id": "familia-y-relaciones",
    "label": "Familia y relaciones"
  },
  {
    "id": "perseverancia-y-disciplina",
    "label": "Perseverancia y disciplina"
  },
  {
    "id": "gratitud",
    "label": "Gratitud"
  },
  {
    "id": "pruebas-y-dificultades",
    "label": "Pruebas y dificultades"
  },
  {
    "id": "vida-espiritual",
    "label": "Vida espiritual"
  },
  {
    "id": "responsabilidad-y-libre-albedrio",
    "label": "Responsabilidad y libre albedrío"
  }
]);

window.INSTANTE_THEMES = Object.freeze([
  Object.freeze({
  "id": "IE-0001",
  "status": "Propuesto",
  "primaryTheme": "Esperanza y consuelo",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0002",
  "status": "Aprobado",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0003",
  "status": "Propuesto",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [
    "Vida espiritual",
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0004",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0005",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Paz y serenidad",
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0006",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0007",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0008",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [
    "Reforma íntima"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0009",
  "status": "Propuesto",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0010",
  "status": "Propuesto",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0011",
  "status": "Propuesto",
  "primaryTheme": "Familia y relaciones",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0012",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0013",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0014",
  "status": "Propuesto",
  "primaryTheme": "Esperanza y consuelo",
  "secondaryThemes": [
    "Perseverancia y disciplina",
    "Responsabilidad y libre albedrío"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0015",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0016",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [
    "Oración y conexión espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0017",
  "status": "Propuesto",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0018",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0019",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0020",
  "status": "Pendiente",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0021",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Oración y conexión espiritual",
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0022",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0023",
  "status": "Aprobado",
  "primaryTheme": "Gratitud",
  "secondaryThemes": [
    "Paz y serenidad",
    "Oración y conexión espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0024",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [
    "Amor y fraternidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0025",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0026",
  "status": "Aprobado",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Perseverancia y disciplina",
    "Responsabilidad y libre albedrío"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0027",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0028",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0029",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0030",
  "status": "Aprobado",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [
    "Familia y relaciones"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0031",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Reforma íntima"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0032",
  "status": "Propuesto",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0033",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Perseverancia y disciplina",
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0034",
  "status": "Propuesto",
  "primaryTheme": "Perdón y reconciliación",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0035",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0036",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0037",
  "status": "Aprobado",
  "primaryTheme": "Gratitud",
  "secondaryThemes": [
    "Perseverancia y disciplina",
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0038",
  "status": "Aprobado",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0039",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0040",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0041",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0042",
  "status": "Propuesto",
  "primaryTheme": "Responsabilidad y libre albedrío",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0043",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Gratitud"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0044",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0045",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0046",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0047",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0048",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Perseverancia y disciplina"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0049",
  "status": "Aprobado",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0050",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0051",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0052",
  "status": "Aprobado",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0053",
  "status": "Propuesto",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Esperanza y consuelo"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0054",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0055",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0056",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Oración y conexión espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0057",
  "status": "Aprobado",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [
    "Caridad y servicio"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0058",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0059",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0060",
  "status": "Propuesto",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0061",
  "status": "Aprobado",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [
    "Amor y fraternidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0062",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0063",
  "status": "Propuesto",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0064",
  "status": "Propuesto",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [
    "Amor y fraternidad",
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0065",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Esperanza y consuelo"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0066",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0067",
  "status": "Propuesto",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Vida espiritual",
    "Reforma íntima"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0068",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0069",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Amor y fraternidad",
    "Caridad y servicio"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0070",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0071",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0072",
  "status": "Aprobado",
  "primaryTheme": "Gratitud",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0073",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Paz y serenidad",
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0074",
  "status": "Propuesto",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0075",
  "status": "Observado",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "La lectura automática del contenido visual fue insuficiente o ambigua; requiere revisión visual manual."
}),
  Object.freeze({
  "id": "IE-0076",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0077",
  "status": "Aprobado",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0078",
  "status": "Aprobado",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0079",
  "status": "Aprobado",
  "primaryTheme": "Responsabilidad y libre albedrío",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0080",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0081",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0082",
  "status": "Aprobado",
  "primaryTheme": "Perdón y reconciliación",
  "secondaryThemes": [
    "Amor y fraternidad",
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0083",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0084",
  "status": "Propuesto",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0085",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0086",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0087",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0088",
  "status": "Propuesto",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0089",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0090",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [
    "Perseverancia y disciplina",
    "Responsabilidad y libre albedrío"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0091",
  "status": "Aprobado",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0092",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0093",
  "status": "Aprobado",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0094",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0095",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0096",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0097",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0098",
  "status": "Aprobado",
  "primaryTheme": "Perdón y reconciliación",
  "secondaryThemes": [
    "Amor y fraternidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0099",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0100",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0101",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0102",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Oración y conexión espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0103",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0104",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0105",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0106",
  "status": "Propuesto",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0107",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0108",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Reforma íntima"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0109",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0110",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Caridad y servicio"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0111",
  "status": "Aprobado",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0112",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0113",
  "status": "Aprobado",
  "primaryTheme": "Perdón y reconciliación",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0114",
  "status": "Aprobado",
  "primaryTheme": "Esperanza y consuelo",
  "secondaryThemes": [
    "Perseverancia y disciplina"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0115",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0116",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0117",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0118",
  "status": "Aprobado",
  "primaryTheme": "Perdón y reconciliación",
  "secondaryThemes": [
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0119",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0120",
  "status": "Aprobado",
  "primaryTheme": "Gratitud",
  "secondaryThemes": [
    "Perseverancia y disciplina"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0121",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0122",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0123",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0124",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0125",
  "status": "Aprobado",
  "primaryTheme": "Responsabilidad y libre albedrío",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0126",
  "status": "Propuesto",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0127",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0128",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Fe y confianza",
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0129",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0130",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0131",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [
    "Paz y serenidad",
    "Reforma íntima"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0132",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0133",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0134",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0135",
  "status": "Propuesto",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0136",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0137",
  "status": "Observado",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "La lectura automática del contenido visual fue insuficiente o ambigua; requiere revisión visual manual."
}),
  Object.freeze({
  "id": "IE-0138",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Vida espiritual",
    "Amor y fraternidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0139",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0140",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0141",
  "status": "Pendiente",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0142",
  "status": "Aprobado",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0143",
  "status": "Propuesto",
  "primaryTheme": "Familia y relaciones",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0144",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0145",
  "status": "Aprobado",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0146",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0147",
  "status": "Propuesto",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0148",
  "status": "Aprobado",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Pruebas y dificultades",
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0149",
  "status": "Aprobado",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Pruebas y dificultades",
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0150",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0151",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0152",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0153",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0154",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0155",
  "status": "Propuesto",
  "primaryTheme": "Esperanza y consuelo",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0156",
  "status": "Propuesto",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Perdón y reconciliación"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0157",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0158",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0159",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0160",
  "status": "Observado",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "La lectura automática del contenido visual fue insuficiente o ambigua; requiere revisión visual manual."
}),
  Object.freeze({
  "id": "IE-0161",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0162",
  "status": "Propuesto",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0163",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0164",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0165",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0166",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0167",
  "status": "Aprobado",
  "primaryTheme": "Perdón y reconciliación",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0168",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0169",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0170",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0171",
  "status": "Propuesto",
  "primaryTheme": "Responsabilidad y libre albedrío",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0172",
  "status": "Aprobado",
  "primaryTheme": "Esperanza y consuelo",
  "secondaryThemes": [
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0173",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0174",
  "status": "Aprobado",
  "primaryTheme": "Perdón y reconciliación",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0175",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0176",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [
    "Vida espiritual",
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0177",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0178",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0179",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0180",
  "status": "Propuesto",
  "primaryTheme": "Esperanza y consuelo",
  "secondaryThemes": [
    "Paz y serenidad",
    "Reforma íntima"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0181",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0182",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0183",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0184",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0185",
  "status": "Propuesto",
  "primaryTheme": "Responsabilidad y libre albedrío",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0186",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0187",
  "status": "Aprobado",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Vida espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0188",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0189",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0190",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Gratitud"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0191",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0192",
  "status": "Aprobado",
  "primaryTheme": "Gratitud",
  "secondaryThemes": [
    "Amor y fraternidad",
    "Perseverancia y disciplina"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0193",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0194",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0195",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0196",
  "status": "Propuesto",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0197",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0198",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0199",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0200",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [
    "Perseverancia y disciplina"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0201",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0202",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0203",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0204",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0205",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0206",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0207",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0208",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0209",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [
    "Paz y serenidad",
    "Perseverancia y disciplina"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0210",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0211",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0212",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0213",
  "status": "Aprobado",
  "primaryTheme": "Gratitud",
  "secondaryThemes": [
    "Amor y fraternidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0214",
  "status": "Aprobado",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0215",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0216",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0217",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0218",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0219",
  "status": "Propuesto",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0220",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0221",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0222",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0223",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0224",
  "status": "Pendiente",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0225",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0226",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0227",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0228",
  "status": "Propuesto",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0229",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0230",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0231",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0232",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0233",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0234",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [
    "Vida espiritual",
    "Paz y serenidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0235",
  "status": "Propuesto",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0236",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0237",
  "status": "Propuesto",
  "primaryTheme": "Pruebas y dificultades",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0238",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0239",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0240",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [
    "Caridad y servicio"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0241",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0242",
  "status": "Propuesto",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0243",
  "status": "Propuesto",
  "primaryTheme": "Amor y fraternidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0244",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0245",
  "status": "Aprobado",
  "primaryTheme": "Gratitud",
  "secondaryThemes": [
    "Oración y conexión espiritual"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0246",
  "status": "Aprobado",
  "primaryTheme": "Oración y conexión espiritual",
  "secondaryThemes": [
    "Pruebas y dificultades"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0247",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Amor y fraternidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0248",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0249",
  "status": "Aprobado",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Fe y confianza",
    "Autoconocimiento"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0250",
  "status": "Pendiente",
  "primaryTheme": null,
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Sin coincidencia temática suficiente en la revisión automática individual."
}),
  Object.freeze({
  "id": "IE-0251",
  "status": "Propuesto",
  "primaryTheme": "Paz y serenidad",
  "secondaryThemes": [
    "Amor y fraternidad",
    "Esperanza y consuelo"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0252",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0253",
  "status": "Aprobado",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [
    "Esperanza y consuelo"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0254",
  "status": "Propuesto",
  "primaryTheme": "Fe y confianza",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0255",
  "status": "Propuesto",
  "primaryTheme": "Familia y relaciones",
  "secondaryThemes": [
    "Autoconocimiento",
    "Esperanza y consuelo"
  ],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0256",
  "status": "Propuesto",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0257",
  "status": "Aprobado",
  "primaryTheme": "Perdón y reconciliación",
  "secondaryThemes": [
    "Amor y fraternidad"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0258",
  "status": "Aprobado",
  "primaryTheme": "Reforma íntima",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0259",
  "status": "Aprobado",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0260",
  "status": "Aprobado",
  "primaryTheme": "Caridad y servicio",
  "secondaryThemes": [
    "Pruebas y dificultades",
    "Perseverancia y disciplina"
  ],
  "reviewedAt": "2026-07-25",
  "observation": null
}),
  Object.freeze({
  "id": "IE-0261",
  "status": "Propuesto",
  "primaryTheme": "Autoconocimiento",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0262",
  "status": "Propuesto",
  "primaryTheme": "Vida espiritual",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
}),
  Object.freeze({
  "id": "IE-0263",
  "status": "Propuesto",
  "primaryTheme": "Perseverancia y disciplina",
  "secondaryThemes": [],
  "reviewedAt": "2026-07-25",
  "observation": "Clasificación preliminar; requiere confirmación antes de mostrarse como filtro público."
})
]);
