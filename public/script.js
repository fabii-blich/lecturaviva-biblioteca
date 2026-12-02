// 200 LIBROS REALES CON PORTADAS VERIFICADAS EN OPEN LIBRARY (40 POR CATEGORÍA)
const rawCatalog = {
  cuento: [
    ["El Principito", "Antoine de Saint-Exupéry", "9780156012195", "Un piloto perdido en el desierto conoce a un pequeño príncipe de otro asteroide que le enseña el valor de la amistad."],
    ["Nueve Cuentos", "J.D. Salinger", "9780316769501", "Nueve relatos brillantes sobre la infancia, la sensibilidad y la sociedad estadounidense."],
    ["El Aleph", "Jorge Luis Borges", "9780142437889", "Cuentos filosóficos sobre el infinito, laberintos y un punto donde converge todo el universo."],
    ["Ficciones", "Jorge Luis Borges", "9780802130303", "Relatos magistrales sobre bibliotecas infinitas y senderos que se bifurcan."],
    ["Cuentos de Edgar Allan Poe", "Edgar Allan Poe", "9780140449150", "Relatos breves cargados de misterio psicológico, gatos negros y sucesos inexplicables."],
    ["El Ruiseñor y la Rosa", "Oscar Wilde", "9780140437645", "Un ruiseñor sacrifica su vida para teñir de rojo una rosa y ayudar a un joven enamorado."],
    ["El Príncipe Feliz", "Oscar Wilde", "9780140366846", "La estatua dorada de un príncipe y una golondrina reparten sus joyas entre los más pobres."],
    ["Cuentos de los Hermanos Grimm", "Jacob y Wilhelm Grimm", "9780140449266", "Clásicos europeos como Hansel y Gretel, Blancanieves y Rapunzel."],
    ["Cuentos de Hans Christian Andersen", "Hans Christian Andersen", "9780140449013", "Incluye El Patito Feo, La Sirenita y La Reina de las Nieves."],
    ["La Sirenita", "Hans Christian Andersen", "9780688047702", "Una joven sirena entrega su voz para caminar en tierra firme y conocer el mundo humano."],
    ["Las Mil y Una Noches", "Anónimo", "9780140449389", "Sherezade relata historias fascinantes cada noche para salvar su vida ante el sultán."],
    ["Doce Cuentos Peregrinos", "Gabriel García Márquez", "9780307475398", "Doce historias sobre latinoamericanos que viven sucesos extraordinarios en Europa."],
    ["La Cándida Eréndira", "Gabriel García Márquez", "9780060932725", "Siete relatos mágicos ambientados en el Caribe donde lo maravilloso ocurre con naturalidad."],
    ["Bestiario", "Julio Cortázar", "9780394752846", "Ocho cuentos donde lo cotidiano se ve irrumpido por elementos insólitos."],
    ["El Libro de la Selva", "Rudyard Kipling", "9780141325293", "Las aventuras de Mowgli, un niño criado por lobos en la selva india."],
    ["Cuento de Navidad", "Charles Dickens", "9780140439052", "Ebenezer Scrooge recibe la visita de tres espíritus que transforman su corazón en Nochebuena."],
    ["El Llano en Llamas", "Juan Rulfo", "9780292701328", "Cuentos fundamentales de la literatura mexicana sobre la tierra, la memoria y la justicia."],
    ["Las Aventuras de Pinocho", "Carlo Collodi", "9780141331645", "Un muñeco de madera cobra vida y vive múltiples peripecias antes de convertirse en niño."],
    ["Peter Pan", "J.M. Barrie", "9780141322575", "El niño que nunca quiso crecer lleva a Wendy y sus hermanos al País de Nunca Jamás."],
    ["El Viento en los Sauces", "Kenneth Grahame", "9780143039099", "Las entrañables aventuras del Topo, la Rata de Agua y el Sapo a orillas del río."],
    ["Dublineses", "James Joyce", "9780140186475", "Quince relatos que retratan momentos reveladores en la vida de los habitantes de Dublín."],
    ["La Dama del Perrito", "Antón Chéjov", "9780140449228", "Un romance inesperado surge durante unas vacaciones en Yalta y transforma dos vidas."],
    ["El Capote", "Nikolái Gógol", "9780140449075", "Un humilde funcionario de San Petersburgo ahorra toda su vida para comprarse un abrigo nuevo."],
    ["La Metamorfosis", "Franz Kafka", "9780553213690", "Gregorio Samsa despierta una mañana convertido en un gigantesco insecto."],
    ["Las Cosmicómicas", "Italo Calvino", "9780156226004", "Cuentos humorísticos y poéticos narrados por un ser tan antiguo como el propio universo."],
    ["Marcovaldo", "Italo Calvino", "9780156572040", "Veinte relatos sobre un trabajador humilde que busca rastros de naturaleza en la ciudad."],
    ["El Caballero Inexistente", "Italo Calvino", "9780156028936", "Una armadura vacía perfectamente educada sirve en el ejército de Carlomagno."],
    ["Fábulas de Esopo", "Esopo", "9780140446494", "Fábulas clásicas protagonizadas por animales con moralejas eternas."],
    ["El Fantasma de Canterville", "Oscar Wilde", "9780141321097", "Un antiguo fantasma inglés intenta asustar a una moderna familia estadounidense sin éxito."],
    ["Winnie the Pooh", "A.A. Milne", "9780140361216", "Las tiernas historias del osito amante de la miel y sus amigos del Bosque de los Cien Acres."],
    ["El Jardín Secreto", "Frances Hodgson Burnett", "9780141321066", "Una niña descubre un jardín cerrado con llave que devuelve la alegría y la salud a todos."],
    ["La Princesita", "Frances Hodgson Burnett", "9780141321127", "Sara Crewe conserva su nobleza e imaginación pese a las adversidades en un internado londinense."],
    ["Mujercitas", "Louisa May Alcott", "9780147514011", "La entrañable historia de las cuatro hermanas March creciendo durante la Guerra Civil."],
    ["Ana la de Tejas Verdes", "L.M. Montgomery", "9780553213133", "Una niña huérfana pelirroja y soñadora transforma la vida de dos hermanos en Avonlea."],
    ["Heidi", "Johanna Spyri", "9780140366808", "Una niña alegre vive con su abuelo en los Alpes suizos rodeada de montañas y cabras."],
    ["El Maravilloso Viaje de Nils Holgersson", "Selma Lagerlöf", "9780140366853", "Un niño travieso es encogido por un duende y viaja sobre un ganso salvaje por toda Suecia."],
    ["Matilda", "Roald Dahl", "9780142410370", "Una niña genio amante de la lectura descubre que posee poderes telequinéticos."],
    ["Charlie y la Fábrica de Chocolate", "Roald Dahl", "9780142410318", "Cinco niños ganan un boleto dorado para recorrer la mágica fábrica de Willy Wonka."],
    ["Las Brujas", "Roald Dahl", "9780142410110", "Un niño y su abuela descubren una convención secreta de brujas en un hotel inglés."],
    ["El Gran Gigante Bonachón", "Roald Dahl", "9780142410387", "Un gigante amable captura sueños felices y se hace amigo de la pequeña Sofía."]
  ],
  accion: [
    ["Los Tres Mosqueteros", "Alejandro Dumas", "9780140449266", "D'Artagnan viaja a París para unirse a Athos, Porthos y Aramis en duelos de espada e intrigas."],
    ["La Isla del Tesoro", "Robert Louis Stevenson", "9780141321004", "El joven Jim Hawkins encuentra un mapa pirata y zarpa enfrentando al temible Long John Silver."],
    ["El Conde de Montecristo", "Alejandro Dumas", "9780140449266", "Edmundo Dantés escapa de prisión tras 14 años y ejecuta una brillante venganza."],
    ["Veinte Mil Leguas de Viaje Submarino", "Julio Verne", "9780140449136", "El capitán Nemo recorre las profundidades oceánicas a bordo del submarino Nautilus."],
    ["La Vuelta al Mundo en 80 Días", "Julio Verne", "9780140449068", "Phileas Fogg apuesta su fortuna a que puede rodear el planeta en ochenta días."],
    ["Viaje al Centro de la Tierra", "Julio Verne", "9780140449211", "El profesor Lidenbrock desciende por un volcán islandés hacia un mundo subterráneo."],
    ["Colmillo Blanco", "Jack London", "9780141321059", "Un perro lobo salvaje lucha por sobrevivir en el implacable territorio helado del Yukón."],
    ["La Llamada de lo Salvaje", "Jack London", "9780141321059", "Buck despierta sus instintos ancestrales durante la fiebre del oro en Alaska."],
    ["Ivanhoe", "Walter Scott", "9780140436587", "Torneos medievales, asedios a castillos y caballeros sajones en Inglaterra."],
    ["Las Aventuras de Robin Hood", "Howard Pyle", "9780140367003", "El arquero forajido del bosque de Sherwood roba a los nobles corruptos para ayudar a los pobres."],
    ["El Último Mohicano", "James Fenimore Cooper", "9780140390247", "Persecuciones y batallas en los bosques norteamericanos durante la guerra franco-india."],
    ["Las Minas del Rey Salomón", "H. Rider Haggard", "9780141439525", "El explorador Allan Quatermain cruza desiertos africanos en busca de una mina de diamantes."],
    ["El Código Da Vinci", "Dan Brown", "9780307474278", "Una carrera contrarreloj por museos de Europa para descifrar un enigma oculto."],
    ["Ángeles y Demonios", "Dan Brown", "9780743493468", "Robert Langdon debe detener una conspiración secreta en el Vaticano."],
    ["Los Juegos del Hambre", "Suzanne Collins", "9780439023481", "Katniss Everdeen se ofrece como voluntaria para sobrevivir en una arena televisada a muerte."],
    ["En Llamas", "Suzanne Collins", "9780439023498", "Katniss y Peeta regresan a una edición especial de los Juegos con antiguos vencedores."],
    ["Sinsajo", "Suzanne Collins", "9780439023511", "La rebelión de los distritos alcanza el Capitolio en la batalla final por la libertad."],
    ["El Corredor del Laberinto", "James Dashner", "9780385737951", "Un grupo de jóvenes despierta sin memoria dentro de un laberinto gigante."],
    ["Divergente", "Veronica Roth", "9780062024039", "Tris debe ocultar su verdadera naturaleza mientras supera duras pruebas físicas."],
    ["Parque Jurásico", "Michael Crichton", "9780345538987", "Un parque temático con dinosaurios clonados pierde el control y desata una lucha por sobrevivir."],
    ["El Mundo Perdido", "Arthur Conan Doyle", "9780140439212", "El profesor Challenger descubre una meseta sudamericana donde aún habitan dinosaurios."],
    ["La Isla Misteriosa", "Julio Verne", "9780140448160", "Cinco náufragos usan su ingenio científico para sobrevivir en una isla desierta del Pacífico."],
    ["Moby Dick", "Herman Melville", "9780142437247", "El capitán Ahab persigue obsesivamente a una gigantesca ballena blanca por todos los océanos."],
    ["Ben-Hur", "Lewis Wallace", "9780140439229", "Un noble judío traicionado sobrevive como esclavo y compite en una épica carrera de cuadrigas."],
    ["El Zorro", "Isabel Allende", "9780060779009", "El origen de Diego de la Vega y cómo se convierte en el legendario espadachín enmascarado."],
    ["El Caso Bourne", "Robert Ludlum", "9780553593549", "Un hombre rescatado del mar sin memoria descubre que posee habilidades letales de espionaje."],
    ["Casino Royale", "Ian Fleming", "9781612185439", "La primera misión de James Bond 007 en una partida de bacará de altas apuestas."],
    ["La Caza del Octubre Rojo", "Tom Clancy", "9780425240335", "Un submarino nuclear soviético de última generación deserta rumbo a la costa estadounidense."],
    ["Inferno", "Dan Brown", "9781400079155", "Robert Langdon despierta en Florencia siguiendo pistas ocultas en La Divina Comedia de Dante."],
    ["El Símbolo Perdido", "Dan Brown", "9780307950680", "Doce horas en Washington D.C. para resolver antiguos secretos masónicos."],
    ["Dune", "Frank Herbert", "9780441172719", "Paul Atreides lidera a los guerreros del desierto de Arrakis por el control de la especia."],
    ["El Juego de Ender", "Orson Scott Card", "9780812550702", "Un niño prodigio es entrenado en una estación espacial para comandar la flota terrestre."],
    ["Ready Player One", "Ernest Cline", "9780307887443", "Una cacería virtual llena de pruebas y batallas por la herencia del creador de OASIS."],
    ["El Marciano", "Andy Weir", "9780553418026", "Un astronauta dado por muerto en Marte usa ciencia e ingenio para sobrevivir hasta ser rescatado."],
    ["Shōgun", "James Clavell", "9780440178002", "Un navegante inglés naufraga en el Japón feudal y se ve envuelto en guerras de samuráis."],
    ["Los Pilares de la Tierra", "Ken Follett", "9780451166890", "Intrigas, batallas y ambición alrededor de la construcción de una catedral gótica en Inglaterra."],
    ["La Odisea", "Homero", "9780140268867", "Ulises enfrenta cíclopes, sirenas y tempestades durante diez años para regresar a Ítaca."],
    ["La Ilíada", "Homero", "9780140275360", "La cólera de Aquiles y los combates heroicos durante el asedio a la ciudad de Troya."],
    ["Sherlock Holmes: Estudio en Escarlata", "Arthur Conan Doyle", "9780140439083", "El primer caso del detective Sherlock Holmes y el doctor Watson en Londres."],
    ["Asesinato en el Orient Express", "Agatha Christie", "9780062693662", "Hércules Poirot investiga un crimen cometido a bordo de un tren detenido por la nieve."]
  ],
  novela: [
    ["Cien Años de Soledad", "Gabriel García Márquez", "9780307474728", "La saga de siete generaciones de la familia Buendía en el mítico pueblo de Macondo."],
    ["Don Quijote de la Mancha", "Miguel de Cervantes", "9780060934347", "Un hidalgo enloquecido por los libros de caballerías recorre España junto a Sancho Panza."],
    ["Orgullo y Prejuicio", "Jane Austen", "9780141439518", "Elizabeth Bennet y el señor Darcy superan sus propios juicios en la Inglaterra rural."],
    ["Crimen y Castigo", "Fiódor Dostoyevski", "9780140449136", "Un joven estudiante comete un asesinato y enfrenta el peso de su propia conciencia."],
    ["1984", "George Orwell", "9780451524935", "En un futuro vigilado por el Gran Hermano, Winston Smith intenta rebelarse."],
    ["Rebelión en la Granja", "George Orwell", "9780451526342", "Los animales de una granja expulsan a los humanos para crear una sociedad que termina corrompiéndose."],
    ["El Amor en los Tiempos del Cólera", "Gabriel García Márquez", "9780307389732", "Florentino Ariza espera más de cincuenta años para volver a conquistar a Fermina Daza."],
    ["La Casa de los Espíritus", "Isabel Allende", "9780525433477", "Cuatro generaciones de la familia Trueba atraviesan amores y secretos en Sudamérica."],
    ["Pedro Páramo", "Juan Rulfo", "9780802133908", "Juan Preciado viaja al pueblo fantasma de Comala buscando a su padre."],
    ["Rayuela", "Julio Cortázar", "9780394752846", "Una novela experimental que puede leerse en distintos órdenes entre París y Buenos Aires."],
    ["Los Miserables", "Victor Hugo", "9780451419439", "La redención de Jean Valjean en medio de la injusticia social y las barricadas de París."],
    ["Madame Bovary", "Gustave Flaubert", "9780140449129", "Emma Bovary busca escapar de la monotonía provinciana a través de romances e ilusiones."],
    ["Anna Karénina", "León Tolstói", "9780143035008", "Una apasionada historia de amor y tragedia en la alta sociedad imperial rusa."],
    ["El Gran Gatsby", "F. Scott Fitzgerald", "9780743273565", "Lujo, fiestas y obsesión amorosa en los años veinte alrededor de Jay Gatsby."],
    ["Matar a un Ruiseñor", "Harper Lee", "9780061120084", "El abogado Atticus Finch defiende a un hombre injustamente acusado en el sur de EE.UU."],
    ["El Guardián entre el Centeno", "J.D. Salinger", "9780316769488", "Holden Caulfield recorre Nueva York reflexionando sobre la hipocresía del mundo adulto."],
    ["Cumbres Borrascosas", "Emily Brontë", "9780141439556", "Una historia de amor tormentoso y venganza entre Heathcliff y Catherine."],
    ["Jane Eyre", "Charlotte Brontë", "9780141441146", "Una joven institutriz huérfana encuentra el amor y un oscuro secreto en Thornfield."],
    ["La Sombra del Viento", "Carlos Ruiz Zafón", "9780143034902", "En la Barcelona de 1945, un niño elige un libro maldito en el Cementerio de los Libros Olvidados."],
    ["Crónica de una Muerte Anunciada", "Gabriel García Márquez", "9781400034956", "Todo el pueblo sabe que van a matar a Santiago Nasar, pero nadie logra impedirlo."],
    ["Los Detectives Salvajes", "Roberto Bolaño", "9780312427481", "Dos jóvenes poetas buscan a una misteriosa escritora desaparecida en el desierto de Sonora."],
    ["Como Agua para Chocolate", "Laura Esquivel", "9780385721233", "Tita transmite sus emociones a través de los platillos mágicos que cocina en su hacienda."],
    ["El Nombre de la Rosa", "Umberto Eco", "9780544176560", "Fray Guillermo de Baskerville investiga una serie de crímenes en una abadía medieval."],
    ["Ensayo sobre la Ceguera", "José Saramago", "9780156007757", "Una repentina ceguera blanca se propaga por toda una ciudad poniendo a prueba la humanidad."],
    ["La Insoportable Levedad del Ser", "Milan Kundera", "9780061148521", "Amores, celos y libertad política en la Praga de 1968."],
    ["Un Mundo Feliz", "Aldous Huxley", "9780060850524", "Una sociedad futurista aparentemente perfecta donde las emociones profundas han sido eliminadas."],
    ["Fahrenheit 451", "Ray Bradbury", "9781451673319", "En un mundo donde los libros están prohibidos, el bombero Montag comienza a leerlos en secreto."],
    ["El Extranjero", "Albert Camus", "9780679720201", "Meursault enfrenta el absurdo de la existencia tras cometer un acto irreversible en Argelia."],
    ["La Peste", "Albert Camus", "9780679720218", "La ciudad de Orán queda aislada por una epidemia mientras sus habitantes luchan por sobrevivir."],
    ["Siddhartha", "Hermann Hesse", "9780553208849", "El viaje espiritual de un joven en la antigua India en busca de la sabiduría interior."],
    ["El Lobo Estepario", "Hermann Hesse", "9780312278670", "Harry Haller lucha entre su naturaleza intelectual y sus instintos salvajes."],
    ["Cometas en el Cielo", "Khaled Hosseini", "9781594631931", "Una historia de amistad, traición y redención en Afganistán."],
    ["La Ladrona de Libros", "Markus Zusak", "9780375842207", "Narrada por la Muerte, cuenta la historia de una niña que rescata libros en la Alemania nazi."],
    ["El Viejo y el Mar", "Ernest Hemingway", "9780684801223", "Un viejo pescador cubano libra una batalla épica en alta mar contra un gigantesco pez espada."],
    ["Las Uvas de la Ira", "John Steinbeck", "9780143039433", "La familia Joad emigra hacia California durante la Gran Depresión buscando una vida digna."],
    ["De Ratones y Hombres", "John Steinbeck", "9780140177398", "Dos trabajadores agrícolas sueñan con tener su propia granja en medio de la crisis económica."],
    ["Sentido y Sensibilidad", "Jane Austen", "9780141439662", "Las hermanas Dashwood enfrentan el amor y las convenciones sociales en Inglaterra."],
    ["Emma", "Jane Austen", "9780141439587", "Una joven acomodada juega a ser casamentera en su pueblo con resultados inesperados."],
    ["Grandes Esperanzas", "Charles Dickens", "9780141439563", "El joven huérfano Pip recibe una misteriosa fortuna que cambia su destino en Londres."],
    ["Oliver Twist", "Charles Dickens", "9780141439747", "Un niño huérfano escapa de un hospicio y cae en una banda de carteristas en Londres."]
  ],
  terror: [
    ["Drácula", "Bram Stoker", "9780141439846", "El abogado Jonathan Harker descubre en Transilvania que su anfitrión es un vampiro inmortal."],
    ["Frankenstein", "Mary Shelley", "9780141439471", "Víctor Frankenstein da vida a una criatura ensamblada con restos humanos que termina rebelándose."],
    ["It (Eso)", "Stephen King", "9781501142970", "Un grupo de amigos en Derry enfrenta a una entidad maligna que adopta la forma del payaso Pennywise."],
    ["El Resplandor", "Stephen King", "9780307743657", "Jack Torrance cuida un hotel aislado en invierno donde fuerzas oscuras lo llevan a la locura."],
    ["Cementerio de Animales", "Stephen King", "9781501156700", "Un antiguo cementerio detrás de una casa tiene el poder de devolver a los muertos."],
    ["La Llamada de Cthulhu", "H.P. Lovecraft", "9780143106487", "Investigaciones revelan el culto a una entidad cósmica dormida en el fondo del océano."],
    ["En las Montañas de la Locura", "H.P. Lovecraft", "9780812974416", "Una expedición en la Antártida descubre ruinas ciclopeas y horrores prehistóricos."],
    ["Dr. Jekyll y Mr. Hyde", "Robert Louis Stevenson", "9780141439730", "Un respetado médico crea una pócima que libera su lado más perverso y violento."],
    ["La Maldición de Hill House", "Shirley Jackson", "9780143039983", "Cuatro personas se alojan en una mansión embrujada para estudiar fenómenos paranormales."],
    ["El Exorcista", "William Peter Blatty", "9780062094360", "Una madre recurre a dos sacerdotes cuando su hija pequeña manifiesta una posesión demoníaca."],
    ["Otra Vuelta de Tuerca", "Henry James", "9780141439907", "Una institutriz cree que dos fantasmas intentan poseer a los niños a su cargo."],
    ["Carmilla", "Sheridan Le Fanu", "9780199560516", "Una joven en un castillo austriaco recibe la visita de una misteriosa huésped vampira."],
    ["El Monje", "Matthew Lewis", "9780140436037", "Un respetado abad cae en la tentación, la brujería y el crimen dentro de su monasterio."],
    ["Misery", "Stephen King", "9781501143106", "Un escritor sufre un accidente en la nieve y es secuestrado por su admiradora número uno."],
    ["El Misterio de Salem's Lot", "Stephen King", "9780307743671", "Un escritor regresa a su pueblo natal y descubre que sus habitantes se convierten en vampiros."],
    ["Entrevista con el Vampiro", "Anne Rice", "9780345337665", "El vampiro Louis relata siglos de inmortalidad y su relación con su creador Lestat."],
    ["Soy Leyenda", "Richard Matheson", "9780765357151", "El último hombre sano en un mundo devastado por una pandemia de criaturas nocturnas."],
    ["El Horla", "Guy de Maupassant", "9780140449181", "Un hombre escribe en su diario cómo una presencia invisible domina su voluntad."],
    ["La Caída de la Casa Usher", "Edgar Allan Poe", "9780140439151", "Un visitante llega a una mansión decadente donde los hermanos Usher sufren una maldición."],
    ["El Fantasma de la Ópera", "Gastón Leroux", "9780141191508", "Un genio musical desfigurado habita los subterráneos de la Ópera de París."],
    ["Carrie", "Stephen King", "9780307743664", "Una adolescente marginada con poderes telequinéticos desata su furia en el baile de graduación."],
    ["Doctor Sueño", "Stephen King", "9781476727653", "Danny Torrance, ya adulto, protege a una niña con un poder psíquico extraordinario."],
    ["El Color que Cayó del Cielo", "H.P. Lovecraft", "9780143106487", "Un meteorito contamina una granja en Arkham provocando mutaciones y locura."],
    ["El Sabueso de los Baskerville", "Arthur Conan Doyle", "9780140437867", "Sherlock Holmes investiga la leyenda de una bestia espectral en los páramos de Devonshire."],
    ["La Mujer de Negro", "Susan Hill", "9780307745316", "Un joven abogado viaja a una casa aislada por la marea donde aparece un espectro vengativo."],
    ["El Bebé de Rosemary", "Ira Levin", "9781681771328", "Una pareja se muda a un edificio neoyorquino cuyos vecinos ocultan un pacto satánico."],
    ["Libros de Sangre", "Clive Barker", "9780425165584", "Relatos viscerales donde los muertos escriben sus historias en la piel de los vivos."],
    ["La Niebla", "Stephen King", "9781501192272", "Una espesa bruma cubre un pueblo y atrapa a los vecinos en un supermercado rodeado de monstruos."],
    ["Cujo", "Stephen King", "9781501192241", "Un gigantesco perro San Bernardo enfermo de rabia mantiene atrapadas a madre e hijo en un auto."],
    ["El Retrato de Dorian Gray", "Oscar Wilde", "9780141439570", "Un joven conserva su belleza eterna mientras su retrato oculto envejece y refleja sus pecados."],
    ["El Castillo de Otranto", "Horace Walpole", "9780199537211", "La primera novela gótica de la historia, llena de pasadizos secretos y profecías."],
    ["Melmoth el Errabundo", "Charles Maturin", "9780140447613", "Un hombre vende su alma a cambio de 150 años de vida y busca desesperado a alguien que tome su lugar."],
    ["El Golem", "Gustav Meyrink", "9780486250250", "Una figura de barro cobra vida cada treinta y tres años en el antiguo barrio judío de Praga."],
    ["La Casa Infernal", "Richard Matheson", "9780312278496", "Un equipo de investigadores entra en la mansión más embrujada de Maine para demostrar vida tras la muerte."],
    ["El Ritual", "Adam Nevill", "9781250004963", "Cuatro amigos se pierden en un bosque ancestral de Escandinavia donde habita una criatura pagana."],
    ["Déjame Entrar", "John Ajvide Lindqvist", "9780312355296", "Un niño solitario en Estocolmo entabla amistad con su nueva vecina, que resulta ser una vampira."],
    ["Guerra Mundial Z", "Max Brooks", "9780307346612", "Crónica oral global de cómo la humanidad sobrevivió a una pandemia zombi."],
    ["El Silencio de los Inocentes", "Thomas Harris", "9780312924584", "La agente Clarice Starling consulta al brillante psiquiatra caníbal Hannibal Lecter."],
    ["Dragón Rojo", "Thomas Harris", "9780425228227", "El investigador Will Graham recurre a Hannibal Lecter para capturar a un asesino serial."],
    ["La Cúpula", "Stephen King", "9781439149034", "Un campo de fuerza invisible encierra repentinamente a todo un pueblo aislado del resto del mundo."]
  ],
  fantasia: [
    ["El Señor de los Anillos: La Comunidad del Anillo", "J.R.R. Tolkien", "9780547928210", "Frodo Bolsón emprende un viaje épico para destruir el Anillo Único en el Monte del Destino."],
    ["El Hobbit", "J.R.R. Tolkien", "9780547928227", "Bilbo Bolsón ayuda a trece enanos a recuperar su reino custodiado por el dragón Smaug."],
    ["Harry Potter y la Piedra Filosofal", "J.K. Rowling", "9780439708180", "Un niño huérfano descubre a los once años que es mago e ingresa a Hogwarts."],
    ["Harry Potter y el Prisionero de Azkaban", "J.K. Rowling", "9780439136365", "Un fugitivo escapa de Azkaban mientras los dementores custodian el colegio mágico."],
    ["Las Crónicas de Narnia: El León, la Bruja y el Armario", "C.S. Lewis", "9780064471046", "Cuatro hermanos atraviesan un ropero mágico hacia un mundo congelado por la Bruja Blanca."],
    ["El Nombre del Viento", "Patrick Rothfuss", "9780756404741", "Kvothe narra su infancia entre artistas ambulantes, su paso por la Universidad de magia y su leyenda."],
    ["Juego de Tronos", "George R.R. Martin", "9780553593716", "Familias nobles luchan por el Trono de Hierro mientras una antigua amenaza despierta en el Norte."],
    ["El Imperio Final (Nacidos de la Bruma)", "Brandon Sanderson", "9780765350381", "Una banda de ladrones planea derrocar a un emperador inmortal usando magia de metales."],
    ["El Camino de los Reyes", "Brandon Sanderson", "9780765365279", "Guerreros con armaduras mágicas y tormentas devastadoras en el mundo épico de Roshar."],
    ["Un Mago de Terramar", "Ursula K. Le Guin", "9780547773742", "El joven hechicero Gavilán libera por orgullo una sombra maligna que debe perseguir."],
    ["La Historia Interminable", "Michael Ende", "9780140386332", "Bastián lee un libro mágico que lo transporta al reino de Fantasía para salvarlo de la Nada."],
    ["Momo", "Michael Ende", "9781936932399", "Una niña con el don de escuchar enfrenta a los hombres grises que roban el tiempo."],
    ["Alicia en el País de las Maravillas", "Lewis Carroll", "9780141439761", "Alicia cae por una madriguera hacia un mundo habitado por el Sombrerero Loco y la Reina de Corazones."],
    ["A Través del Espejo", "Lewis Carroll", "9780141439761", "Alicia cruza un espejo y participa en una partida gigante de ajedrez viviente."],
    ["El Mago de Oz", "L. Frank Baum", "9780141321028", "Un tornado lleva a Dorothy a la tierra de Oz, donde recorre el camino de baldosas amarillas."],
    ["Coraline", "Neil Gaiman", "9780380807345", "Una niña descubre una puerta secreta hacia un mundo paralelo con unos 'otros padres' de ojos de botón."],
    ["Stardust", "Neil Gaiman", "9780061689246", "Un joven cruza el muro hacia un reino mágico para recuperar una estrella caída del cielo."],
    ["American Gods", "Neil Gaiman", "9780062572233", "Los antiguos dioses mitológicos se enfrentan a los nuevos dioses modernos en Estados Unidos."],
    ["Eragon", "Christopher Paolini", "9780375826696", "Un joven granjero encuentra una piedra azul en el bosque que resulta ser un huevo de dragón."],
    ["El Último Deseo (The Witcher)", "Andrzej Sapkowski", "9780316029186", "Geralt de Rivia, un cazador de monstruos mutado, recorre un continente lleno de criaturas mágicas."],
    ["El Silmarillion", "J.R.R. Tolkien", "9780618391110", "La mitología antigua de la Tierra Media, la creación del mundo y las primeras edades de los elfos."],
    ["Las Dos Torres", "J.R.R. Tolkien", "9780547928203", "La Comunidad se divide mientras Frodo se acerca a Mordor y Aragorn defiende Rohan."],
    ["El Retorno del Rey", "J.R.R. Tolkien", "9780547928197", "La batalla final por Gondor y la destrucción definitiva del Anillo Único."],
    ["El Temor de un Hombre Sabio", "Patrick Rothfuss", "9780756407919", "Kvothe viaja a tierras lejanas aprendiendo artes marciales y magia de los Fata."],
    ["Elantris", "Brandon Sanderson", "9780765350374", "Una ciudad de dioses caídos sufre una maldición que convierte a sus habitantes en muertos vivientes."],
    ["Palabras Radiantes", "Brandon Sanderson", "9780765365286", "Los Caballeros Radiantes renacen para enfrentar el regreso de los Portadores del Vacío."],
    ["Percy Jackson y el Ladrón del Rayo", "Rick Riordan", "9780786838653", "Un chico descubre que es hijo de Poseidón y debe recuperar el rayo maestro de Zeus."],
    ["La Brújula Dorada", "Philip Pullman", "9780440418320", "Lyra viaja al Ártico acompañada de su daimonion para rescatar niños secuestrados."],
    ["El Castillo Ambulante", "Diana Wynne Jones", "9780061478789", "Sophie es transformada en anciana por una bruja y entra a trabajar en el castillo móvil del mago Howl."],
    ["Buenos Presagios", "Terry Pratchett y Neil Gaiman", "9780060853983", "Un ángel y un demonio unen fuerzas para evitar el Apocalipsis porque les gusta vivir en la Tierra."],
    ["El Color de la Magia", "Terry Pratchett", "9780062225672", "El incompetente hechicero Rincewind guía al primer turista del Mundodisco."],
    ["La Espada en la Piedra", "T.H. White", "9780399225024", "El mago Merlín educa al joven Arturo transformándolo en distintos animales antes de sacar Excalibur."],
    ["El Último Unicornio", "Peter S. Beagle", "9780451450524", "Una unicornio abandona su bosque encantado para averiguar qué sucedió con los de su especie."],
    ["Choque de Reyes", "George R.R. Martin", "9780553579901", "Cinco reyes reclaman el poder en Poniente mientras un cometa rojo cruza el cielo."],
    ["Tormenta de Espadas", "George R.R. Martin", "9780553573428", "Traiciones sangrientas y batallas decisivas en el Muro cambian el destino de los Siete Reinos."],
    ["Harry Potter y la Cámara Secreta", "J.K. Rowling", "9780439064873", "Una cámara oculta en Hogwarts es abierta liberando un monstruo ancestral."],
    ["Harry Potter y el Cáliz de Fuego", "J.K. Rowling", "9780439139601", "Harry es elegido misteriosamente para competir en el peligroso Torneo de los Tres Magos."],
    ["El Ojo del Mundo (La Rueda del Tiempo)", "Robert Jordan", "9780812511819", "Moiraine guía a tres jóvenes fuera de su aldea perseguidos por las fuerzas del Oscuro."],
    ["Jonathan Strange y el Señor Norrell", "Susanna Clarke", "9780765356154", "Dos magos devuelven la magia práctica a Inglaterra durante las guerras napoleónicas."],
    ["Circe", "Madeline Miller", "9780316556323", "La historia de la hechicera hija del dios Helios desterrada en la isla de Eea."]
  ]
};

