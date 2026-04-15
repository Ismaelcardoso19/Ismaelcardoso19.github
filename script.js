
function Check() {



    const inputName = document.getElementById("inputNome").value;
    const inputIdade = document.getElementById("inputIdade").value;
    const sectionResult = document.getElementById("resultado-dieta")

    if (inputName === "" || inputIdade === "") {
        alert('selecione suas informações')
        return;
    }



    //Criação do Objeto!
    const baseDicas = {
        crianças: [
            `Brócolis ajuda a ter super-poderes no crescimento,
            Beber água ajuda o seu cérebro a aprender mais rápido.`

        ],
        adulto: [
            `Próteinas ajudam na recuperação muscular após o trabalho,
             Alimentos integrais dão energia constante para o seu dia.`
        ],
        idosos: [
            `O Ômega 3 é o melhor amigo da sua memória hoje,
            Caminhadas é boas hidratações melhoram a sua circulação.`

        ]
    };


    let categorias = inputIdade < 13 ? "crianças" : (inputIdade < 60 ? "adulto" : "idosos");

    document.getElementById("inputNome").value = "";
    document.getElementById("inputIdade").value = "";


    const listaDicas = baseDicas[categorias];
    const dicaAleatoria = listaDicas[Math.floor(Math.random() * listaDicas.length)];
    sectionResult.classList.add("section-active");


    sectionResult.innerHTML = `

    <h1>Olá ${inputName}! </h1>
    <h3> De acordo com sua faixa Etária...</h3><br>

    <p> Minha Dica de IA é : ${dicaAleatoria}</p>




`;

}