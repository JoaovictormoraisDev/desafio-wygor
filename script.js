$(document).ready(function() {
    $('#btnMensagem').click(function(){
        $.get('/mensagem', function(data){
            $('#resultado').text(data.mensagem);
        });
    });


$('#btnHora').click(function(){
    $.get('/hora', function(data){
 $('#resultado').text("hora do servidor: " + data.hora);
    });
});
});