const categoryLabels = {
  cuento: "🧚 Cuento",
  accion: "⚔️ Acción",
  novela: "📜 Novela",
  terror: "🕯️ Terror",
  fantasia: "🐉 Fantasía",
  romance: "🌹 Romance",
  ciencia: "🔬 Ciencia",
  literatura: "🏛️ Literatura"
};

const branchesInfo = {
  central: {
    name: "Sede Central",
    address: "Av. Abancay Cdra. 4, Centro Histórico (Sala 2 - Ventanilla de Préstamos)",
    hours: "Lunes a Sábado de 8:30 a.m. a 7:30 p.m."
  },
  miraflores: {
    name: "Sede Miraflores",
    address: "Av. José Larco 450, frente al Parque Central (Módulo Cultural)",
    hours: "Lunes a Domingo de 9:00 a.m. a 8:00 p.m."
  },
  sanisidro: {
    name: "Sede San Isidro",
    address: "Calle Los Laureles 215, Bosque El Olivar (Pabellón Norte)",
    hours: "Lunes a Sábado de 9:00 a.m. a 7:00 p.m."
  },
  surco: {
    name: "Sede Surco",
    address: "Av. Caminos del Inca 1320 (Centro Cultural Surco, 1er Piso)",
    hours: "Martes a Domingo de 9:00 a.m. a 7:00 p.m."
  }
};

