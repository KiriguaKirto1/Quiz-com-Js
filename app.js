function criaCartao(categoria, pergunta, resposta) {
    let container = document.getElementById('container')
    let cartao = document.createElement('article')
    cartao.className = 'cartao'
    cartao.tabIndex = 0
    cartao.setAttribute('role', 'button')
    cartao.setAttribute('aria-label', `${categoria}: ${pergunta}`)

    cartao.innerHTML = `
    <div class="cartao__conteudo">
    <h3>${categoria}</h3>
    <div class="cartao__conteudo__pergunta">
        <p>${pergunta}</p>
    </div>
    <div class="cartao__conteudo__resposta">
        <p>${resposta}</p>
    </div>
    </div>
    `
    let respostaEstaVisivel = false

    function viraCartao() {
        respostaEstaVisivel = !respostaEstaVisivel
        cartao.classList.toggle('active', respostaEstaVisivel)
        cartao.setAttribute(
            'aria-label',
            respostaEstaVisivel ? `${pergunta} Resposta: ${resposta}` : `${categoria}: ${pergunta}`
        )
    }
    cartao.addEventListener('click', viraCartao)
    cartao.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault()
            viraCartao()
        }
    })


    container.appendChild(cartao)

}
