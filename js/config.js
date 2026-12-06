// Dados do restaurante e cardápio. Edite este arquivo para trocar preços, descrições e fotos.
// Fotos: coloque o arquivo em assets/img/pratos/ e liste o id do prato em FOTOS.
const WHATSAPP = "5514997120475";            // DDI + DDD + número, só dígitos
const WHATSAPP_EXIBIR = "(14) 99712-0475";
const ENDERECO = "Rua Rafael Lopes, 895";
const FOTOS = {
 "churrasco": "assets/img/pratos/churrasco.jpg",
 "calabresa": "assets/img/pratos/calabresa.jpg",
 "casal-parm": "assets/img/pratos/casal-parm.jpg",
 "casal-strog": "assets/img/pratos/casal-strog.jpg",
 "frango-req": "assets/img/pratos/frango-req.jpg",
 "bisteca": "assets/img/pratos/bisteca.jpg",
 "combo-parm-coca": "assets/img/pratos/combo-parm-coca.jpg",
 "parm-frango": "assets/img/pratos/parm-frango.jpg",
 "frango-emp": "assets/img/pratos/frango-emp.jpg",
 "parm-carne": "assets/img/pratos/parm-carne.jpg",
 "strog-carne": "assets/img/pratos/strog-carne.jpg",
 "berinjela": "assets/img/pratos/berinjela.jpg",
 "tilapia-emp": "assets/img/pratos/tilapia-emp.jpg",
 "tilapia-grel": "assets/img/pratos/tilapia-grel.jpg",
 "coca-2l": "assets/img/pratos/coca-2l.jpg",
 "coca-2l-zero": "assets/img/pratos/coca-2l-zero.jpg",
 "coca": "assets/img/pratos/coca.jpg",
 "coca-zero": "assets/img/pratos/coca-zero.jpg",
 "salada-maionese": "assets/img/pratos/salada-maionese.jpg",
 "salada-alface": "assets/img/pratos/salada-alface.jpg",
 "linguica": "assets/img/pratos/linguica.jpg",
 "omelete": "assets/img/pratos/omelete.jpg",
 "frango-milanesa-coca": "assets/img/pratos/frango-milanesa-coca.jpg",
 "parm-frango-loucos": "assets/img/pratos/parm-frango-loucos.jpg"
};
const P = (id,nome,desc,preco)=>({id,nome,desc,preco});
const CATS = [
 {nome:"Saladas", itens:[
  P("salada-maionese","Salada de maionese","200 gramas de salada de maionese de qualidade.",10.00),
  P("salada-alface","Salada de alface e tomate com sachê de molho","",2.50)]},
 {nome:"Sugestão do chef", itens:[
  P("churrasco","Churrasco de contra filé, linguiça toscana, sobrecoxa de frango e copa lombo","Churrasco de qualidade. Acompanha farofa e salada de maionese separada (Hellmann's).",25.00)]},
 {nome:"Almoço bom e barato", itens:[
  P("linguica","Linguiça toscana","Acompanha arroz, feijão e dois acompanhamentos da sua escolha.",17.99),
  P("calabresa","Calabresa acebolada","",17.99),
  P("omelete","Omelete de queijo","Acompanha arroz, feijão e 2 acompanhamentos da sua escolha.",17.99)]},
 {nome:"Combos mais pedidos", itens:[
  P("casal-parm","Combo parmegiana de frango para casal (2 marmitas)","2 marmitas de parmegiana com molho caseiro e queijo de qualidade. Acompanha arroz, feijão e 1 acompanhamento.",45.00),
  P("casal-strog","Combo strogonoff (2 marmitas)","2 marmitas. Acompanha arroz, feijão, batata frita e batata palha.",45.00)]},
 {nome:"Especiais", itens:[
  P("frango-req","Frango empanado com molho de requeijão (Catupiry) e anéis de cebola","Acompanha arroz, feijão e 2 acompanhamentos da sua escolha.",25.00),
  P("bisteca","Bisteca ao molho barbecue com anéis de cebola","Bisteca suína com molho barbecue. Acompanha arroz, feijão e 2 acompanhamentos da sua escolha.",25.00)]},
 {nome:"Combos com Coca-Cola", itens:[
  P("frango-milanesa-coca","Frango à milanesa + Coca-Cola lata","Filé de frango empanado com arroz, feijão e batata frita.",29.00),
  P("combo-parm-coca","Parmegiana de frango + Coca-Cola lata","Marmita pequena (embalagem de 500 ml). Acompanha arroz, feijão, parmegiana e batata frita.",31.00)]},
 {nome:"Opções com frango", itens:[
  P("parm-frango","Parmegiana de frango com molho caseiro","Parmegiana com um molho de tomate caseiro feito na casa.",22.99),
  P("frango-emp","Frango à milanesa","Acompanha arroz, feijão e 2 acompanhamentos da sua escolha.",22.99)]},
 {nome:"Opções de carne", itens:[
  P("parm-carne","Parmegiana de carne (patinho)","Nossa famosa parmegiana com um molho sensacional feito na casa.",28.00),
  P("strog-carne","Strogonoff de carne","Acompanha arroz, feijão e dois acompanhamentos da sua escolha.",28.00)]},
 {nome:"Loucos por parmegiana", itens:[
  P("parm-frango-loucos","Parmegiana de frango","Nossa famosa parmegiana com um molho sensacional feito na casa.",25.00),
  P("berinjela","Parmegiana de berinjela","Nossa famosa parmegiana com um molho sensacional feito na casa.",25.00)]},
 {nome:"Filé de tilápia", itens:[
  P("tilapia-emp","Tilápia empanada","Tilápia empanada. Acompanha arroz, feijão e 2 acompanhamentos da sua escolha.",28.00),
  P("tilapia-grel","Tilápia grelhada","Filé de tilápia sem espinho. Acompanha arroz, feijão e 2 acompanhamentos da sua escolha.",28.00)]},
 {nome:"Bebidas", itens:[
  P("coca-2l","Coca-Cola 2 litros","Compra por unidade.",16.00),
  P("coca-2l-zero","Coca-Cola Zero 2 L","",16.00),
  P("coca","Refrigerante Coca-Cola lata 350 ml","",6.00),
  P("coca-zero","Refrigerante Coca-Cola lata zero","Lata 350 ml.",6.00),
  P("agua","Garrafa de água 510 ml","",3.00)]}
];