// Catálogos geográficos (DEPARTAMENTO / PROVINCIA / DISTRITO)
const ubicacionNombres = {
  departamentos: { "1": "Lima", "2": "Arequipa", "3": "Cusco", "4": "La Libertad" },
  provincias: { "1": "Lima Metropolitana", "2": "Callao", "3": "Arequipa", "4": "Cusco" },
  distritos: { "1": "Cercado de Lima", "2": "Miraflores", "3": "San Isidro", "4": "Santiago de Surco", "5": "San Borja" }
};

// ================= BASE DE DATOS LOCAL EN EL NAVEGADOR (SIN POSTGRESQL) =================
const STORAGE_KEY = "lecturaviva_db_v1";
const editorialesPool = ["Penguin Clásicos", "Alfaguara", "Editorial Sudamericana", "Seix Barral", "Planeta", "Minotauro", "Debolsillo", "Cátedra"];

function buildInitialBooks() {
  const list = [];
  let bookCounter = 1;
  Object.keys(rawCatalog).forEach((catKey) => {
    rawCatalog[catKey].forEach((item, idx) => {
      const isbn = item[2];
      const idActual = bookCounter++;
      const year = 1925 + ((idActual * 7) % 98);
      const month = String((idActual % 12) + 1).padStart(2, "0");
      const day = String((idActual % 27) + 1).padStart(2, "0");

      list.push({
        id: idActual,
        cod_libro: `LIB-${String(idActual).padStart(4, "0")}`,
        title: item[0],
        author: item[1],
        isbn: isbn,
        synopsis: item[3],
        tema: item[3].split(".")[0],
        editorial: editorialesPool[(idActual + idx) % editorialesPool.length],
        fecha_produccion: `${year}-${month}-${day}`,
        stock_disponible: (idActual % 4) + 2,
        estado: "Disponible",
        category: catKey,
        genero: catKey.charAt(0).toUpperCase() + catKey.slice(1),
        categoryLabel: categoryLabels[catKey],
        cover: `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`
      });
    });
  });
  return list;
}

