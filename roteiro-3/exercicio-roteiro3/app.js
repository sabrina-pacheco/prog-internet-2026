// $ é uma abreviatura para jQuery.
// document representa a página web.
// ready executa a função quando o documento estiver pronto.

$(document).ready(function () {

    let percentualDesconto = 0; //Por que ela fica fora de calcularTotal()? Porque queremos que o valor do desconto continue guardado mesmo quando a função for executada novamente.




    function calcularTotal() {

        // Pega o valor do lanche selecionado e converte para número decimal.
        // Se não houver um valor numérico válido, considera 0.
        const precoLanche = parseFloat($('#select-lanche').val()) || 0;

        // Começa a soma dos adicionais em zero.
        let somaAdicionais = 0;

        // Percorre todos os adicionais que estiverem marcados.
        $('.check-adicional:checked').each(function () {

            // Soma o valor do adicional atual aos anteriores.
            somaAdicionais += parseFloat($(this).val()) || 0;
        });

        // Pega a quantidade e converte para número inteiro.
        // Se não houver valor válido, considera quantidade 1.
        let qtd = parseInt($('#input-qtd').val()) || 1;

        // Soma lanche + adicionais e multiplica pela quantidade.
        const subtotal = (precoLanche + somaAdicionais) * qtd;

        const taxaEntrega = parseFloat($('#select-entrega').val()) || 0;

        const desconto = subtotal * percentualDesconto;

        const totalGeral = subtotal - desconto + taxaEntrega;

        // Atualiza os valores exibidos na tela
        $('#subtotal').text('R$ ' + subtotal.toFixed(2).replace('.', ','));

        $('#taxa-entrega').text('R$ ' + taxaEntrega.toFixed(2).replace('.', ','));

        $('#desconto').text('R$ ' + desconto.toFixed(2).replace('.', ','));

        //tofixed(2) formata o número para ter duas casas decimais, e replace('.', ',') substitui o ponto decimal por vírgula, conforme a convenção brasileira.
        $('#total-geral').text('R$ ' + totalGeral.toFixed(2).replace('.', ','));

        $('#desconto').text('R$ ' + desconto.toFixed(2).replace('.', ','));
    }



    // Restaurar pedido salvo no LocalStorage
    const pedidoSalvo = localStorage.getItem('rascunho_pedido'); //getItem() recupera o valor armazenado no LocalStorage. Se não houver valor, retorna null.
    // setItem: salva e getItem: recupera. Ambos usam uma chave para identificar o valor armazenado. No caso, a chave é 'rascunho_pedido'.
    if (pedidoSalvo) {
        const pedido = JSON.parse(pedidoSalvo);

        $('#select-lanche').val(pedido.lanche);
        $('#input-qtd').val(pedido.qtd);
        $('#select-entrega').val(pedido.entrega);

        calcularTotal();
    }






    // Escutadores em tempo real. O javascript fica observando mudanças nos elementos e recalcula o total sempre que houver uma alteração.
    $('#select-lanche, #select-entrega, .check-adicional').on('change', calcularTotal);

    $('#input-qtd').on('input change', calcularTotal);


    // Botão para aumentar a quantidade
    $('#btn-mais').on('click', function () {
        let qtd = parseInt($('#input-qtd').val()) || 1;
        qtd++; // Incrementa a quantidade
        $('#input-qtd').val(qtd);
        calcularTotal();
    });

    // Botão para diminuir a quantidade
    $('#btn-menos').on('click', function () {
        let qtd = parseInt($('#input-qtd').val()) || 1;

        if (qtd > 1) {  // If Evita que a quantidade seja menor que 1
            qtd--;
            $('#input-qtd').val(qtd);
            calcularTotal();
        }
    });


    // Aplicar cupom de desconto
    $('#btn-cupom').on('click', function () {

        const cupom = $('#input-cupom').val();

        if (cupom === 'IFSC10') {
            percentualDesconto = 0.10;
            alert('Cupom aplicado! Desconto de 10%.');
        } else {
            percentualDesconto = 0;
            alert('Cupom inválido.');
        }

        calcularTotal();
    });



    // Salvar no LocalStorage - exatamento como está no roteiro do professor.
    $('#btn-finalizar').on('click', function () {

        const pedido = {
            lanche: $('#select-lanche').val(),
            qtd: $('#input-qtd').val(),
            entrega: $('#select-entrega').val()
        };

        localStorage.setItem('rascunho_pedido', JSON.stringify(pedido)); // Salva o pedido no LocalStorage como uma string JSON.

        alert('Pedido salvo no navegador!');
    });




});