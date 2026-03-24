window.APP_DATA = {
    metrics: [
        { value: '4', label: 'semanas activas en el primer ciclo' },
        { value: '16+', label: 'recetas base reutilizables' },
        { value: '8', label: 'semanas cubiertas con rotación modular' }
    ],
    pillars: [
        {
            title: 'Base modular',
            description: 'Las mismas recetas funcionan como piezas intercambiables. El sistema no depende de menús rígidos para sostener adherencia.'
        },
        {
            title: 'Batch cooking inteligente',
            description: 'Arroz integral, pasta, legumbres y vegetales asados se preparan por lotes para reducir tiempo activo entre semana.'
        },
        {
            title: 'Sinergias con criterio',
            description: 'Vitamina C, almidón resistente, grasas funcionales y cocción breve se usan como reglas prácticas, no como teoría decorativa.'
        },
        {
            title: 'Rotación para mes 2',
            description: 'El segundo mes se apoya en swaps iso-calóricos e iso-proteicos para mantener variedad sin reconstruir todo el plan.'
        }
    ],
    recipeTypes: ['Todos', 'Desayuno', 'Almuerzo', 'Cena', 'Snack'],
    recipeFocuses: ['Todos', 'Batch cooking', 'Alta saciedad', 'Ligero', 'Vegetal', 'Omega-3'],
    recipes: [
        {
            id: 'r1',
            type: 'Desayuno',
            focus: ['Alta saciedad'],
            name: 'Avena fria con yogur, chia y bayas',
            time: '8 min + reposo',
            benefit: 'Control glucemico matinal y soporte de microbiota.',
            batch: 'Se deja lista la noche anterior.',
            ingredients: ['Avena', 'Yogur griego', 'Semillas de chia', 'Bayas'],
            variations: ['Cambiar bayas por pera o sandia', 'Agregar lino si el enfoque es digestivo'],
            description: 'Desayuno frio de liberacion gradual, util para dias con poco margen de preparacion.'
        },
        {
            id: 'r2',
            type: 'Desayuno',
            focus: ['Alta saciedad'],
            name: 'Tostada de aguacate y huevo escalfado',
            time: '12 min',
            benefit: 'Combina grasas funcionales con proteina de alta disponibilidad.',
            batch: 'No requiere lote; ideal para armado rapido.',
            ingredients: ['Pan integral', 'Aguacate', 'Huevo', 'Aceite de oliva'],
            variations: ['Añadir semillas de chia', 'Cambiar huevo escalfado por revuelto'],
            description: 'Estandar nutricional matinal con energia mas estable que un desayuno refinado.'
        },
        {
            id: 'r3',
            type: 'Desayuno',
            focus: ['Ligero'],
            name: 'Omelette de espinacas y champinones',
            time: '10 min',
            benefit: 'Sube densidad proteica sin cargar el sistema digestivo.',
            batch: 'Las verduras pueden dejarse cortadas el dia anterior.',
            ingredients: ['Huevos', 'Espinacas', 'Champinones'],
            variations: ['Sumar queso si se busca mas saciedad', 'Servir con muffin integral'],
            description: 'Opcion salada para dias de mas actividad o para reducir azucares tempranos.'
        },
        {
            id: 'r4',
            type: 'Almuerzo',
            focus: ['Batch cooking'],
            name: 'Ensalada de lentejas a la naranja',
            time: '15 min',
            benefit: 'Potencia absorcion de hierro vegetal mediante vitamina C.',
            batch: 'Las lentejas pueden prepararse en lote para varios dias.',
            ingredients: ['Lentejas', 'Espinacas', 'Naranja', 'Aceite de oliva', 'Frutos secos'],
            variations: ['Cambiar espinacas por hojas mixtas', 'Añadir pimientos para reforzar vitamina C'],
            description: 'Receta central del modelo por densidad de fibra, micronutrientes y estabilidad.'
        },
        {
            id: 'r5',
            type: 'Almuerzo',
            focus: ['Batch cooking', 'Ligero'],
            name: 'Wrap integral de hummus y verduras asadas',
            time: '10 min',
            benefit: 'Portabilidad alta con buena fibra y carga digestiva controlada.',
            batch: 'Funciona mejor si las verduras asadas ya estan listas.',
            ingredients: ['Tortilla integral', 'Hummus', 'Calabacin', 'Pimientos', 'Cebolla'],
            variations: ['Añadir pollo en tiras', 'Cambiar por tofu marinado'],
            description: 'Formato tactico para dias de trabajo o estudio con poco tiempo.'
        },
        {
            id: 'r6',
            type: 'Almuerzo',
            focus: ['Batch cooking', 'Omega-3'],
            name: 'Ensalada de pasta integral con atun',
            time: '14 min',
            benefit: 'Usa almidon retrogradado para moderar la respuesta glucemica.',
            batch: 'La pasta enfriada mejora funcionalmente y aguanta bien en frio.',
            ingredients: ['Pasta integral', 'Atun', 'Guisantes', 'Pimiento rojo', 'Lechuga'],
            variations: ['Sustituir atun por bacalao desmigado', 'Aumentar guisantes en dias de mas actividad'],
            description: 'Almuerzo logistically eficiente que equilibra carbohidratos, proteina y fibra.'
        },
        {
            id: 'r7',
            type: 'Almuerzo',
            focus: ['Vegetal', 'Batch cooking'],
            name: 'Bowl asiatico de tofu y arroz integral',
            time: '18 min',
            benefit: 'Introduce proteina vegetal palatable con buena capacidad de rotacion.',
            batch: 'Tofu marinado y arroz cocido reducen mucho el tiempo de servicio.',
            ingredients: ['Tofu firme', 'Arroz integral', 'Calabacin', 'Jengibre', 'Salsa de soja'],
            variations: ['Cambiar tofu por tempeh', 'Añadir zanahoria y cebolla'],
            description: 'Ejemplo claro de como la tecnica mejora adherencia en preparaciones vegetales.'
        },
        {
            id: 'r8',
            type: 'Cena',
            focus: ['Omega-3'],
            name: 'Salmon al horno con esparragos y patatas',
            time: '30 min',
            benefit: 'Aporta EPA y DHA con una cena completa de una sola bandeja.',
            batch: 'Las patatas pueden precocerse y enfriarse previamente.',
            ingredients: ['Salmon', 'Esparragos', 'Patatas', 'Limon'],
            variations: ['Cambiar salmon por pescado blanco en semanas de ligereza', 'Reducir patata si la actividad es baja'],
            description: 'Cena ancla del sistema cuando se busca recuperacion y balance inflamatorio.'
        },
        {
            id: 'r9',
            type: 'Cena',
            focus: ['Alta saciedad'],
            name: 'Pollo salteado con brocoli y arroz integral',
            time: '20 min',
            benefit: 'Alta densidad proteica con cruciferas de coccion breve.',
            batch: 'Arroz cocido y brocoli prelavado aceleran la ejecucion.',
            ingredients: ['Pollo', 'Brocoli', 'Arroz integral', 'Ajo', 'Jengibre'],
            variations: ['Cambiar pollo por pavo', 'Cambiar arroz por coliflor si se busca reducir carga'],
            description: 'Uno de los platos mas robustos para rendimiento y saciedad sin pesadez excesiva.'
        },
        {
            id: 'r10',
            type: 'Cena',
            focus: ['Vegetal', 'Alta saciedad'],
            name: 'Tempeh salteado con coles de Bruselas',
            time: '18 min',
            benefit: 'Probióticos, fibra y textura mas convincente que otras proteinas vegetales.',
            batch: 'El tempeh puede marinarse con antelacion.',
            ingredients: ['Tempeh', 'Coles de Bruselas', 'Jengibre', 'Salsa de soja'],
            variations: ['Servir sobre arroz integral', 'Cambiar coles por brocoli'],
            description: 'Plato clave para semanas con mas diversidad vegetal y foco en microbiota.'
        },
        {
            id: 'r11',
            type: 'Cena',
            focus: ['Ligero', 'Omega-3'],
            name: 'Espaguetis de calabacin con camarones al ajillo',
            time: '15 min',
            benefit: 'Recorta carga glucemica nocturna sin sacrificar satisfaccion.',
            batch: 'Los camarones se cocinan al momento; el calabacin puede dejarse listo.',
            ingredients: ['Calabacin', 'Camarones', 'Ajo', 'Aceite de oliva'],
            variations: ['Cambiar camarones por tilapia', 'Añadir espinacas en dias de mas hambre'],
            description: 'Cena rapida para dias donde interesa ligereza digestiva y buen perfil proteico.'
        },
        {
            id: 'r12',
            type: 'Cena',
            focus: ['Alta saciedad'],
            name: 'Pimientos rellenos de pavo y frijoles negros',
            time: '28 min',
            benefit: 'Integra proteina magra y legumbre en una pieza facil de porcionar.',
            batch: 'Muy util para cocinar varias unidades y refrigerar.',
            ingredients: ['Pavo molido', 'Pimientos', 'Frijoles negros', 'Cebolla'],
            variations: ['Cambiar pavo por res extra magra', 'Acompañar con arroz en dias de entrenamiento'],
            description: 'Buena opcion para consolidar saciedad y simplificar cenas consecutivas.'
        },
        {
            id: 'r13',
            type: 'Snack',
            focus: ['Alta saciedad'],
            name: 'Pudding de chia y yogur griego',
            time: '6 min + reposo',
            benefit: 'Retarda absorcion y mejora plenitud entre comidas.',
            batch: 'Se prepara en varios vasos en una sola sesion.',
            ingredients: ['Chia', 'Yogur griego', 'Bayas'],
            variations: ['Cambiar bayas por pera', 'Añadir lino molido'],
            description: 'Snack funcional orientado a control de hambre y consistencia diaria.'
        },
        {
            id: 'r14',
            type: 'Snack',
            focus: ['Alta saciedad'],
            name: 'Bolas de avena y crema de cacahuete',
            time: '12 min',
            benefit: 'Portabilidad alta para dias de mayor demanda fisica.',
            batch: 'Muy aptas para preparar una tanda semanal.',
            ingredients: ['Avena', 'Crema de cacahuete', 'Miel', 'Vainilla'],
            variations: ['Añadir cacao puro', 'Cambiar crema de cacahuete por almendra'],
            description: 'Formato practico para sostener energia sin depender de snacks ultraprocesados.'
        },
        {
            id: 'r15',
            type: 'Snack',
            focus: ['Ligero'],
            name: 'Compota de pera y manzana con nueces',
            time: '14 min',
            benefit: 'Cierre digestivo amable con textura reconfortante.',
            batch: 'La fruta cocida aguanta varios dias refrigerada.',
            ingredients: ['Pera', 'Manzana', 'Canela', 'Nueces'],
            variations: ['Añadir jengibre', 'Terminar con chocolate negro'],
            description: 'Alternativa mas calmada para tardes o noches de menor actividad.'
        },
        {
            id: 'r16',
            type: 'Snack',
            focus: ['Ligero'],
            name: 'Ensalada de sandia y queso',
            time: '7 min',
            benefit: 'Hidratacion y contraste salino util en clima calido o post actividad.',
            batch: 'Se monta al momento para conservar textura.',
            ingredients: ['Sandia', 'Queso', 'Menta o espinaca'],
            variations: ['Cambiar queso por yogur espeso', 'Añadir pepino si se busca mas frescura'],
            description: 'Snack ligero y fresco para romper monotonia en el ciclo.'
        }
    ],
    weeks: [
        {
            id: 'w1',
            label: 'Semana 1',
            theme: 'Microbiota y diversidad de fibra',
            description: 'Prioriza legumbres, fermentados y variedad vegetal para sentar una base digestiva mas estable.',
            batchCooking: 'Preparar arroz integral, lentejas, garbanzos y bandejas de verduras asadas.',
            swaps: ['Cambiar pollo por pavo en cenas', 'Usar tofu o tempeh en uno de los almuerzos'],
            days: [
                { day: 'Lunes', breakfast: 'Avena fria con yogur, chia y bayas', lunch: 'Ensalada de lentejas a la naranja', dinner: 'Salmon al horno con esparragos y patatas', snack: 'Batido de yogur, bayas y lino' },
                { day: 'Martes', breakfast: 'Tostada de aguacate y huevo escalfado', lunch: 'Wrap integral de hummus y verduras asadas', dinner: 'Pollo salteado con brocoli y arroz integral', snack: 'Tortitas de arroz con crema de almendra' },
                { day: 'Miercoles', breakfast: 'Avena horneada con pera', lunch: 'Ensalada de pasta integral con atun', dinner: 'Pimientos rellenos de pavo y frijoles negros', snack: 'Pudding de chia y yogur griego' },
                { day: 'Jueves', breakfast: 'Sandwich de muffin ingles con huevo y espinaca', lunch: 'Bowl asiatico de tofu y arroz integral', dinner: 'Espaguetis de calabacin con camarones al ajillo', snack: 'Bolas de avena y crema de cacahuete' },
                { day: 'Viernes', breakfast: 'Avena fria con yogur, chia y bayas', lunch: 'Ensalada de frijoles y garbanzos', dinner: 'Tempeh salteado con coles de Bruselas', snack: 'Compota de pera y manzana con nueces' },
                { day: 'Sabado', breakfast: 'Omelette de espinacas y champinones', lunch: 'Sandwich integral de hummus y verduras', dinner: 'Carne de res con champinones y pasta integral', snack: 'Ensalada de sandia y queso' },
                { day: 'Domingo', breakfast: 'Pan tostado con crema de almendra y platano', lunch: 'Guiso tradicional de lentejas', dinner: 'Tilapia al horno con brocoli y zanahoria', snack: 'Almendras y manzana fresca' }
            ]
        },
        {
            id: 'w2',
            label: 'Semana 2',
            theme: 'Termogenesis y densidad proteica',
            description: 'Eleva el uso de aves, huevos y proteinas magras para aumentar saciedad y sostener dias de mayor actividad.',
            batchCooking: 'Dejar listas bases de arroz, huevos cocidos, verduras salteables y pavo porcionado.',
            swaps: ['Cambiar atun por bacalao', 'Mover los pimientos rellenos a dias de entrenamiento'],
            days: [
                { day: 'Lunes', breakfast: 'Omelette de espinacas y champinones', lunch: 'Ensalada de pasta integral con atun', dinner: 'Pollo salteado con brocoli y arroz integral', snack: 'Bolas de avena y crema de cacahuete' },
                { day: 'Martes', breakfast: 'Pan tostado con crema de almendra y bayas', lunch: 'Ensalada de frijoles, garbanzos y zanahoria', dinner: 'Carne molida de res con calabacin y cebolla', snack: 'Ensalada de sandia y queso' },
                { day: 'Miercoles', breakfast: 'Sandwich de muffin ingles con huevo revuelto', lunch: 'Ensalada de lentejas a la naranja', dinner: 'Tilapia al horno con patatas y guisantes', snack: 'Tortitas de arroz con crema de almendra' },
                { day: 'Jueves', breakfast: 'Tostada de aguacate y huevo escalfado', lunch: 'Sandwich integral con hummus, tomate y pepino', dinner: 'Camarones salteados sobre cama de espinacas', snack: 'Pudding de chia y yogur griego' },
                { day: 'Viernes', breakfast: 'Avena horneada con pera', lunch: 'Arroz caldoso con bacalao, coliflor y guisantes', dinner: 'Salmon al horno con esparragos', snack: 'Batido de yogur, bayas y lino' },
                { day: 'Sabado', breakfast: 'Avena fria con yogur y chia', lunch: 'Wrap de verduras asadas con tiras de pollo', dinner: 'Pimientos rellenos de pavo y frijoles negros', snack: 'Compota de manzana caliente con canela' },
                { day: 'Domingo', breakfast: 'Revuelto de claras, huevo entero y champinones', lunch: 'Bowl asiatico de tofu crujiente y arroz integral', dinner: 'Tempeh encebollado sobre arroz integral', snack: 'Bolas energeticas de avena' }
            ]
        },
        {
            id: 'w3',
            label: 'Semana 3',
            theme: 'Modulacion glucemica y grasas funcionales',
            description: 'Equilibra grasas utiles, pescados, aguacate y versiones de cena menos densas para mejorar estabilidad energetica.',
            batchCooking: 'Preparar snacks frios, verduras espiralizadas y porciones de pescado para horneado rapido.',
            swaps: ['Reducir pasta por calabacin en dias de baja actividad', 'Subir legumbre si el hambre intermedia aumenta'],
            days: [
                { day: 'Lunes', breakfast: 'Pan tostado con crema de cacahuete y platano', lunch: 'Ensalada de lentejas con espinacas y naranja', dinner: 'Salmon al horno con patatas y esparragos', snack: 'Batido de yogur, bayas y lino' },
                { day: 'Martes', breakfast: 'Avena fria con sandia y yogur griego', lunch: 'Bowl de tempeh, calabacin y arroz integral', dinner: 'Espaguetis de calabacin con carne de res', snack: 'Compota de pera y manzana con nueces' },
                { day: 'Miercoles', breakfast: 'Omelette de dos huevos con espinacas y cebolla', lunch: 'Wrap integral de hummus, pimientos y zanahoria', dinner: 'Pollo salteado con brocoli y salsa de soja', snack: 'Tortitas de arroz con chocolate negro' },
                { day: 'Jueves', breakfast: 'Tostada de aguacate con chia y huevo', lunch: 'Ensalada de frijoles negros y aceite de oliva', dinner: 'Camarones sobre ensalada de espinacas y aguacate', snack: 'Ensalada fresca de sandia y queso' },
                { day: 'Viernes', breakfast: 'Sandwich de muffin ingles con espinacas', lunch: 'Ensalada de pasta integral con atun y lechuga', dinner: 'Tilapia al horno con brocoli al vapor', snack: 'Pudding de chia y yogur griego' },
                { day: 'Sabado', breakfast: 'Avena horneada con pera', lunch: 'Sandwich integral con hummus y verduras asadas', dinner: 'Pimientos rellenos de pavo y frijoles negros', snack: 'Bolas de avena y crema de cacahuete' },
                { day: 'Domingo', breakfast: 'Huevos revueltos con champinones y pan integral', lunch: 'Arroz integral con bacalao y guisantes', dinner: 'Tofu salteado con coles de Bruselas', snack: 'Frutos secos surtidos y una naranja' }
            ]
        },
        {
            id: 'w4',
            label: 'Semana 4',
            theme: 'Consolidacion metabolica y alto rendimiento',
            description: 'Combina las estrategias anteriores para cerrar el primer mes con alta repetibilidad y base fuerte para mes 2.',
            batchCooking: 'Repetir lote base completo y dejar definidos swaps para el siguiente ciclo.',
            swaps: ['Cambiar salmon por camarones en una cena', 'Cambiar hummus por lentejas si se desea mas fibra'],
            days: [
                { day: 'Lunes', breakfast: 'Avena fria con yogur y frutos rojos', lunch: 'Wrap de hummus y verduras asadas', dinner: 'Pollo salteado con brocoli y arroz', snack: 'Pudding de chia' },
                { day: 'Martes', breakfast: 'Tostada de aguacate y huevo escalfado', lunch: 'Ensalada de pasta integral con atun', dinner: 'Salmon al horno con esparragos', snack: 'Bolas de avena y cacahuete' },
                { day: 'Miercoles', breakfast: 'Pan tostado con crema de almendra y pera', lunch: 'Bowl asiatico de tofu, calabacin y zanahoria', dinner: 'Carne molida de res con champinones y pasta', snack: 'Ensalada de sandia y queso' },
                { day: 'Jueves', breakfast: 'Omelette de espinacas y champinones', lunch: 'Ensalada de lentejas a la naranja', dinner: 'Espaguetis de calabacin con camarones', snack: 'Tortitas de arroz con chocolate negro' },
                { day: 'Viernes', breakfast: 'Avena horneada con manzana y canela', lunch: 'Guiso de lentejas con cebolla y zanahoria', dinner: 'Tempeh salteado con coles de Bruselas', snack: 'Batido de yogur, bayas y lino' },
                { day: 'Sabado', breakfast: 'Sandwich de muffin ingles con huevo', lunch: 'Ensalada de frijoles negros y garbanzos', dinner: 'Tilapia al horno con patatas y guisantes', snack: 'Compota de pera y manzana' },
                { day: 'Domingo', breakfast: 'Avena fria con sandia y platano', lunch: 'Arroz con bacalao, coliflor y guisantes', dinner: 'Pimientos rellenos de pavo', snack: 'Almendras y chocolate negro' }
            ]
        }
    ],
    synergies: [
        {
            title: 'Hierro + vitamina C',
            category: 'Absorcion',
            mechanism: 'La vitamina C mejora la conversion del hierro no hemo y facilita su aprovechamiento intestinal.',
            application: 'Lentejas o espinacas junto a naranja, limon o pimientos.'
        },
        {
            title: 'Almidon resistente',
            category: 'Carga glucemica',
            mechanism: 'Arroz, pasta o patata cocidos y enfriados cambian su estructura y reducen parte del impacto glucemico.',
            application: 'Pastas frias, ensaladas de arroz integral y patatas precocidas para batch cooking.'
        },
        {
            title: 'Grasa que estabiliza',
            category: 'Saciedad',
            mechanism: 'Combinar fruta o carbohidrato con grasa funcional retrasa el vaciado gastrico y suaviza la curva de energia.',
            application: 'Tostada integral con crema de almendra y platano o bowls con aguacate.'
        },
        {
            title: 'Cruciferas bien tratadas',
            category: 'Antioxidantes',
            mechanism: 'Corte, masticacion y coccion breve favorecen la activacion de compuestos protectores como los isotiocianatos.',
            application: 'Brocoli y coles salteadas al dente en vez de sobrecocidas.'
        }
    ],
    preferenceProfiles: {
        equilibrio: {
            title: 'Perfil equilibrio diario',
            summary: 'Mantener una mezcla estable entre legumbres, proteina magra y cenas moderadas. El objetivo es continuidad, no extremos.',
            notes: [
                'Usa semanas 1 y 4 como columna vertebral.',
                'Mantiene snacks saciantes sin cargar demasiado las noches.',
                'Buen punto de partida para validar adherencia real.'
            ]
        },
        rendimiento: {
            title: 'Perfil rendimiento y saciedad',
            summary: 'Refuerza semanas 2 y 4, aumenta protagonismo de pollo, pavo, huevos y bases de arroz o pasta en dias exigentes.',
            notes: [
                'Sube porcion de carbohidrato complejo en almuerzos fuertes.',
                'Deja listos snacks portatiles y proteina cocinada el domingo.',
                'Usa el modo flexible para mover cenas mas densas a dias de entrenamiento.'
            ]
        },
        ligereza: {
            title: 'Perfil ligereza digestiva',
            summary: 'Empuja el sistema hacia cenas menos densas, mas calabacin, pescado blanco, camarones y snacks frescos.',
            notes: [
                'Usa semana 3 como base y reduce noches con pasta o pavo relleno.',
                'Favorece wraps, ensaladas y bowls con carga moderada.',
                'La calidad de sueño suele mejorar cuando la carga nocturna baja.'
            ]
        }
    },
    goalProfiles: {
        bajarPeso: {
            title: 'Bajar de peso',
            summary: 'Las noches ligeras son la clave. El plan ya prioriza cenas con poca carga pero con proteína suficiente para no pasar hambre entre horas.',
            tips: [
                '🌙 Cenas: prioriza pescado, vegetales y proteína sin añadir pasta ni arroz.',
                '🌿 Almuerzos: las legumbres y las ensaladas grandes sacian con pocas calorías.',
                '🍎 Snack: elige fruta, yogur o verdura antes que los más densos.',
                '🛒 Comprar con lista evita meter cosas que no tocan y reduces gasto.'
            ]
        },
        comerSano: {
            title: 'Comer sano y mantenerse',
            summary: 'El plan es vuestra base habitual. Variedad, buena materia prima y sin complicarse demasiado.',
            tips: [
                '🔄 Rota las proteínas: no siempre pollo. Pescado, huevos, legumbres y tofu se turnan.',
                '🥦 Verdura en cada comida, aunque sea poca.',
                '🍳 Batch cooking los domingos: media hora preparando bases ahorra tiempo toda la semana.',
                '📋 Con la lista de compra se gasta menos y se tira menos comida.'
            ]
        },
        rendimiento: {
            title: 'Más energía y rendimiento',
            summary: 'Los almuerzos son los más importantes. Ahí va el mayor volumen de carbohidrato y proteína para sostener el resto del día.',
            tips: [
                '💪 Almuerzo fuerte: arroz integral, pasta o legumbres con proteína bien acompañada.',
                '☀️ Desayuno completo: avena o huevos con algo de grasa saludable, no solo café.',
                '⚡ Snack antes de entrenar: bolas de avena, plátano con crema o yogur con bayas.',
                '🌙 Cenas más ligeras cuando el día siguiente es tranquilo.'
            ]
        }
    },
    shoppingListByWeek: [
        {
            weekId: 'w1',
            categories: [
                {
                    name: '🥦 Verduras',
                    items: ['Espárragos (manojo)', 'Brócoli (1-2 cabezas)', 'Espinacas (bolsa grande)', 'Calabacín (2)', 'Pimientos variados (3-4)', 'Champiñones (250 g)', 'Coles de Bruselas (bolsa)', 'Zanahorias (bolsa)', 'Cebolla (3)', 'Ajo (cabeza)']
                },
                {
                    name: '🍎 Frutas',
                    items: ['Manzanas (4)', 'Peras (3)', 'Plátanos (4-5)', 'Bayas frescas o congeladas (300 g)', 'Naranjas (3)', 'Sandía (media pequeña)']
                },
                {
                    name: '🍗 Proteínas',
                    items: ['Salmón (2 lomos)', 'Pechuga de pollo (500 g)', 'Pavo molido (300 g)', 'Tilapia o bacalao (2 filetes)', 'Camarones (200 g)', 'Huevos (12)']
                },
                {
                    name: '🥬 Proteína vegetal',
                    items: ['Tofu firme (pack)', 'Tempeh (pack, en herbolario o supermercado eco)']
                },
                {
                    name: '🫘 Legumbres y cereales',
                    items: ['Lentejas (bote 400 g o crudas)', 'Garbanzos (bote 400 g)', 'Frijoles negros (bote 400 g)', 'Arroz integral (500 g)', 'Pasta integral (500 g)', 'Avena en copos (500 g)']
                },
                {
                    name: '🥛 Lácteos',
                    items: ['Yogur griego (pack 4-6)', 'Queso (bloque pequeño)']
                },
                {
                    name: '🫙 Despensa',
                    items: ['Pan integral (barra o rebanadas)', 'Tortillas integrales (pack 6)', 'Hummus (bote)', 'Crema de almendras o cacahuete', 'Semillas de chía', 'Lino molido', 'Aceite de oliva virgen extra', 'Chocolate negro 85% (tableta)']
                }
            ]
        },
        {
            weekId: 'w2',
            categories: [
                {
                    name: '🥦 Verduras',
                    items: ['Brócoli (2 cabezas)', 'Espinacas (bolsa grande)', 'Calabacín (2)', 'Coliflor (1)', 'Pimientos (3)', 'Champiñones (200 g)', 'Cebolla y ajo', 'Pepino (1)', 'Tomate (3-4)']
                },
                {
                    name: '🍎 Frutas',
                    items: ['Peras (3)', 'Manzanas (3)', 'Plátanos (4)', 'Bayas (300 g)', 'Sandía (mini o troceada)', 'Naranjas (2)']
                },
                {
                    name: '🍗 Proteínas',
                    items: ['Pechuga de pollo (600 g)', 'Carne molida de res extra magra (300 g)', 'Bacalao o tilapia (2 filetes)', 'Salmón (2 lomos)', 'Camarones (200 g)', 'Pavo molido (300 g)', 'Huevos (12)']
                },
                {
                    name: '🥬 Proteína vegetal',
                    items: ['Tofu firme (pack)', 'Tempeh (pack)']
                },
                {
                    name: '🫘 Legumbres y cereales',
                    items: ['Lentejas (bote)', 'Frijoles negros (bote)', 'Garbanzos (bote)', 'Arroz integral', 'Avena en copos', 'Pasta integral']
                },
                {
                    name: '🥛 Lácteos',
                    items: ['Yogur griego (pack)', 'Queso para snacks']
                },
                {
                    name: '🫙 Despensa',
                    items: ['Pan o muffins integrales', 'Tortillas integrales', 'Hummus', 'Crema de almendras', 'Aceite de coco (para saltear)', 'Semillas de chía y lino', 'Chocolate negro']
                }
            ]
        },
        {
            weekId: 'w3',
            categories: [
                {
                    name: '🥦 Verduras',
                    items: ['Espárragos', 'Brócoli (1 cabeza)', 'Espinacas (bolsa grande)', 'Calabacín (3)', 'Coles de Bruselas (bolsa)', 'Pimientos (3-4)', 'Cebolla morada y blanca', 'Aguacates (3)']
                },
                {
                    name: '🍎 Frutas',
                    items: ['Peras (4)', 'Manzanas (3)', 'Plátanos (4-5)', 'Sandía (media)', 'Naranjas (3)', 'Bayas congeladas (300 g)']
                },
                {
                    name: '🍗 Proteínas',
                    items: ['Salmón (2-3 lomos)', 'Pechuga de pollo (500 g)', 'Carne molida extra magra (300 g)', 'Camarones (200 g)', 'Tilapia o bacalao (2 filetes)', 'Pavo molido (300 g)', 'Huevos (12)']
                },
                {
                    name: '🥬 Proteína vegetal',
                    items: ['Tofu firme (pack)', 'Tempeh (pack)']
                },
                {
                    name: '🫘 Legumbres y cereales',
                    items: ['Lentejas (bote)', 'Frijoles negros (bote)', 'Arroz integral (500 g)', 'Pasta integral (500 g)', 'Avena en copos']
                },
                {
                    name: '🥛 Lácteos',
                    items: ['Yogur griego (pack 4)', 'Queso para snacks']
                },
                {
                    name: '🫙 Despensa',
                    items: ['Pan integral', 'Tortillas integrales', 'Hummus', 'Crema de cacahuete', 'Crema de almendras', 'Aceite de oliva y aceite de sésamo', 'Semillas de chía', 'Chocolate negro', 'Tortitas de arroz (pack)']
                }
            ]
        },
        {
            weekId: 'w4',
            categories: [
                {
                    name: '🥦 Verduras y frutas',
                    items: ['Brócoli (2 cabezas)', 'Espárragos', 'Espinacas (bolsa)', 'Calabacín (2)', 'Champiñones (300 g)', 'Coles de Bruselas (bolsa)', 'Coliflor pequeña', 'Cebolla y ajo', 'Manzanas (4)', 'Plátanos (4)', 'Peras (3)', 'Sandía (mini)', 'Bayas (300 g)']
                },
                {
                    name: '🍗 Proteínas',
                    items: ['Pechuga de pollo (500 g)', 'Salmón (2 lomos)', 'Carne molida extra magra (300 g)', 'Camarones (200 g)', 'Tilapia o bacalao (2 filetes)', 'Pavo molido (300 g)', 'Huevos (12)']
                },
                {
                    name: '🥬 Proteína vegetal',
                    items: ['Tofu firme (pack)', 'Tempeh (pack)']
                },
                {
                    name: '🫘 Legumbres y cereales',
                    items: ['Lentejas (bote)', 'Garbanzos (bote)', 'Frijoles negros (bote)', 'Arroz integral', 'Pasta integral', 'Avena en copos']
                },
                {
                    name: '🥛 Lácteos',
                    items: ['Yogur griego (pack 4-6)', 'Queso (bloque pequeño)']
                },
                {
                    name: '🫙 Despensa',
                    items: ['Pan integral o muffins', 'Tortillas integrales', 'Hummus', 'Crema de almendras o cacahuete', 'Aceite de oliva', 'Semillas de chía y lino molido', 'Chocolate negro 85%', 'Tortitas de arroz']
                }
            ]
        }
    ],
    engineConfig: {
        defaults: {
            maxMinutes: 35,
            minPantryMatch: 0.35,
            maxRecipeRepeats: 1,
            maxProteinRepeats: 2,
            beamWidth: 4,
            optionsPerSlot: 3
        },
        slotOrder: ['Desayuno', 'Almuerzo', 'Cena', 'Snack'],
        goalWeights: {
            bajarPeso: { ligero: 1.4, vegetal: 1.1, saciedad: 0.9, omega3: 0.8, batch: 0.3 },
            comerSano: { ligero: 0.8, vegetal: 1.0, saciedad: 1.0, omega3: 1.0, batch: 0.8 },
            rendimiento: { ligero: 0.4, vegetal: 0.7, saciedad: 1.4, omega3: 1.1, batch: 1.2 }
        }
    }
};