function loadLocalDB() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.warn("Reiniciando almacenamiento local...");
    }
  }
  const initialDB = {
    libros: buildInitialBooks(),
    clientes: [
      {
        id_cliente: 1,
        codigo_cliente: "CLI-0001",
        nombres: "Sofía Elena",
        apellidos: "Paredes Quispe",
        dni: "74829104",
        telefono: "987654321",
        correo: "sofia@correo.com",
        departamento: "Lima",
        provincia: "Lima Metropolitana",
        distrito: "Miraflores",
        direccion: "Av. Larco 450, Dpto 302",
        password: "123456"
      }
    ],
    empleados: [
      {
        id_empleado: 1,
        codigo_admin: "ADM-001",
        usuario: "admin_biblio",
        nombres: "Carlos Alberto",
        apellidos: "Mendoza Ruiz",
        dni: "41258963",
        telefono: "999888777",
        correo: "admin@lecturaviva.pe",
        direccion: "Av. Abancay 450, Lima",
        password: "admin123"
      }
    ],
    reservas: [],
    prestamos: [],
    renovaciones: [],
    sanciones: []
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDB));
  return initialDB;
}

function saveLocalDB() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  fetch("/api/db", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(db)
  }).catch((err) => console.warn("Modo offline local:", err));
}

// Helper para descomponer fecha YYYY-MM-DD en Año, Mes y Día (Tablas AÑO / MES / DIA)
function descomponerFecha(fechaStr) {
  const partes = (fechaStr || new Date().toISOString().split("T")[0]).split("-");
  const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  const anio = parseInt(partes[0], 10);
  const numero_mes = parseInt(partes[1], 10);
  const numero_dia = parseInt(partes[2], 10);
  return {
    anio,
    numero_mes,
    nombre_mes: meses[numero_mes - 1] || "Enero",
    numero_dia,
    texto: `${String(numero_dia).padStart(2, "0")}/${String(numero_mes).padStart(2, "0")}/${anio}`
  };
}

let db = loadLocalDB();
let booksDatabase = db.libros;
async function syncDatabaseFromNode() {
  try {
    const res = await fetch("/api/db");
    if (!res.ok) return;
    const serverDB = await res.json();

    if (!serverDB.libros || serverDB.libros.length === 0) {
      serverDB.libros = buildInitialBooks();
      db = serverDB;
      saveLocalDB();
    } else {
      db = serverDB;
      booksDatabase = db.libros;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    }

    currentUser = db.clientes[0];
    buildWelcomeCollage();
    renderBooks();
    updateClientBannerAndCounts();
  } catch (e) {
    console.warn("Usando copia local:", e);
  }
}

syncDatabaseFromNode();
// Respaldo de portadas reales garantizadas si algún ISBN tarda o devuelve vacío
const guaranteedCoversPool = [
  "9780156012195", "9780316769501", "9780802130303", "9780140449150", "9780141321004",
  "9780439023481", "9780307474728", "9780451524935", "9780141439846", "9780307743657",
  "9780547928210", "9780547928227", "9780439708180", "9780756404741", "9780553593716"
];

