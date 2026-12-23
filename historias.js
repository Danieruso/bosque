// Histórias: t = texto, [rótulo|som] vira botão de som; a = ambiente; c = cena
const HISTORIAS = [
{ titulo: "Os Três Porquinhos", capa: {f:"campo", e:[["porco",95,190,.9],["porco",200,200,1],["porco",305,190,.9]]}, paginas: [
 {a:"campo", c:{f:"campo",e:[["porco",90,190,1],["porco",200,195,1],["porco",310,190,1]]}, t:"Era uma vez três porquinhos muito amigos. [Óinc, óinc!|porco] Um dia, cada um resolveu fazer a sua própria casinha."},
 {a:"campo", c:{f:"campo",e:[["casa",250,190,1,"palha"],["porco",110,195,1.1]]}, t:"O primeiro porquinho juntou palha bem depressa. [Fuf, fuf!|palha] Em pouco tempo a casa estava pronta, e ele foi brincar."},
 {a:"campo", c:{f:"campo",e:[["casa",250,190,1,"madeira"],["porco",110,195,1.1]]}, t:"O segundo porquinho escolheu madeira. [Toc, toc, toc!|martelo] Bateu uns pregos e correu para brincar também."},
 {a:"campo", c:{f:"campo",e:[["casa",250,190,1.15,"tijolo"],["porco",100,195,1.1]]}, t:"O terceiro porquinho fez uma casa de tijolos. [Tac, tac, tac!|tijolo] Demorou bastante, mas ficou bem forte."},
 {a:"vento", c:{f:"campo",e:[["casa",270,190,1,"palha"],["lobo",105,190,1.1]]}, t:"Então apareceu o lobo. [Auuuu!|uivo] Ele encheu o peito e soprou a casa de palha. [Fuuuu!|sopro] A palha voou longe!"},
 {a:"vento", c:{f:"campo",e:[["casa",270,190,1,"madeira"],["lobo",105,190,1.1]]}, t:"O porquinho correu para a casa do irmão. O lobo soprou de novo. [Fuuuu!|sopro] E a madeira caiu! [Cabrum!|queda]"},
 {a:"vento", c:{f:"campo",e:[["casa",250,190,1.2,"tijolo"],["lobo",80,195,1]]}, t:"Os dois correram para a casa de tijolos. O lobo soprou, soprou e soprou. [Fuuuu!|sopro] Mas a casa nem se mexeu."},
 {a:"casa", c:{f:"sala",e:[["porco",95,200,1],["porco",200,190,1.15],["porco",305,200,1]]}, t:"Cansado, o lobo foi embora. Os três porquinhos fizeram uma festa. [Óinc, óinc!|porco] E aprenderam que vale a pena caprichar. Fim!"}
]},
{ titulo: "Chapeuzinho Vermelho", capa: {f:"floresta", e:[["menina",200,190,1.2]]}, paginas: [
 {a:"casa", c:{f:"sala",e:[["menina",140,190,1.15],["cesta",260,225,1.2]]}, t:"Chapeuzinho Vermelho ganhou da mãe uma cesta cheia de bolinhos. Eram para a vovó, que estava resfriada. [Atchim!|atchim]"},
 {a:"floresta", c:{f:"floresta",e:[["menina",200,195,1.1]]}, t:"A menina foi pelo caminho da floresta. [Ploc, ploc, ploc!|passos] Os passarinhos cantavam para ela. [Piu, piu!|passaro]"},
 {a:"floresta", c:{f:"floresta",e:[["menina",110,195,1],["lobo",280,192,1.1]]}, t:"De trás de uma árvore saiu o lobo. [Grrr!|rosnado] — Aonde você vai? — ele perguntou. — Visitar a vovó — disse ela."},
 {a:"floresta", c:{f:"floresta",e:[["casa",260,190,1.1,"tijolo"],["lobo",100,195,1.1]]}, t:"O lobo correu na frente e bateu à porta. [Toc, toc, toc!|porta] A vovó, muito esperta, se escondeu no armário. [Nhééc!|rangido]"},
 {a:"casa", c:{f:"sala",e:[["cama",200,200,1.2],["lobo",210,165,.9]]}, t:"O lobo vestiu a touca da vovó e deitou na cama. Logo pegou no sono. [Rrrooonc!|ronco]"},
 {a:"casa", c:{f:"sala",e:[["menina",80,195,1],["cama",260,200,1.1],["lobo",270,168,.85]]}, t:"Chapeuzinho chegou. — Que orelhas grandes! Que boca grande! — O lobo acordou de repente. [Auuuu!|uivo]"},
 {a:"casa", c:{f:"sala",e:[["vovo",120,185,1.1],["menina",230,195,1],["lobo",340,205,.6]]}, t:"A vovó saiu do armário batendo uma panela. [Bam, bam, bam!|panela] O lobo levou um susto e fugiu correndo. [Ploc, ploc!|passos]"},
 {a:"floresta", c:{f:"floresta",e:[["vovo",130,188,1.1],["menina",240,195,1],["cesta",320,230,1]]}, t:"Depois, as duas comeram bolinhos. [Nham, nham!|nham] E Chapeuzinho prometeu não conversar mais com estranhos. Fim!"}
]},
{ titulo: "Os Músicos de Bremen", capa: {f:"noite", e:[["burro",200,195,1],["cachorro",200,135,.8],["gato",200,92,.65],["galo",200,55,.55]]}, paginas: [
 {a:"campo", c:{f:"campo",e:[["burro",200,190,1.4]]}, t:"Um velho burro queria ser músico. [Iii-ó, iii-ó!|burro] Então partiu para a cidade de Bremen."},
 {a:"campo", c:{f:"campo",e:[["burro",130,190,1.2],["cachorro",280,200,1.1]]}, t:"No caminho, encontrou um cachorro. [Au, au!|cachorro] — Venha cantar comigo! — disse o burro. E o cachorro foi."},
 {a:"campo", c:{f:"campo",e:[["burro",90,190,1.1],["cachorro",210,200,1],["gato",320,205,1]]}, t:"Mais adiante, viram um gato sentado num muro. [Miaaau!|gato] Ele também quis entrar na banda."},
 {a:"campo", c:{f:"campo",e:[["burro",80,190,1],["cachorro",180,200,.9],["gato",265,205,.9],["galo",345,200,1]]}, t:"Depois apareceu um galo cantando alto. [Cocoricó!|galo] Agora eram quatro amigos músicos."},
 {a:"noite", c:{f:"noite",e:[["casa",290,190,1,"madeira"],["burro",100,195,1]]}, t:"A noite chegou. [Uh, uh!|coruja] Os amigos viram uma casinha com a luz acesa. Lá dentro, uns ladrões contavam moedas. [Plim, plim!|moedas]"},
 {a:"noite", c:{f:"noite",e:[["burro",200,195,1],["cachorro",200,135,.8],["gato",200,92,.65],["galo",200,55,.55]]}, t:"Um subiu nas costas do outro e todos cantaram juntos. [Iii-ó!|burro] [Au, au!|cachorro] [Miau!|gato] [Cocoricó!|galo]"},
 {a:"noite", c:{f:"noite",e:[["casa",200,190,1.2,"madeira"]]}, t:"Os ladrões pensaram que era um monstro. Saíram correndo pela porta [Blam!|queda] e nunca mais voltaram."},
 {a:"casa", c:{f:"sala",e:[["burro",90,195,1],["cachorro",200,205,.9],["gato",285,210,.9],["galo",350,205,.8]]}, t:"Os quatro amigos gostaram tanto da casinha que ficaram morando ali. E faziam música todas as noites. Fim!"}
]}
];
