function criaCalculadora(){ // factory function retorna objeto
    return {
        display: document.querySelector('.display'),

        inicia(){
            this.cliqueBotoes();
            this.pressionaEnter();
        },

        pressionaEnter(){
            this.display.addEventListener('keydown', e =>{
                if(e.key === 'Enter'){
                    e.preventDefault();
                    this.realizaConta();
                }
            })
        },

        clearDisplay(){
            this.display.value = '';
        },

        deleteOne(){
            this.display.value = this.display.value.slice(0, -1);
        },

        realizaConta(){
            let conta = this.display.value;
            try{
                conta = eval(conta); // este eval faz com que qualquer comando de JS enviado seja realizado
                                     // nao é usado na vida real, como usei so para estudar nao tem problema
                if(!conta){
                    alert('Conta invalida')
                    return;
                }
                this.display.value = conta;
            } catch(e) {
                alert('Conta invalida')
                return;
            }
        },

        cliqueBotoes(){
            document.addEventListener('click', (e) =>{ // arrow function nao deixa o this mudar, vai continuar sendo o objeto.
                const el = e.target;                   // com arrow function o this nao vai mudar para o document.

                if(el.classList.contains('btn-num')){
                    this.btnParaDisplay(el.innerText);
                }

                if(el.classList.contains('btn-clear')){
                    this.clearDisplay();
                }

                if(el.classList.contains('btn-del')){
                    this.deleteOne();
                }

                if(el.classList.contains('btn-eq')){
                    this.realizaConta();
                }
            });
        },
        btnParaDisplay(valor){
            this.display.value += valor;
        },
    };
}

const calculadora = criaCalculadora();
calculadora.inicia();