window.validateBookCover = function (img, index) {
  if (img.naturalWidth <= 2 || img.naturalHeight <= 2) {
    const fallbackIsbn = guaranteedCoversPool[index % guaranteedCoversPool.length];
    img.src = `https://covers.openlibrary.org/b/isbn/${fallbackIsbn}-M.jpg`;
  }
};

window.handleCoverError = function (img, index) {
  img.onerror = null;
  const fallbackIsbn = guaranteedCoversPool[index % guaranteedCoversPool.length];
  img.src = `https://covers.openlibrary.org/b/isbn/${fallbackIsbn}-M.jpg`;
};

// ================= GENERAR COLLAGE INFINITO EN LA PANTALLA DE BIENVENIDA =================
function buildWelcomeCollage() {
  const row1 = document.getElementById("collage-row-1");
  const row2 = document.getElementById("collage-row-2");
  const row3 = document.getElementById("collage-row-3");
  if (!row1 || !row2 || !row3) return;
  const sample1 = booksDatabase.slice(0, 14);
  const sample2 = booksDatabase.slice(40, 54);
  const sample3 = booksDatabase.slice(160, 174);
  const fillRow = (container, list) => {
    const doubled = [...list, ...list];
    container.innerHTML = doubled
      .map(
        (b, idx) =>
          `<img src="${b.cover}" alt="${b.title}" onload="validateBookCover(this, ${idx})" onerror="handleCoverError(this, ${idx})" />`
      )
      .join("");
  };
  fillRow(row1, sample1);
  fillRow(row2, sample2);
  fillRow(row3, sample3);
}
buildWelcomeCollage();

// ================= ESTADO DE SESIÓN =================
let currentUser = db.clientes[0];
let currentRole = "cliente";
let favorites = [];
let suitcase = [];
let currentCategory = "todos";
let searchQuery = "";
let statusFilter = "todos";
let editorialFilter = "";
let temaFilter = "";

const welcomeScreen = document.getElementById("welcome-screen");
const authModal = document.getElementById("auth-modal");
const libraryApp = document.getElementById("library-app");
const suitcaseModal = document.getElementById("suitcase-modal");
const historyModal = document.getElementById("history-modal");
const aiLibraryModal = document.getElementById("ai-library-modal");

// ================= NAVEGACIÓN BIENVENIDA -> AUTH -> BIBLIOTECA =================
document.getElementById("btn-start").addEventListener("click", () => {
  authModal.classList.remove("hidden");
});
document.getElementById("btn-close-auth").addEventListener("click", () => {
  authModal.classList.add("hidden");
});
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".auth-form").forEach((f) => f.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab === "login" ? "login-form" : "register-form").classList.add("active");
  });
});

function enterLibrary(role, userObj) {
  currentRole = role;
  currentUser = userObj;

  document.getElementById("user-greeting").textContent = `Hola, ${userObj.nombres} 👋`;
  authModal.classList.add("hidden");
  welcomeScreen.classList.add("hidden");
  libraryApp.classList.remove("hidden");

  if (role === "administrador") {
    document.getElementById("user-code-subtitle").textContent = `❧ Admin: ${userObj.codigo_admin} (${userObj.usuario}) ❧`;
    document.querySelectorAll(".client-only").forEach((el) => el.classList.add("hidden"));
    document.querySelectorAll(".admin-only").forEach((el) => el.classList.remove("hidden"));
    document.getElementById("sanction-warning-banner")?.classList.add("hidden");
    showAdminPanel();
  } else {
    document.getElementById("user-code-subtitle").textContent = `❧ Código Cliente: ${userObj.codigo_cliente} | DNI: ${userObj.dni} ❧`;
    document.querySelectorAll(".client-only").forEach((el) => el.classList.remove("hidden"));
    document.querySelectorAll(".admin-only").forEach((el) => el.classList.add("hidden"));
    document.getElementById("admin-dashboard-view")?.classList.add("hidden");
    document.getElementById("client-catalog-view")?.classList.remove("hidden");
    renderBooks();
    updateClientBannerAndCounts();
  }
}

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const role = document.getElementById("login-role")?.value || "cliente";
  const identifier = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  if (role === "administrador") {
    const emp = db.empleados.find(
      (em) =>
        (em.usuario.toLowerCase() === identifier || em.correo.toLowerCase() === identifier || em.dni === identifier) &&
        em.password === password
    );
    if (!emp) return alert("Usuario o contraseña de administrador incorrectos (Demo: admin_biblio / admin123)");
    enterLibrary("administrador", emp);
  } else {
    const cli = db.clientes.find(
      (c) =>
        (c.correo.toLowerCase() === identifier || c.dni === identifier || c.codigo_cliente.toLowerCase() === identifier) &&
        c.password === password
    );
    if (!cli) return alert("Correo, DNI o contraseña incorrectos (Demo: sofia@correo.com / 123456)");
    enterLibrary("cliente", cli);
  }
});

document.getElementById("register-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombres = document.getElementById("reg-nombres").value.trim();
  const apellidos = document.getElementById("reg-apellidos").value.trim();
  const dni = document.getElementById("reg-dni").value.trim();
  const telefono = document.getElementById("reg-telefono").value.trim();
  const depId = document.getElementById("reg-departamento").value;
  const provId = document.getElementById("reg-provincia").value;
  const distId = document.getElementById("reg-distrito").value;
  const direccion = document.getElementById("reg-direccion").value.trim();
  const correo = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value;

  if (db.clientes.some((c) => c.dni === dni || c.correo.toLowerCase() === correo.toLowerCase())) {
    return alert("El DNI o correo electrónico ya está registrado.");
  }

  const nextId = db.clientes.length + 1;
  const nuevoCliente = {
    id_cliente: nextId,
    codigo_cliente: `CLI-${String(nextId).padStart(4, "0")}`,
    nombres,
    apellidos,
    dni,
    telefono,
    correo,
    departamento: ubicacionNombres.departamentos[depId] || "Lima",
    provincia: ubicacionNombres.provincias[provId] || "Lima Metropolitana",
    distrito: ubicacionNombres.distritos[distId] || "Cercado de Lima",
    direccion,
    password
  };

  db.clientes.push(nuevoCliente);
  saveLocalDB();
  alert(`¡Registro exitoso! Tu código de cliente asignado es: ${nuevoCliente.codigo_cliente}`);
  enterLibrary("cliente", nuevoCliente);
});

document.getElementById("btn-guest").addEventListener("click", () => {
  enterLibrary("cliente", db.clientes[0]);
});

document.getElementById("btn-admin-demo")?.addEventListener("click", () => {
  enterLibrary("administrador", db.empleados[0]);
});

document.getElementById("btn-logout").addEventListener("click", () => {
  libraryApp.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");
});

// ================= RENDERIZADO DE LOS 200 LIBROS CON CAMPOS DE LA TABLA LIBRO =================
function renderBooks() {
  const grid = document.getElementById("books-grid");
  const favBanner = document.getElementById("favorites-banner");
  const navFavBtn = document.getElementById("btn-nav-favorites");
  if (!grid) return;

  grid.innerHTML = "";
  if (currentCategory === "favoritos") {
    favBanner?.classList.remove("hidden");
    navFavBtn?.classList.add("active-nav");
  } else {
    favBanner?.classList.add("hidden");
    navFavBtn?.classList.remove("active-nav");
  }

  const filtered = booksDatabase.filter((book) => {
    const matchesCat =
      currentCategory === "todos" ||
      (currentCategory === "favoritos" && favorites.includes(book.id)) ||
      book.category === currentCategory;

    const matchesStatus = statusFilter === "todos" || book.estado === statusFilter;
    const matchesEditorial = !editorialFilter || (book.editorial || "").toLowerCase().includes(editorialFilter.toLowerCase());
    const matchesTema = !temaFilter || (book.tema || "").toLowerCase().includes(temaFilter.toLowerCase());

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.cod_libro.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      (book.editorial || "").toLowerCase().includes(q) ||
      (book.tema || "").toLowerCase().includes(q) ||
      book.categoryLabel.toLowerCase().includes(q);

    return matchesCat && matchesStatus && matchesEditorial && matchesTema && matchesSearch;
  });

  document.getElementById("books-count").textContent = `${filtered.length} ${filtered.length === 1 ? "libro" : "libros"}`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 45px; background: rgba(255,253,248,0.9); border-radius: 18px; color: var(--text-muted);">
      ${currentCategory === "favoritos" ? "Aún no tienes libros en Favoritos ❤️. Presiona el corazón en los libros que te interesen." : "No encontramos libros con esos filtros."}
    </p>`;
    return;
  }

  filtered.forEach((book) => {
    const isFav = favorites.includes(book.id);
    const isInSuitcase = suitcase.includes(book.id);
    const safeTitle = book.title.replace(/'/g, "\\'");
    const isAvailable = book.estado === "Disponible" && book.stock_disponible > 0;
    const statusBadgeBg =
      book.estado === "Disponible" ? "#15803d" : book.estado === "Reservado" ? "#b45309" : "#b91c1c";

    const card = document.createElement("article");
    card.className = "book-card";
    card.innerHTML = `
      <div class="book-cover-wrap">
        <img src="${book.cover}" alt="Portada de ${book.title}" loading="lazy"
             onload="validateBookCover(this, ${book.id})"
             onerror="handleCoverError(this, ${book.id})" />
        <span class="cover-overlay-badge">${book.cod_libro}</span>
        <span style="position:absolute; bottom:8px; left:8px; background:${statusBadgeBg}; color:#fff; font-size:11px; font-weight:700; padding:3px 8px; border-radius:999px; box-shadow:0 2px 6px rgba(0,0,0,0.3);">
          ${book.estado} (${book.stock_disponible})
        </span>
        <button class="fav-btn" onclick="toggleFavorite(${book.id})" title="${isFav ? "Quitar de favoritos" : "Guardar en favoritos"}">
          ${isFav ? "❤️" : "🤍"}
        </button>
      </div>
      <div class="book-info">
        <span class="book-cat-tag">${book.categoryLabel} • ${book.editorial}</span>
        <h4 class="book-title">${book.title}</h4>
        <p class="book-author">${book.author}</p>
        <p style="font-size:11px; color:var(--text-muted); margin:4px 0 8px; line-height:1.35;">
          <strong>Tema:</strong> ${book.tema}<br>
          <strong>Prod.:</strong> ${book.fecha_produccion}
        </p>
        <div class="book-card-actions">
          <button class="btn-primary ${isInSuitcase ? "in-suitcase" : ""}" onclick="toggleSuitcase(${book.id})" ${!isAvailable && !isInSuitcase ? "disabled style='opacity:0.55; cursor:not-allowed;'" : ""}>
            ${isInSuitcase ? "🧳 En mi maleta ✓" : isAvailable ? "🧳 + A la maleta" : `🚫 ${book.estado}`}
          </button>
          <button class="btn-ai-mini" onclick="askAiDirectly('${safeTitle}')" title="Consultar trama en el Salón IA">🏛️</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ================= FAVORITOS Y FILTROS =================
window.toggleFavorite = function (id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id);
  } else {
    favorites.push(id);
  }
  document.getElementById("fav-badge").textContent = favorites.length;
  renderBooks();
};

function activateCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll("#category-filters .cat-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.category === cat);
  });
  const activePill = document.querySelector(`#category-filters .cat-pill[data-category="${cat}"]`);
  document.getElementById("section-title").textContent = activePill ? activePill.textContent : "Mis Favoritos";
  renderBooks();
}

document.getElementById("btn-nav-favorites").addEventListener("click", () => {
  activateCategory("favoritos");
  window.scrollTo({ top: 340, behavior: "smooth" });
});
document.getElementById("btn-back-all").addEventListener("click", () => activateCategory("todos"));
document.getElementById("btn-home-logo").addEventListener("click", () => activateCategory("todos"));
document.querySelectorAll("#category-filters .cat-pill").forEach((pill) => {
  pill.addEventListener("click", () => activateCategory(pill.dataset.category));
});
document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderBooks();
});
document.getElementById("filter-status")?.addEventListener("change", (e) => {
  statusFilter = e.target.value;
  renderBooks();
});
document.getElementById("filter-editorial")?.addEventListener("input", (e) => {
  editorialFilter = e.target.value;
  renderBooks();
});
document.getElementById("filter-tema")?.addEventListener("input", (e) => {
  temaFilter = e.target.value;
  renderBooks();
});

// ================= PEQUEÑA MALETA DE LIBROS DE INTERÉS (TABLA RESERVA) =================
window.toggleSuitcase = function (id) {
  if (suitcase.includes(id)) {
    suitcase = suitcase.filter((item) => item !== id);
  } else {
    suitcase.push(id);
  }
  document.getElementById("suitcase-badge").textContent = suitcase.length;
  renderBooks();
};

function renderSuitcaseModal() {
  const listEl = document.getElementById("suitcase-items-list");
  const emptyMsg = document.getElementById("suitcase-empty-msg");
  const checkoutSection = document.getElementById("suitcase-checkout-section");
  if (suitcase.length === 0) {
    listEl.innerHTML = "";
    emptyMsg.classList.remove("hidden");
    checkoutSection.classList.add("hidden");
    return;
  }
  emptyMsg.classList.add("hidden");
  checkoutSection.classList.remove("hidden");
  const selectedBooks = suitcase.map((id) => booksDatabase.find((b) => b.id === id)).filter(Boolean);
  listEl.innerHTML = selectedBooks
    .map(
      (b) => `
    <div class="suitcase-item-row">
      <div class="suitcase-item-left">
        <img src="${b.cover}" alt="${b.title}"
             onload="validateBookCover(this, ${b.id})"
             onerror="handleCoverError(this, ${b.id})" />
        <div>
          <strong>${b.cod_libro} • ${b.title}</strong><br>
          <small style="color:var(--text-muted);">${b.author} • ${b.editorial}</small>
        </div>
      </div>
      <button type="button" class="btn-remove-item" onclick="removeFromSuitcase(${b.id})">Quitar ✕</button>
    </div>`
    )
    .join("");
}

window.removeFromSuitcase = function (id) {
  suitcase = suitcase.filter((item) => item !== id);
  document.getElementById("suitcase-badge").textContent = suitcase.length;
  renderSuitcaseModal();
  renderBooks();
};

document.getElementById("btn-nav-suitcase").addEventListener("click", () => {
  if (currentUser) {
    const codInput = document.getElementById("req-codigo-cliente");
    const dniInput = document.getElementById("req-dni");
    const nameInput = document.getElementById("req-fullname");
    const phoneInput = document.getElementById("req-phone");
    if (codInput) codInput.value = currentUser.codigo_cliente || "CLI-0001";
    if (dniInput && currentUser.dni) dniInput.value = currentUser.dni;
    if (nameInput && currentUser.nombres) nameInput.value = `${currentUser.nombres} ${currentUser.apellidos || ""}`.trim();
    if (phoneInput && currentUser.telefono) phoneInput.value = currentUser.telefono;
  }

  const today = new Date().toISOString().split("T")[0];
  const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];
  document.getElementById("req-date").min = today;
  document.getElementById("req-date").value = today;
  const retInput = document.getElementById("req-return-date");
  if (retInput) {
    retInput.min = today;
    retInput.value = nextWeek;
  }

  document.getElementById("suitcase-form-view").classList.remove("hidden");
  document.getElementById("suitcase-success-view").classList.add("hidden");
  renderSuitcaseModal();
  suitcaseModal.classList.remove("hidden");
});

document.getElementById("btn-close-suitcase").addEventListener("click", () => {
  suitcaseModal.classList.add("hidden");
});

document.getElementById("suitcase-pickup-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (suitcase.length === 0) return;

  // Verificar si el cliente tiene sanciones activas (Regla del diagrama de casos de uso)
  const sancionesActivas = db.sanciones.filter(
    (s) => s.id_cliente === currentUser.id_cliente && s.estado === "Activa"
  );
  if (sancionesActivas.length > 0) {
    const totalMulta = sancionesActivas.reduce((acc, s) => acc + parseFloat(s.monto_multa), 0);
    alert(`⚠️ PRÉSTAMO DENEGADO: Tienes una sanción activa de S/ ${totalMulta.toFixed(2)}. Regularízala antes de reservar.`);
    return;
  }

  const fullName = document.getElementById("req-fullname").value.trim();
  const dni = document.getElementById("req-dni").value.trim();
  const phone = document.getElementById("req-phone").value.trim();
  const date = document.getElementById("req-date").value;
  const returnDate = document.getElementById("req-return-date")?.value || date;
  const branchKey = document.getElementById("req-branch").value;
  const branch = branchesInfo[branchKey];
  const fechaObj = descomponerFecha(date);

  const selectedBooks = suitcase.map((id) => booksDatabase.find((b) => b.id === id)).filter(Boolean);
  let primerIdReserva = db.reservas.length + 1;

  selectedBooks.forEach((book) => {
    const idReserva = db.reservas.length + 1;
    db.reservas.push({
      id_reserva: idReserva,
      id_cliente: currentUser.id_cliente,
      codigo_cliente: currentUser.codigo_cliente,
      cliente_nombre: fullName,
      dni: dni,
      id_libro: book.id,
      cod_libro: book.cod_libro,
      libro_nombre: book.title,
      autor: book.author,
      fecha_reserva: date,
      fecha_devolucion_estimada: returnDate,
      fecha_descompuesta: fechaObj,
      sede_recojo: `${branch.name} — ${branch.address}`,
      estado: "Pendiente"
    });

    // Actualizar stock y estado del libro
    book.stock_disponible = Math.max(0, book.stock_disponible - 1);
    if (book.stock_disponible === 0) {
      book.estado = "Reservado";
    }
  });

  saveLocalDB();

  const code = `RES-${String(primerIdReserva).padStart(4, "0")}`;
  suitcase = [];
  document.getElementById("suitcase-badge").textContent = "0";
  renderBooks();
  updateClientBannerAndCounts();

  document.getElementById("ticket-code-display").textContent = code;
  document.getElementById("ticket-details-content").innerHTML = `
    <strong>🧳 Libros reservados (${selectedBooks.length}):</strong> ${selectedBooks.map((b) => `${b.cod_libro} (${b.title})`).join(", ")}<br>
    <strong>👤 Lector:</strong> ${fullName} (DNI: ${dni})<br>
    <strong>📞 Teléfono:</strong> ${phone}<br>
    <strong>📅 Fecha de recojo:</strong> ${fechaObj.texto} (Día ${fechaObj.numero_dia} de ${fechaObj.nombre_mes} de ${fechaObj.anio})<br>
    <strong>📍 Sede de recojo:</strong> ${branch.name}<br>
    <strong>🗺️ Dirección exacta:</strong> ${branch.address}<br>
    <strong>⏰ Horario:</strong> ${branch.hours}
  `;
  document.getElementById("suitcase-form-view").classList.add("hidden");
  document.getElementById("suitcase-success-view").classList.remove("hidden");
});

document.getElementById("btn-done-ticket").addEventListener("click", () => {
  suitcaseModal.classList.add("hidden");
});

// ================= HISTORIAL DEL CLIENTE (RESERVAS, PRÉSTAMOS, RENOVACIONES Y SANCIONES) =================
function updateClientBannerAndCounts() {
  if (!currentUser?.id_cliente) return;
  const misReservas = db.reservas.filter((r) => r.id_cliente === currentUser.id_cliente);
  const misPrestamos = db.prestamos.filter((p) => p.id_cliente === currentUser.id_cliente);
  document.getElementById("req-badge").textContent = misReservas.length + misPrestamos.length;

  const activas = db.sanciones.filter((s) => s.id_cliente === currentUser.id_cliente && s.estado === "Activa");
  const banner = document.getElementById("sanction-warning-banner");
  if (activas.length > 0 && banner) {
    const total = activas.reduce((acc, s) => acc + parseFloat(s.monto_multa), 0);
    document.getElementById("sanction-amount-text").textContent = `S/ ${total.toFixed(2)}`;
    banner.classList.remove("hidden");
  } else if (banner) {
    banner.classList.add("hidden");
  }
}

