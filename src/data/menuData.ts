export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "entradas",
    nombre: "Entradas",
    items: [
      {
        nombre: "Leche de tigre",
        descripcion: "Concentrado de nuestro ceviche más crema de la casa con Trozos de pescados y mariscos.",
        precio: "S/20.00",
        imagen: "/leche-de-tigre.jpg"
      },
      {
        nombre: "Leche pelicano",
        descripcion: "Nuestro concentrado de leche de tigre acompañado de pota crocante.",
        precio: "S/24.00",
        imagen: "/leche-pelicano.png"
      },
      {
        nombre: "Causa acevichada",
        descripcion: "Causa tradicional relleno de langostinos acompañado de nuestro clásico ceviche.",
        precio: "S/33.00",
        imagen: "/causa-acevichada.png"
      },
      {
        nombre: "Causa de langostino",
        descripcion: "Causa tradicional, palta y langostinos se juntan para dar lugar a un plato bandera en salsa Golf.",
        precio: "S/35.00",
        imagen: "/causa-de-langostino.png"
      },
      {
        nombre: "Causa con pulpo anticuchero",
        descripcion: "Causa tradicional, palta, relleno de tartar, acompañado de tentáculos de pulpo a la parrilla bañado en salsa de olivo.",
        precio: "S/42.00",
        imagen: "/causa-con-pulpo-anticuchero.jpg"
      },
      {
        nombre: "Langostinos al panko con salsa de tamarindo",
        descripcion: "Crocantes langostinos acompañado de una deliciosa salsa de tamarindo.",
        precio: "S/30.00",
        imagen: "/langostinos-al-panko.jpg"
      },
      {
        nombre: "Choritos a la chalaca 9",
        descripcion: "9 bocados perfectos para empezar tu día.",
        precio: "S/24.00",
        imagen: "/choritos-a-la-chalaca-9.jpg"
      },
      {
        nombre: "Choritos a la chalaca 12",
        descripcion: "12 bocados perfectos para empezar tu día.",
        precio: "S/30.00",
        imagen: "/choritos-a-la-chalaca-12.jpg"
      }
    ]
  },
  {
    id: "ceviches",
    nombre: "Ceviches",
    items: [
      {
        nombre: "Ceviche de pescado",
        descripcion: "Nuestra pesca del día con naranja agria y arnaucho acompañado de yuca, camote glaseado y choclo.",
        precio: "S/38.00",
        imagen: "/ceviche-de-pescado.png"
      },
      {
        nombre: "Ceviche mixto",
        descripcion: "Nuestra pesca del día y una variedad de mariscos de nuestro puerto.",
        precio: "S/42.00",
        imagen: "/ceviche-mixto.jpg"
      },
      {
        nombre: "Ceviche de marisco",
        descripcion: "Pulpo, mauto, barquillo, chanque, langostinos se juntan para una explosión de sabor en la boca.",
        precio: "S/42.00",
        imagen: "/ceviche-de-marisco.png"
      },
      {
        nombre: "Ceviche de pulpo",
        descripcion: "Naranja agria, cebolla roja, culantro, arnaucho, servido con camote, Yuca y choclo.",
        precio: "S/46.00",
        imagen: "/ceviche-de-pulpo.png"
      },
      {
        nombre: "Ceviche de chanque",
        descripcion: "Molusco bandera de nuestra zona, naranja agria y arnaucho dan lugar a un plato espectacular.",
        precio: "S/48.00",
        imagen: "/ceviche-de-chanque.jpg"
      },
      {
        nombre: "Tiradito tradicional",
        descripcion: "Láminas de pescado bañado en salsa de ají amarillo, acompañado de camote glaseado y choclo.",
        precio: "S/36.00",
        imagen: "/tiradito-tradicional.jpg"
      },
      {
        nombre: "Tiradito nikei",
        descripcion: "Láminas de pescado bañado en salsa oriental (salsa de soya, ostión, ajonjolí y jengibre).",
        precio: "S/38.00",
        imagen: "/tiradito-nikei.png"
      },
      {
        nombre: "Pulpo al olivo",
        descripcion: "Láminas de pulpo bañada en una untuosa crema de olivo.",
        precio: "S/42.00",
        imagen: "/pulpo-al-olivo.jpg"
      }
    ]
  },
  {
    id: "chicharron",
    nombre: "Chicharrón",
    items: [
      {
        nombre: "Chicharrón de pescado",
        descripcion: "Crujientes Trozos de pescado, acompañado con trozos fritos y zarza criolla.",
        precio: "S/38.00",
        imagen: "/chicharron-de-pescado.jpg"
      },
      {
        nombre: "Chicharrón mixto",
        descripcion: "Crujientes mixturas de pescado y mariscos, acompañado con yucas fritas y zarza criolla.",
        precio: "S/42.00",
        imagen: "/chicharron-mixto.jpg"
      },
      {
        nombre: "Chicharrón de mariscos",
        descripcion: "Mezcla de mariscos crocantes, o acompaña con zarza criolla.",
        precio: "S/42.00",
        imagen: "/chicharron-de-mariscos.jpg"
      },
      {
        nombre: "Chicharrón de calamar",
        descripcion: "Crujientes aros de calamar acompañados con yucas fritas y zarza criolla.",
        precio: "S/46.00",
        imagen: "/chicharron-de-calamar.jpg"
      },
      {
        nombre: "Chicharrón de pulpo",
        descripcion: "Crocantes láminas de pulpo, con yuca frita zarza criolla y yuyo frito.",
        precio: "S/45.00",
        imagen: "/chicharron-de-pulpo.jpg"
      },
      {
        nombre: "Chicharrón de pota",
        descripcion: "Tiras de pota crocante, salsa criolla y yucas fritas.",
        precio: "S/28.00",
        imagen: "/chicharron-de-pota.jpg"
      },
      {
        nombre: "Jalea mixta",
        descripcion: "Crujiente combinación de mariscos y pescados frescos, fritos al punto y servidos con yuca dorada, zarza criolla, chifles y un gran filete frito.",
        precio: "S/42.00",
        imagen: "/jalea-mixta.jpg"
      },
      {
        nombre: "Jalea norteña",
        descripcion: "Crujiente combinación de mariscos y pescados frescos, fritos al punto y servidos con yuca dorada, zarza criolla, chifles y un gran filete frito.",
        precio: "S/45.00",
        imagen: "/jalea-nortena.jpg"
      },
      {
        nombre: "Pulpo a la parrilla",
        descripcion: "Tiernos tentáculos de pulpo, suavemente cocidos y dorados al Grill. Acompañado de papas doradas y ají carretillero, con un toque de chimichurri parrillero.",
        precio: "S/48.00",
        imagen: "/pulpo-a-la-parrilla.jpg"
      }
    ]
  },
  {
    id: "combinados",
    nombre: "Combinados",
    items: [
      {
        nombre: "Ronda marina",
        descripcion: "Selección especial de los mejores Sabores del mar en un solo plato. Incluye ceviche mixto, chicharrón mixto, tiradito en salsa de ají amarillo, arroz con mariscos y causa langostinos.",
        precio: "S/58.00",
        imagen: "/ronda-marina.jpg"
      },
      {
        nombre: "Trío marino",
        descripcion: "Delicioso encuentro de sabores del mar, ceviche fresco de pescado, chicharrón crocante y un cremoso arroz con Mariscos al Wok.",
        precio: "S/48.00",
        imagen: "/trio-marino.png"
      },
      {
        nombre: "Combinado de pescado",
        descripcion: "Crujientes Trozos de pescado, acompañado de un ceviche de pescado clásico.",
        precio: "S/40.00",
        imagen: "/combinado-de-pescado.jpg"
      },
      {
        nombre: "Combinado mixto",
        descripcion: "Irresistible combinación de chicharrón de pescado y mariscos, acompañados de ceviche mixto. Crocantes y frescura en un solo plato.",
        precio: "S/42.00",
        imagen: "/combinado-mixto.jpg"
      },
      {
        nombre: "Arroz c/mariscos + ceviche",
        descripcion: "Un clásico festín Marino: arroz con mariscos salteados al wok, acompañado de un ceviche fresco de pescado.",
        precio: "S/45.00",
        imagen: "/arroz-mariscos-ceviche.jpg"
      },
      {
        nombre: "Arroz c/mariscos + chicharrón",
        descripcion: "Un delicioso arroz y Mariscos al Wok, acompañado de chicharrón de pescado crujiente por fuera y suave por dentro.",
        precio: "S/45.00",
        imagen: "/arroz-mariscos-chicharron.jpg"
      },
      {
        nombre: "Chaufa de pescado + ceviche de pescado",
        descripcion: "Sabor que conquista: chaufa de pescado el Wok con toque Oriental, acompañado de un ceviche clásico de pescado.",
        precio: "S/44.00",
        imagen: "/chaufa-pescado-ceviche.jpg"
      },
      {
        nombre: "Chaufa de marisco + ceviche mixto",
        descripcion: "Un festín Marino: chaufa de mariscos al wok, acompañado de un ceviche mixto fresco.",
        precio: "S/45.00",
        imagen: "/chaufa-mariscos-ceviche.jpg"
      }
    ]
  },
  {
    id: "arroces",
    nombre: "Arroces",
    items: [
      {
        nombre: "Arroz con mariscos",
        descripcion: "Clásico plato Marino preparado al wok, mezclado con mariscos frescos. Aroma y sabor a mar en cada bocado.",
        precio: "S/38.00",
        imagen: "/arroz-con-mariscos.jpg"
      },
      {
        nombre: "Arroz con langostinos",
        descripcion: "Exquisito arroz salteado al Wok, preparado con jugosos langostinos. Cremoso plato Marino lleno de sabor y tradición.",
        precio: "S/39.00",
        imagen: "/arroz-con-langostinos.png"
      },
      {
        nombre: "Chaufa de pescado",
        descripcion: "Clásico chaufa peruano con Trozos de pescado fresco, salteado al Wok con arroz, verduras y el inconfundible toque oriental.",
        precio: "S/36.00",
        imagen: "/chaufa-de-pescado.png"
      },
      {
        nombre: "Chaufa de mariscos",
        descripcion: "Arroz salteado al Wok con mariscos frescos y el inconfundible toque oriental.",
        precio: "S/38.00",
        imagen: "/chaufa-de-mariscos.jpg"
      },
      {
        nombre: "Chaufa de langostinos",
        descripcion: "Delicioso arroz salteado al Wok con jugoso langostinos y el toque Oriental que realza su sabor.",
        precio: "S/38.00",
        imagen: "/chaufa-de-langostinos.png"
      },
      {
        nombre: "Arroz norteño",
        descripcion: "Sabroso arroz al estilo norteño, preparado con culantro fresco y aromático, acompañado de una selección de mariscos salteados que realzan su sabor.",
        precio: "S/38.00",
        imagen: "/arroz-norteno.jpg"
      },
      {
        nombre: "Picante mariscos",
        descripcion: "Cremosa salsa de mariscos frescos, aromatizada con aji arnaucho y rocoto, acompañado de rodajas de papa sancochada y arroz blanco.",
        precio: "S/42.00",
        imagen: "/picante-mariscos.png"
      }
    ]
  },
  {
    id: "sudados",
    nombre: "Sudados",
    items: [
      {
        nombre: "Sudado de filete",
        descripcion: "Filete de pescado fresco cocinado al vapor en su jugo con cebolla y tomate y hierbas aromáticas. Un plato ligero y sabroso que resalta lo mejor de la cocina marina.",
        precio: "S/42.00",
        imagen: "/sudado-de-filete.jpg"
      },
      {
        nombre: "Sudado de pescado entero",
        descripcion: "Pesca fresca del dia preparado al vapor con su jugo, con tomates, cebolla y hierbas aromáticas que realzan su sabor acompañado de yuca y/o arroz.",
        precio: "Según tamaño",
        imagen: "/sudado-de-pescado-entero.jpg"
      },
      {
        nombre: "Parihuela de filete",
        descripcion: "Reconfortante caldo Marino preparado con fino filetes de pescado y mariscos del puerto huachano, aromatizado con hierbas. Un plato sustentable ideal para revitalizar cuerpo y espíritu.",
        precio: "S/45.00",
        imagen: "/parihuela-de-filete.png"
      },
      {
        nombre: "Parihuela de pescado entero",
        descripcion: "Reconfortante caldo marino preparado con pesca fresca del día, cocido lentamente en una sabrosa base de la casa, hierbas y especias realzan este majestuoso plato Marino.",
        precio: "Según tamaño",
        imagen: "/parihuela-de-pescado-entero.jpg"
      },
      {
        nombre: "Chupe de pescado",
        descripcion: "Reconfortante sopa criolla preparada con pescado fresco, papa, huevo, verduras y un toque de leche, sazonado con hierbas, un plato casero y lleno de tradición.",
        precio: "S/42.00",
        imagen: "/chupe-de-pescado.png"
      },
      {
        nombre: "Chupe de marisco",
        descripcion: "Reconfortante y sabroso caldo Marino preparado con una variedad de mariscos frescos, papa amarilla, huevo y un toque de leche, coronado con hierbas aromáticas.",
        precio: "S/45.00",
        imagen: "/chupe-de-marisco.png"
      },
      {
        nombre: "Chupe de langostinos",
        descripcion: "Un reconfortante caldo Marino preparado con jugosos langostinos, papas amarillas, huevo, leche y un toque de hierbas frescas.",
        precio: "S/45.00",
        imagen: "/chupe-de-langostinos.jpg"
      }
    ]
  },
  {
    id: "filetes",
    nombre: "Filetes",
    items: [
      {
        nombre: "Filete a la plancha",
        descripcion: "Delicado filete de pescado cocinado a la plancha con un toque de mantequilla y finas hierbas, acompañado de arroz y yuca sancochada con zarza criolla.",
        precio: "S/38.00",
        imagen: "/filete-a-la-plancha.jpg"
      },
      {
        nombre: "Filete frito",
        descripcion: "Delicado filete de pescado fresco, sazonado y frito al punto dorado y crocante, acompañado de arroz, yucas fritas y zarza criolla.",
        precio: "S/37.00",
        imagen: "/filete-frito.jpg"
      },
      {
        nombre: "Filete en salsa de marisco",
        descripcion: "Jugoso filete de pescado bañado en una cremosa salsa de mariscos frescos, acompañado de yuca sancochada y arroz. Un plato elegante y lleno de sabor Marino.",
        precio: "S/45.00",
        imagen: "/filete-salsa-marisco.jpg"
      },
      {
        nombre: "Filete en salsa de langostino",
        descripcion: "Suave filete de pescado bañado en una deliciosa salsa cremosa de langostinos, acompañado de guarniciones que realzan su sabor.",
        precio: "S/46.00",
        imagen: "/filete-salsa-langostino.png"
      },
      {
        nombre: "Filete a lo macho",
        descripcion: "Filete de pescado frito bañado en una sabrosa salsa de mariscos al arnaucho con el toque criollo que resalta los Sabores del mar.",
        precio: "S/48.00",
        imagen: "/filete-a-lo-macho.png"
      },
      {
        nombre: "Filete en salsa oriental",
        descripcion: "Jugoso filete de pescado bañado en una sabrosa salsa Oriental salteado con verduras frescas y aromas orientales.",
        precio: "S/46.00",
        imagen: "/filete-salsa-oriental.jpg"
      }
    ]
  },
  {
    id: "tacu-tacu",
    nombre: "Tacu Tacu",
    items: [
      {
        nombre: "Tacu tacu c/filete frito a la plancha",
        descripcion: "Tradicional tacu tacu de frijoles y arroz, dorado al punto acompañado de un jugoso filete a la plancha o frito con zarza criolla.",
        precio: "S/40.00",
        imagen: "/tacu-tacu-filete.png"
      },
      {
        nombre: "Tacu tacu c/lomo",
        descripcion: "Clásico tacu tacu de frijoles y arroz, dorado al punto perfecto, acompañado de jugosos Trozos de lomo salteados al Wok con cebolla, tomate y un toque de salsa oriental.",
        precio: "S/42.00",
        imagen: "/tacu-tacu-lomo.png"
      },
      {
        nombre: "Tacu tacu c/churrasco",
        descripcion: "Tradicional tacu tacu de arroz y frijoles dorado al punto acompañado de un jugoso churrasco al grill.",
        precio: "S/42.00",
        imagen: "/tacu-tacu-churrasco.png"
      },
      {
        nombre: "Tacu tacu c/ceviche de pato",
        descripcion: "Tradicional tacu tacu criollo dorado por fuera y suave por dentro acompañado de un ceviche de pato marinado en insumos de nuestra campiña huachana.",
        precio: "S/45.00",
        imagen: "/tacu-tacu-ceviche-pato.jpg"
      },
      {
        nombre: "Tacu tacu c/seco de ternera",
        descripcion: "Tradicional clásico tacu tacu de arroz frijoles dorado al punto perfecto acompañado de un jugoso Seco de ternera cocinado a fuego lento.",
        precio: "S/45.00",
        imagen: "/tacu-tacu-seco-ternera.jpg"
      },
      {
        nombre: "Tacu tacu en salsa de marisco",
        descripcion: "Tradicional tacu tacu de arroz y frijoles, dorado al punto perfecto, acompañado de una exquisita salsa de mariscos frescos.",
        precio: "S/46.00",
        imagen: "/tacu-tacu-salsa-marisco.jpg"
      },
      {
        nombre: "Tacu tacu en salsa de langostinos",
        descripcion: "Clásico tacu tacu de arroz y frijoles dorado al punto perfecto, acompañado de una jugosa y cremosa salsa de langostinos.",
        precio: "S/46.00",
        imagen: "/tacu-tacu-salsa-langostinos.png"
      }
    ]
  },
  {
    id: "criollos",
    nombre: "Criollos",
    items: [
      {
        nombre: "Ronda criolla (de lunes a viernes)",
        descripcion: "Un festín de la gastronomía peruana en un solo plato guiso de pato pato a la naranja arroz verde con huancaina seco con Frijol y causa.",
        precio: "S/60.00",
        imagen: "/ronda-criolla.jpg"
      },
      {
        nombre: "Chicharrón de pato",
        descripcion: "Plato bandera de la casa. Tiernos trozos de pato marinados en salsa de ajies campesinos y naranja agria, llevados a fritura profunda, acompañado de yuca fritas salsa de ají amarillo y arnaucho.",
        precio: "S/48.00",
        imagen: "/chicharron-pato.jpg"
      },
      {
        nombre: "Ceviche de pato",
        descripcion: "Exquisito plato huachano preparado con pato (Corral) macerado en naranja agria y aji arnaucho acompañado de yucas sancochadas y arroz.",
        precio: "S/39.00",
        imagen: "/ceviche-pato.jpg"
      },
      {
        nombre: "Arroz con Pato",
        descripcion: "Tradicional arroz norteño preparado con culantro criollo de la zona, ajies y especias que le dan su sabor intenso, coronado con una zarza criolla. Un emblemático de la gastronomía huachana.",
        precio: "S/38.00",
        imagen: "/arroz-pato.png"
      },
      {
        nombre: "Pato a la naranja",
        descripcion: "Exquisito pato guisado lentamente en una deliciosa salsa de naranja dulce. Servido con arroz y Yuca de guarnición.",
        precio: "S/37.00",
        imagen: "/pato-naranja.jpg"
      },
      {
        nombre: "Combinado de pato",
        descripcion: "Sabrosa combinación de arroz verde Norteño con jugoso y tierno ceviche de pato, acompañado de yuca sancochadas. Sabor y tradición en un solo plato.",
        precio: "S/42.00",
        imagen: "/combinado-pato.png"
      },
      {
        nombre: "Seco de ternera c/frejoles",
        descripcion: "Tradicional guiso Norteño de ternera cocinado lentamente con chicha de jora, culantro y zapallo loche, logrando una textura suave y un sabor intenso. Acompañado de frijoles cremosos, yuca y arroz blanco.",
        precio: "S/40.00",
        imagen: "/seco-ternera-frejoles.jpg"
      },
      {
        nombre: "Cuy frito",
        descripcion: "Tradicional cuy dorado y crocante sazonada con hierbas y especias típicas andinas. Acompañada de papas doradas, arroz y zarza criolla.",
        precio: "S/38.00",
        imagen: "/cuy-frito.png"
      },
      {
        nombre: "Picante de cuy",
        descripcion: "Tradicional plato andino preparado con tierno cuy dorado bañado en una sabrosa salsa a base de ajies peruanos y mani tostado. Acompañado de papas doradas y arroz blanco.",
        precio: "S/40.00",
        imagen: "/picante-de-cuy.jpg"
      },
      {
        nombre: "Costillar dorado",
        descripcion: "Suave y jugoso costillar de ternera, sazonado con especias al estilo de la casa y dorado lentamente hasta alcanzar una textura tierna. Acompañado de yucas doradas arroz y zarza de hierbabuena.",
        precio: "S/38.00",
        imagen: "/costillar-dorado.png"
      },
      {
        nombre: "Tallarines a la huancaína con lomo saltado",
        descripcion: "Tallarines a la huancaína con lomo saltado.",
        precio: "S/40.00",
        imagen: "/tallarines-huancaina-lomo.jpg"
      },
      {
        nombre: "Tallarines verdes con churrasco",
        descripcion: "Tallarines verdes con churrasco.",
        precio: "S/42.00",
        imagen: "/tallarines-verdes-churrasco.jpg"
      },
      {
        nombre: "Tallarines verdes con filete de pechuga a la plancha",
        descripcion: "Tallarines verdes con filete de pechuga a la plancha.",
        precio: "S/40.00",
        imagen: "/tallarines-verdes-pechuga.jpg"
      },
      {
        nombre: "Tallarines verdes con filete de pescado",
        descripcion: "Tallarines verdes con filete de pescado.",
        precio: "S/42.00",
        imagen: "/tallarines-verdes-pescado.jpg"
      },
      {
        nombre: "Tallarines en salsa de langostinos ahumados",
        descripcion: "Tallarines en salsa de langostinos ahumados.",
        precio: "S/44.00",
        imagen: "/tallarines-salsa-langostinos.jpg"
      }
    ]
  }
];
