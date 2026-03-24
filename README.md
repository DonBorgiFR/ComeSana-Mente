# ComeSana-Mente

Planificador de comidas saludables para uso real en casa, enfocado en reducir improvisación diaria, mejorar adherencia y simplificar compras.

El proyecto combina:
- Plan semanal visual
- Recetario práctico
- Lista de compra interactiva
- Motor acotado de recomendación por despensa y restricciones

## Objetivo

Crear una herramienta útil para personas que quieren comer mejor o bajar de peso de forma sostenible, con decisiones simples y límites claros.

## Qué hace

- Muestra un plan semanal de comidas (desayuno, almuerzo, cena, snack)
- Permite revisar recetas con ingredientes y variaciones
- Genera recomendaciones acotadas según:
  - Tiempo máximo por receta
  - Ingredientes disponibles en despensa
  - Límite de repetición de receta
  - Límite de repetición de proteína principal
  - Objetivo nutricional general
- Genera semana automática con reglas de diversidad
- Cruza plan generado con despensa para mostrar faltantes
- Permite fijar una semana generada para reutilizarla
- Guarda preferencias y estado en almacenamiento local

## Estructura del proyecto

- index.html: estructura de vistas y paneles
- styles.css: sistema visual y componentes
- data.js: recetas, semanas, perfiles y configuración del motor
- app.js: lógica de interfaz, estado y motor de recomendación
- Investigación 1.txt: base documental de contenido nutricional

## Cómo usar

1. Abre index.html en el navegador.
2. En Ajustes, define objetivo y número de personas.
3. En Motor acotado:
   - Ajusta límites (tiempo, cobertura mínima, repeticiones)
   - Marca ingredientes de despensa
4. Pulsa Recetas para hoy para ver sugerencias por franja.
5. Pulsa Semana automática para generar plan y compra derivados.
6. Si el resultado te convence, usa Fijar esta semana.

## Lógica del motor

La selección está acotada para evitar combinaciones infinitas:

- Dominio limitado por tipo de comida y número de opciones por franja
- Restricciones duras de tiempo, cobertura de despensa y repetición
- Puntuación por cobertura de despensa, afinidad con objetivo y penalización por repetición

En términos prácticos, busca un equilibrio entre viabilidad diaria y variedad semanal.

## Estado actual

Versión funcional de prototipo web sin backend.
Persistencia local con localStorage.

## Próximos pasos sugeridos

- Indicadores visuales de semanas fijadas en tabs
- Botón para desfijar semana
- Perfilado de calorías y macros por receta
- Exportación de lista de compra (texto o PDF)
- Modo multiusuario (pareja/familia) con preferencias separadas

## Nota

Esta herramienta no sustituye asesoramiento médico o nutricional profesional.

## Licencia

Pendiente de definir.
