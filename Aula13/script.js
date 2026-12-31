function fazer(){
    var x = Number(prompt("Qual vai ser o seu pedido"))

    switch(x){
        case 0:
            alert("Voce escolheu X-bacon");
            break;
        case 1:
            alert("Voce escolheu X-salada")
            break;
        case 2:
            alert("voce escolheu x-tudo")
            break;
        case 3:
            alert("voce escolheu x-gilo")
            break;
        default:
            alert("nao temos essa opçao")
            break
    }
}