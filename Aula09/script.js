function nome() {
    var texto = document.getElementById('area');
    var perg = prompt("qual e seu nome?");

    if(perg == '' || perg == null){
        alert('digite o nome novamente')
    }else{
        texto.innerHTML = 'Bem vindo ' + perg;
    }
}

function nome2(sobre){
    var texto = document.getElementById('area2');
    var perg = prompt("qual e seu sobrenome?");
    //texto.innerHTML = sobre + " " + perg

    if(perg == '' || perg == null){
        alert('digite o sobrenome novamente')
    }else{
        texto.innerHTML = sobre + " " + perg
    }
}

function butao(){
    var texto2 = document.getElementById('muda');
    var perg2 = prompt("qual e o nome do botao");

    if(perg2 == '' || perg2 == null){
        alert('digite o nome novamente')
        texto2.innerHTML = 'Clicar'
    }else{
        texto2.innerHTML = perg2;
    }
}