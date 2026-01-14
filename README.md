# Calculadora Responsiva

Calculadora web interactiva con interfaz moderna, operaciones básicas y funciones avanzadas. Completamente responsiva para dispositivos móviles, tablets y escritorio.

---

## 📁 Estructura de Archivos

```
calcularora/
├── index.html          # Estructura HTML y botones
├── script.js           # Lógica y funcionalidad JavaScript
├── styles.css          # Estilos CSS y media queries
└── README.md           # Este archivo
```

---

## 📄 Descripción de Archivos

### **index.html**
- **Propósito**: Estructura y contenido de la calculadora
- **Contenido**:
  - Encabezado con título "Calculadora"
  - Display (pantalla) para mostrar números y resultados
  - Grid de 4 columnas con botones organizados en filas:
    - Fila 1: C (Limpiar), ÷, ×, -
    - Fila 2: 7, 8, 9, +
    - Fila 3: 4, 5, 6, -
    - Fila 4: 1, 2, 3, ×
    - Fila 5: 0 (ocupa 2 columnas), . (punto), % (porcentaje), √ (raíz)
    - Fila 6: = (igual, ocupa 4 columnas)

### **script.js**
- **Propósito**: Lógica de funcionamiento y cálculos
- **Funciones principales**:
  - `handleInput()`: Procesa entrada de números y punto decimal
  - `handleOperator()`: Maneja operadores (+, -, *, /)
  - `calculate()`: Realiza el cálculo final
  - Operaciones especiales:
    - **√** (Raíz cuadrada): Calcula Math.sqrt() del número actual
    - **%** (Porcentaje): Divide el número entre 100
    - **=** (Igual): Ejecuta la operación completa
    - **C** (Limpiar): Borra el display y reinicia

### **styles.css**
- **Propósito**: Diseño visual y responsividad
- **Secciones**:
  - **Estilos base** (0-88 líneas):
    - Fondo degradado (azul a rosa)
    - Calculadora centrada con sombra
    - Display con fondo blanco
    - Botones grises con hover interactivo
    
  - **Media Queries** (90-180 líneas):
    - **Móviles** (<480px): Ancho flexible (90vw), botones 50px
    - **Tablets** (481-768px): Ancho 350px, botones 55px
    - **Escritorio** (769px+): Ancho 300px, botones 60px
    - **Orientación apaisada**: Ajustes especiales para landscape

---

## 🎨 Diseño y Colores

| Elemento | Color |
|----------|-------|
| Fondo | Gradiente: #1d2671 → #c33764 |
| Calculadora | #222 (gris oscuro) |
| Botones | #444 (gris) |
| Botón C | #c33764 (rosa) |
| Botón = | #1d2671 (azul) |
| Display | #fff (blanco) |

---

## 🔧 Características

✅ **Operaciones básicas**: +, -, ×, ÷  
✅ **Operaciones avanzadas**: √ (raíz cuadrada), % (porcentaje)  
✅ **Punto decimal**: Con validación para evitar múltiples puntos  
✅ **Limpiar (C)**: Resetea la calculadora  
✅ **Interfaz responsiva**: Se adapta a cualquier tamaño de pantalla  
✅ **Animaciones**: Hover y efecto de presión en botones  
✅ **Manejo de errores**: Valida operaciones inválidas  

---

## 📱 Responsividad

| Dispositivo | Ancho Calculadora | Tamaño Botones |
|-------------|-------------------|-----------------|
| Móvil (<480px) | 90vw (máx 280px) | 50px |
| Tablet (481-768px) | 350px | 55px |
| Escritorio (769px+) | 300px | 60px |
| Paisaje | Variable | 45px |

---

## 🚀 Cómo Usar

1. Abre `index.html` en un navegador
2. Ingresa números haciendo clic en los botones
3. Selecciona una operación (+, -, ×, ÷)
4. Ingresa otro número
5. Presiona **=** para ver el resultado
6. Usa **C** para limpiar y empezar de nuevo

---

## 💡 Ejemplos de Uso

| Operación | Botones | Resultado |
|-----------|---------|-----------|
| 5 + 3 | 5 + 3 = | 8 |
| 16 ÷ 4 | 16 ÷ 4 = | 4 |
| 9 √ | 9 √ | 3 |
| 50 % | 50 % | 0.5 |
| 2 × 3 + 4 | 2 × 3 + 4 = | 10 |

---

## 🔐 Validaciones

- No permite operadores consecutivos
- No permite múltiples puntos decimales en un mismo número
- Detecta errores de sintaxis y muestra "Error"
- Redondea resultados para evitar decimales excesivos

---

**Última actualización**: 2 de enero de 2026