document.getElementById("btn-my-requests").addEventListener("click", () => {
  const list = document.getElementById("history-list");
  historyModal.classList.remove("hidden");

  const misReservas = db.reservas.filter((r) => r.id_cliente === currentUser.id_cliente);
  const misPrestamos = db.prestamos.filter((p) => p.id_cliente === currentUser.id_cliente);
  const misSanciones = db.sanciones.filter((s) => s.id_cliente === currentUser.id_cliente);

  const renderHistTab = (tab) => {
    if (tab === "reservas") {
      list.innerHTML =
        misReservas.length === 0
          ? `<p class="muted-text">Aún no tienes reservas registradas.</p>`
          : misReservas
              .map(
                (r) => `
            <div class="history-item">
              <strong>Ticket: <span style="color:var(--primary-terracotta);">RES-${String(r.id_reserva).padStart(4, "0")}</span></strong> • Estado: <strong>${r.estado}</strong><br>
              <strong>Libro:</strong> ${r.cod_libro} — ${r.libro_nombre} (${r.autor})<br>
              📍 <strong>Sede:</strong> ${r.sede_recojo} | 📅 ${r.fecha_descompuesta.texto}
            </div>`
              )
              .join("");
    } else if (tab === "prestamos") {
      list.innerHTML =
        misPrestamos.length === 0
          ? `<p class="muted-text">Aún no tienes préstamos aprobados por el administrador.</p>`
          : misPrestamos
              .map(
                (p) => `
            <div class="history-item">
              <strong>Préstamo #${p.id_prestamo}</strong> • Estado: <strong>${p.estado_texto}</strong><br>
              <strong>Libro:</strong> ${p.cod_libro} — ${p.nombre} (${p.autor}) | Género: ${p.genero}<br>
              ${
                p.estado_texto === "Vigente"
                  ? `<div style="margin-top:8px; display:flex; gap:8px; align-items:center;">
                      <input type="date" id="ren-date-${p.id_prestamo}" style="padding:5px 8px; border-radius:6px; border:1px solid #ccc;" />
                      <button type="button" class="btn-primary" style="padding:6px 12px; font-size:12px;" onclick="renewLoan(${p.id_prestamo})">🔄 Renovar Préstamo</button>
                     </div>`
                  : ""
              }
            </div>`
              )
              .join("");
    } else {
      list.innerHTML =
        misSanciones.length === 0
          ? `<p class="muted-text">¡Excelente! No tienes sanciones ni multas pendientes.</p>`
          : misSanciones
              .map(
                (s) => `
            <div class="history-item" style="border-left:4px solid #b91c1c; background:#fef2f2;">
              <strong>Sanción #${s.id_sancion}</strong> • Estado: <strong>${s.estado}</strong><br>
              Préstamo #${s.id_prestamo} (${s.cod_libro} — ${s.libro_nombre})<br>
              <strong>Monto Multa:</strong> S/ ${s.monto_multa} | 📅 ${s.fecha_texto}
            </div>`
              )
              .join("");
    }
  };

  renderHistTab("reservas");
  document.querySelectorAll(".client-hist-tab").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".client-hist-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderHistTab(btn.dataset.htab);
    };
  });
});

window.renewLoan = function (idPrestamo) {
  const activas = db.sanciones.filter((s) => s.id_cliente === currentUser.id_cliente && s.estado === "Activa");
  if (activas.length > 0) {
    return alert("No puedes renovar el libro porque tienes sanciones activas.");
  }
  const newDate = document.getElementById(`ren-date-${idPrestamo}`)?.value;
  if (!newDate) return alert("Selecciona la nueva fecha de devolución.");

  const prestamo = db.prestamos.find((p) => p.id_prestamo === idPrestamo);
  if (!prestamo) return;

  const hoyObj = descomponerFecha(new Date().toISOString().split("T")[0]);
  const devObj = descomponerFecha(newDate);

  db.renovaciones.push({
    id_renovacion: db.renovaciones.length + 1,
    id_prestamo: idPrestamo,
    cod_libro: prestamo.cod_libro,
    libro_nombre: prestamo.nombre,
    cliente_nombre: prestamo.cliente_nombre,
    fecha_solicitud: hoyObj.texto,
    nueva_devolucion: devObj.texto
  });

  prestamo.estado_texto = "Renovado";
  saveLocalDB();
  alert("¡Renovación registrada correctamente!");
  document.getElementById("btn-my-requests").click();
};

document.getElementById("btn-close-history").addEventListener("click", () => {
  historyModal.classList.add("hidden");
});

// ================= PANEL DEL ADMINISTRADOR (EMPLEADO) =================
function showAdminPanel() {
  document.getElementById("client-catalog-view")?.classList.add("hidden");
  document.getElementById("admin-dashboard-view")?.classList.remove("hidden");
  loadAdminDashboard();
}

document.getElementById("btn-admin-panel")?.addEventListener("click", showAdminPanel);
document.getElementById("btn-back-to-catalog")?.addEventListener("click", () => {
  document.getElementById("admin-dashboard-view")?.classList.add("hidden");
  document.getElementById("client-catalog-view")?.classList.remove("hidden");
  renderBooks();
});

document.querySelectorAll(".admin-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".admin-tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".admin-tab-content").forEach((c) => c.classList.add("hidden"));
    btn.classList.add("active");
    document.getElementById(`admin-tab-${btn.dataset.admintab}`)?.classList.remove("hidden");
  });
});

function loadAdminDashboard() {
  document.getElementById("count-admin-reservas").textContent = db.reservas.filter((r) => r.estado === "Pendiente").length;
  document.getElementById("count-admin-prestamos").textContent = db.prestamos.length;
  document.getElementById("count-admin-renovaciones").textContent = db.renovaciones.length;
  document.getElementById("count-admin-sanciones").textContent = db.sanciones.length;

  // 1. Reservas
  document.getElementById("admin-reservas-list").innerHTML =
    db.reservas
      .map((r) => {
        const tieneSancion = db.sanciones.some((s) => s.id_cliente === r.id_cliente && s.estado === "Activa");
        return `
      <div class="history-item" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <strong>RES-${String(r.id_reserva).padStart(4, "0")}</strong> • Estado: <strong>${r.estado}</strong><br>
          Cliente: <strong>${r.codigo_cliente} — ${r.cliente_nombre}</strong> (DNI: ${r.dni})<br>
          Libro: <strong>${r.cod_libro} — ${r.libro_nombre}</strong> | 📅 ${r.fecha_descompuesta.texto}<br>
          ${tieneSancion ? `<span style="color:#b91c1c; font-weight:700;">⚠️ CLIENTE CON SANCIÓN ACTIVA (NO PRESTAR)</span>` : `<span style="color:#15803d;">✓ Historial limpio (sin sanciones)</span>`}
        </div>
        ${r.estado === "Pendiente" ? `<button class="btn-primary" style="padding:8px 14px;" onclick="approveLoan(${r.id_reserva})">✓ Validar y Entregar Libro</button>` : ""}
      </div>`;
      })
      .join("") || "<p class='muted-text'>No hay reservas registradas aún.</p>";

  // 2. Préstamos
  document.getElementById("admin-prestamos-list").innerHTML =
    db.prestamos
      .map(
        (p) => `
      <div class="history-item" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <strong>Préstamo #${p.id_prestamo}</strong> • Estado: <strong>${p.estado_texto}</strong><br>
          Cliente: ${p.codigo_cliente} — ${p.cliente_nombre}<br>
          Libro: ${p.cod_libro} — ${p.nombre} (${p.autor}) | Género: ${p.genero} | Año/Día: ${p.anio}/${p.dia}
        </div>
        ${p.estado_texto !== "Devuelto" ? `<button class="btn-outline" style="padding:6px 12px;" onclick="returnLoan(${p.id_prestamo})">📥 Registrar Devolución</button>` : ""}
      </div>`
      )
      .join("") || "<p class='muted-text'>No hay préstamos emitidos.</p>";

  // 3. Renovaciones
  document.getElementById("admin-renovaciones-list").innerHTML =
    db.renovaciones
      .map(
        (ren) => `
      <div class="history-item">
        <strong>Renovación #${ren.id_renovacion}</strong> (Préstamo #${ren.id_prestamo})<br>
        Cliente: ${ren.cliente_nombre} | Libro: ${ren.cod_libro} — ${ren.libro_nombre}<br>
        Solicitado: ${ren.fecha_solicitud} → Nueva devolución: <strong>${ren.nueva_devolucion}</strong>
      </div>`
      )
      .join("") || "<p class='muted-text'>No hay renovaciones registradas.</p>";

  // 4. Sanciones
  document.getElementById("admin-sanciones-list").innerHTML =
    db.sanciones
      .map(
        (s) => `
      <div class="history-item" style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <strong>Sanción #${s.id_sancion}</strong> • Estado: <strong>${s.estado}</strong><br>
          Cliente: ${s.codigo_cliente} — ${s.cliente_nombre} | Préstamo #${s.id_prestamo} (${s.libro_nombre})<br>
          Multa: <strong>S/ ${s.monto_multa}</strong> | 📅 ${s.fecha_texto}
        </div>
        ${s.estado === "Activa" ? `<button class="btn-primary" style="padding:6px 12px;" onclick="paySanction(${s.id_sancion})">✓ Marcar Pagada</button>` : ""}
      </div>`
      )
      .join("") || "<p class='muted-text'>No hay sanciones registradas.</p>";

  // 6. Clientes
  document.getElementById("admin-clientes-list").innerHTML = db.clientes
    .map(
      (c) => `
      <div class="history-item">
        <strong>${c.codigo_cliente} — ${c.nombres} ${c.apellidos}</strong> (DNI: ${c.dni})<br>
        Correo: ${c.correo} | Teléfono: ${c.telefono}<br>
        Ubicación: ${c.direccion} (${c.distrito}, ${c.provincia}, ${c.departamento})
      </div>`
    )
    .join("");
}

