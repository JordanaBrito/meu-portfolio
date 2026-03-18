//FORMULARIO
let guardarFormulario = document.getElementById("formulario");

guardarFormulario.addEventListener("submit", function(event) {
     event.preventDefault();
    let nome = document.getElementById("nome").value;
     let email = document.getElementById("email").value;
     let mensagem = document.getElementById("mensagem").value;
  
    //VALIDAÇÃO DE NOME//
     if(nome ===""){
        alert("Aba de nome incompleta")
        return;
     }
    
   

     //VALIDAÇÃO DE EMAIL//
     if(email ===""){
        alert("Aba de email incompleta")
        return;
     }
    //VALIDAÇÃO DE MENSAGEM//
     if(mensagem ===""){
        alert("Aba de mensagem incompleta")
        return;
     }
     
     document.getElementById("mensagem-sucesso").textContent="Mensagem enviada com sucesso!";
     guardarFormulario.reset();

    });

    //MENU INTERATIVO
    document.getElementById("botaoMenu").addEventListener("click", function(){
      document.querySelector("nav").classList.toggle("ativo");
   });
//BOTAO TOPO
document.getElementById("topo").addEventListener("click", function(){
   window.scrollTo({
      top:0,
      behavior:"smooth"
   });
})
//BOTAO MODO ESCURO
document.getElementById("tema").addEventListener("click", function(){
    document.body.classList.toggle("dark");
});



