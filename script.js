function mostrar() {
    // value.trim = pego o text digitado ao invez do inpu interio
    const nome = document.getElementById('nome').value.trim()
    const data = document.getElementById('data').value.trim()
    const prof = document.getElementById('prof').value.trim()
    const foto = document.getElementById('foto').files[0]
    const rst = document.getElementById('rst')
    //  ! = inverte o valor, se tver preenchido = falso e nao aparece a mensagem    
    if (!nome || !data || !prof || !foto) {
    rst.innerHTML = '<p>Todos os campos devem ser preenchidos</p>'
    return
}
// '' identifica a string como texto
    if (!foto.type.startsWith('image/')) {
        rst.innerHTML = '<p>O arquivo deve ser uma imagem</p>'
        return
    }
    const fotoURL = URL.createObjectURL(foto)
    const dataBR = data

    // ${} le a varial que esta dentro
    let rstHTML = `
        <h3>Cadastro:</h3>
        <p class="rst-item">Nome: ${nome}</p>
        <p class="rst-item">Data de Nascimento: ${dataBR}</p>
        <p class="rst-item">Profissão: ${prof}</p>
        <img src="${fotoURL}" class="rst-img">
    `

    rst.innerHTML = rstHTML
}