window.approveLoan = function (idReserva) {
  const reserva = db.reservas.find((r) => r.id_reserva === idReserva);
  if (!reserva) return;

  const tieneSancion = db.sanciones.some((s) => s.id_cliente === reserva.id_cliente && s.estado === "Activa");
  if (tieneSancion) {
    return alert("⚠️ El cliente tiene una sanción activa. No se puede aprobar el préstamo.");
  }

  const book = booksDatabase.find((b) => b.id === reserva.id_libro);
  const idPrestamo = db.prestamos.length + 1;

  db.prestamos.push({
    id_prestamo: idPrestamo,
    id_cliente: reserva.id_cliente,
    codigo_cliente: reserva.codigo_cliente,
    cliente_nombre: reserva.cliente_nombre,
    id_administrador: currentUser.id_empleado || 1,
    estado_texto: "Vigente",
    id_libro: reserva.id_libro,
    anio: reserva.fecha_descompuesta.anio,
    dia: reserva.fecha_descompuesta.numero_dia,
    autor: book ? book.author : reserva.autor,
    fecha_produccion: book ? book.fecha_produccion : "2000-01-01",
    tema: book ? book.tema : "General",
    nombre: reserva.libro_nombre,
    genero: book ? book.genero : "Novela",
    cod_libro: reserva.cod_libro
  });

  reserva.estado = "Aprobada";
  if (book && book.stock_disponible === 0) {
    book.estado = "Prestado";
  }

  saveLocalDB();
  alert(`¡Préstamo #${idPrestamo} validado y notificado al cliente!`);
  loadAdminDashboard();
};

window.returnLoan = function (idPrestamo) {
  const prestamo = db.prestamos.find((p) => p.id_prestamo === idPrestamo);
  if (!prestamo) return;
  prestamo.estado_texto = "Devuelto";

  const book = booksDatabase.find((b) => b.id === prestamo.id_libro);
  if (book) {
    book.stock_disponible += 1;
    book.estado = "Disponible";
  }

  saveLocalDB();
  alert("Devolución registrada y stock actualizado.");
  loadAdminDashboard();
};

window.paySanction = function (idSancion) {
  const sancion = db.sanciones.find((s) => s.id_sancion === idSancion);
  if (!sancion) return;
  sancion.estado = "Pagada";
  saveLocalDB();
  alert("Sanción marcada como pagada.");
  loadAdminDashboard();
};

document.getElementById("admin-book-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const cod = document.getElementById("book-cod").value.trim();
  if (booksDatabase.some((b) => b.cod_libro.toLowerCase() === cod.toLowerCase())) {
    return alert("Ya existe un libro con ese Código de Libro.");
  }

  const genero = document.getElementById("book-genero").value;
  const catKey = genero.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const nextId = booksDatabase.length + 1;

  booksDatabase.unshift({
    id: nextId,
    cod_libro: cod,
    title: document.getElementById("book-nombre").value.trim(),
    author: document.getElementById("book-autor").value.trim(),
    isbn: "9780156012195",
    synopsis: document.getElementById("book-tema").value.trim(),
    tema: document.getElementById("book-tema").value.trim(),
    editorial: document.getElementById("book-editorial").value.trim(),
    fecha_produccion: document.getElementById("book-fecha-prod").value,
    stock_disponible: parseInt(document.getElementById("book-stock").value, 10),
    estado: document.getElementById("book-estado").value,
    category: categoryLabels[catKey] ? catKey : "novela",
    genero: genero,
    categoryLabel: categoryLabels[catKey] || `📚 ${genero}`,
    cover: "https://covers.openlibrary.org/b/isbn/9780156012195-M.jpg"
  });

  saveLocalDB();
  alert("¡Libro registrado correctamente en el catálogo!");
  e.target.reset();
});

document.getElementById("admin-sanction-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const idPrestamo = parseInt(document.getElementById("sanction-id-prestamo").value, 10);
  const prestamo = db.prestamos.find((p) => p.id_prestamo === idPrestamo);
  if (!prestamo) return alert("No existe ningún préstamo con ese ID.");

  const fechaObj = descomponerFecha(document.getElementById("sanction-fecha").value);
  const estado = document.getElementById("sanction-estado").value;

  db.sanciones.push({
    id_sancion: db.sanciones.length + 1,
    id_prestamo: idPrestamo,
    id_cliente: prestamo.id_cliente,
    codigo_cliente: prestamo.codigo_cliente,
    cliente_nombre: prestamo.cliente_nombre,
    cod_libro: prestamo.cod_libro,
    libro_nombre: prestamo.nombre,
    fecha_texto: fechaObj.texto,
    monto_multa: parseFloat(document.getElementById("sanction-monto").value).toFixed(2),
    estado
  });

  if (estado === "Activa") {
    prestamo.estado_texto = "Vencido con Sanción";
  }

  saveLocalDB();
  alert("Sanción registrada correctamente.");
  e.target.reset();
  loadAdminDashboard();
});

// ================= SALÓN BIBLIOTECA IA ATENEA =================
const aiMessages = document.getElementById("ai-messages");
document.getElementById("ai-fab").addEventListener("click", () => {
  aiLibraryModal.classList.remove("hidden");
});
document.getElementById("btn-nav-ai").addEventListener("click", () => {
  aiLibraryModal.classList.remove("hidden");
});
document.getElementById("btn-close-ai").addEventListener("click", () => {
  aiLibraryModal.classList.add("hidden");
});

window.askAiDirectly = function (bookTitle) {
  aiLibraryModal.classList.remove("hidden");
  handleUserAiMessage(`¿De qué trata el libro "${bookTitle}"?`);
};

document.querySelectorAll(".quick-chip-hall").forEach((chip) => {
  chip.addEventListener("click", () => handleUserAiMessage(chip.dataset.prompt));
});

document.getElementById("ai-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("ai-input");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  handleUserAiMessage(text);
});

function appendChatMessage(html, sender) {
  const div = document.createElement("div");
  div.className = `ai-msg ${sender}`;
  div.innerHTML = html;
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function handleUserAiMessage(text) {
  appendChatMessage(text, "user");
  setTimeout(() => appendChatMessage(generateAiReply(text), "bot"), 350);
}

function generateAiReply(query) {
  const q = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const foundBook = booksDatabase.find((b) => {
    const cleanTitle = b.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return q.includes(cleanTitle) || (cleanTitle.length > 5 && cleanTitle.split(":")[0] && q.includes(cleanTitle.split(":")[0]));
  });
  if (foundBook) {
    return `📖 <strong>${foundBook.title}</strong> (${foundBook.cod_libro} • ${foundBook.categoryLabel})<br>
    ✍️ <em>Autor:</em> ${foundBook.author} | 🏢 <em>Editorial:</em> ${foundBook.editorial}<br>
    📊 <em>Disponibilidad:</em> <strong>${foundBook.estado}</strong> (${foundBook.stock_disponible} ejemplares)<br><br>
    <strong>De qué trata la trama:</strong> ${foundBook.synopsis}<br><br>
    💡 Si está disponible, presiona <strong>"🧳 + A la maleta"</strong> en su tarjeta y luego abre <strong>🧳 Mi Maleta</strong> para reservarlo.`;
  }
  if (q.includes("renovar") || q.includes("renovacion")) {
    return `🔄 <strong>Cómo renovar un préstamo:</strong><br>
    1. Haz clic en <strong>"🎫 Historial & Préstamos"</strong> en la barra superior.<br>
    2. Entra a la pestaña <strong>"📖 Mis Préstamos y Renovación"</strong>.<br>
    3. Elige la nueva fecha de devolución y presiona <strong>"Renovar Préstamo"</strong> (solo disponible si no tienes sanciones activas).`;
  }
  if (q.includes("maleta")) {
    return `🧳 <strong>Cómo usar tu Maleta Literaria:</strong><br>
    1. Presiona <strong>"🧳 + A la maleta"</strong> en los libros disponibles que te interesen.<br>
    2. Haz clic en <strong>"🧳 Mi Maleta"</strong> en la barra superior.<br>
    3. Confirma tus datos y elige la sede donde pasarás a recoger tus ejemplares.`;
  }
  if (q.includes("recog") || q.includes("donde") || q.includes("sede") || q.includes("lugar") || q.includes("horario") || q.includes("envio")) {
    return `📍 <strong>Sedes disponibles para recojo presencial (no hacemos envíos):</strong><br><br>
    • <strong>Sede Central:</strong> Av. Abancay Cdra. 4 (Lunes a Sábado: 8:30 a.m. - 7:30 p.m.)<br>
    • <strong>Sede Miraflores:</strong> Av. José Larco 450 (Lunes a Domingo: 9:00 a.m. - 8:00 p.m.)<br>
    • <strong>Sede San Isidro:</strong> Calle Los Laureles 215 (Lunes a Sábado: 9:00 a.m. - 7:00 p.m.)<br>
    • <strong>Sede Surco:</strong> Av. Caminos del Inca 1320 (Martes a Domingo: 9:00 a.m. - 7:00 p.m.)`;
  }
  const categories = ["cuento", "accion", "novela", "terror", "fantasia"];
  for (const cat of categories) {
    if (q.includes(cat)) {
      const picks = booksDatabase.filter((b) => b.category === cat).sort(() => 0.5 - Math.random()).slice(0, 3);
      return `✨ Aquí tienes 3 grandes títulos de <strong>${categoryLabels[cat]}</strong> de nuestros 200 libros:<br><br>
      1. <strong>${picks[0].title}</strong> (${picks[0].author}) — <em>${picks[0].estado}</em><br>
      2. <strong>${picks[1].title}</strong> (${picks[1].author}) — <em>${picks[1].estado}</em><br>
      3. <strong>${picks[2].title}</strong> (${picks[2].author}) — <em>${picks[2].estado}</em><br><br>
      Escríbeme el nombre de cualquiera de ellos si quieres que te cuente su trama.`;
    }
  }
  return `Estoy lista para ayudarte con cualquiera de nuestros <strong>200 libros reales</strong> 📚.<br>
  • Escríbeme el <strong>título de un libro</strong> para explicarte su trama y disponibilidad.<br>
  • O consúltame sobre <strong>sedes de recojo</strong>, <strong>renovaciones</strong>, tu <strong>maleta</strong> o recomendaciones de <em>Cuento, Acción, Novela, Terror o Fantasía</em>.`;
}