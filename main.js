// Função responsavel por guardar a lógica da Li/task

// Seleciona o elemento da lista onde as tarefas serão inseridas
const criarTarefa = (evento) => {
    
    evento.preventDefault();
    
    const list = document.querySelector("[data-ul]");
    const input = document.querySelector("[data-form-input]");
    const values = input.value;

    //Estou criando uma const chamada yask que esta acessando o index.html e falando para ele que eu vou querer uma <li></li>
    const task = document.createElement('li'); // <li></li>

    // aqui eu acesso a minha task <li></li>, utilizo a propriedade classList para cessar a área de classes da tag que eu criei e uso o método add('task') passando a classe task para a minha tag <li></li>
    task.classList.add('task')                //    <li class="task"> </li>   
    const content = `<p class="content"> ${values}</p>`
    task.innerHTML= content

    // aqui eu estou chamando a const list que guarda a <li></li> e inserindo a const task nessa tag.
    list.appendChild(task);
    input.value= "";

}

//Evento da criação da tarefa - Onde /quando/o que
// onde -> botão
//quando -> clicar
//oque -> criarTarefa()
const novaTarefa=document.querySelector('[data-form-button]')
novaTarefa.addEventListener('click',criarTarefa);
//onde_vai acontecer.addEventListener('qual_e_o_evento','o_que')











// function somar(numero1, numero2) {
//     console.log(numero1+numero2)
// }

// const somar= (numero1, numero2) => console.log(numero1+numero2);
