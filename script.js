/* ==========================================================================
   ESTADO INICIAL DO JOGO (VARIÁVEIS)
   ========================================================================== */
let sustentabilidade = 50;
let producao = 50;
let orcamento = 10000;
let faseAtual = 1;

/* ==========================================================================
   MAPEAMENTO DOS ELEMENTOS DO HTML (DOM)
   ========================================================================== */
const txtSustentabilidade = document.getElementById('sustentabilidade');
const txtProducao = document.getElementById('producao');
const txtOrcamento = document.getElementById('orcamento');
const txtTitulo = document.getElementById('fase-titulo');
const txtDescricao = document.getElementById('descricao');
const containerBotoes = document.getElementById('botoes');
const btnReiniciar = document.getElementById('btn-reiniciar');

/* ==========================================================================
   FUNÇÕES DE ATUALIZAÇÃO E FLUXO
   ========================================================================== */

// Função que atualiza os números na tela sempre que uma decisão é tomada
function atualizarPainel() {
    txtSustentabilidade.innerText = sustentabilidade;
    txtProducao.innerText = producao;
    txtOrcamento.innerText = orcamento;
}

// Função principal que processa a escolha do usuário baseada na fase atual
function fazerEscolha(opcao) {
    if (faseAtual === 1) {
        // Consequências das escolhas da Fase 1
        if (opcao === 1) {
            sustentabilidade -= 20; // Prejudica o meio ambiente
            producao += 25;         // Aumenta muito a produção inicial
            orcamento -= 3000;       // Custo de implantação
        } else {
            sustentabilidade += 25; // Excelente para a biodiversidade
            producao += 10;         // Produção inicial mais tímida
            orcamento -= 4000;       // Implantação um pouco mais cara
        }
        atualizarPainel();
        irParaFase2(); // Avança no jogo
    } 
    else if (faseAtual === 2) {
        // Consequências das escolhas da Fase 2
        if (opcao === 1) {
            sustentabilidade -= 25; // Química pesada mata polinizadores e afeta o solo
            producao += 15;         // Salva a lavoura imediatamente
            orcamento -= 2000;
        } else {
            sustentabilidade += 20; // Protege o ecossistema
            producao += 20;         // Abelhas vivas polinizam e geram MAIS café a longo prazo!
            orcamento -= 1500;       // Custos diluídos com armadilhas biológicas
        }
        atualizarPainel();
        mostrarResultadoFinal(); // Fim das fases, vai para o veredito
    }
}

// Configura o cenário e os botões para a Fase 2
function irParaFase2() {
    faseAtual = 2;
    txtTitulo.innerText = "Fase 2: Controle de Pragas (A Broca-do-Café)";
    txtDescricao.innerText = "Sua plantação cresceu, mas foi atacada pela praga da broca-do-café! Como você vai resolver esse problema para salvar a safra?";
    
    // Injeta os novos botões da fase 2 dinamicamente na tela
    containerBotoes.innerHTML = `
        <button class="btn-opcao" onclick="fazerEscolha(1)">Opção A: Pulverização Química Pesada (Elimina a praga rápido, mas mata polinizadores como as abelhas).</button>
        <button class="btn-opcao" onclick="fazerEscolha(2)">Opção B: Manejo Integrado (MIP) (Usa armadilhas biológicas e preserva os inimigos naturais da praga).</button>
    `;
}

/* ==========================================================================
   TELA FINAL (LÓGICA DO EQUILÍBRIO SUSTENTÁVEL)
   ========================================================================== */
function mostrarResultadoFinal() {
    txtTitulo.innerText = "Resultado da sua Gestão";
    containerBotoes.innerHTML = "";       // Limpa e esconde os botões de escolha
    btnReiniciar.style.display = "block"; // Faz o botão reiniciar aparecer

    // Regras de negócio baseadas no tema do Agrinho (Equilíbrio é tudo)
    if (sustentabilidade <= 15) {
        txtDescricao.innerHTML = "<strong>Fim de Jogo! ❌</strong><br>Sua produção até subiu, mas você esgotou os recursos naturais. O solo ficou infértil, a água secou e a fazenda quebrou devido ao colapso ambiental. Lembre-se: não há agro forte sem futuro sustentável!";
    } 
    else if (producao <= 40) {
        txtDescricao.innerHTML = "<strong>Fim de Jogo! ❌</strong><br>Você preservou a natureza, mas sua produção foi muito baixa e faltou dinheiro para pagar as contas da fazenda. Para o futuro ser sustentável, o agro também precisa ser forte e viável economicamente!";
    } 
    else if (sustentabilidade >= 60 && producao >= 60) {
        txtDescricao.innerHTML = "<strong>Parabéns! Você Venceu! 🏆🌱☕</strong><br>Excelente gestor! Você alcançou o equilíbrio perfeito. Sua fazenda é altamente produtiva e lucra muito, ao mesmo tempo que protege o meio ambiente, os polinizadores e conserva o solo para as próximas gerações. Esse é o futuro do Agro!";
    } 
    else {
        txtDescricao.innerHTML = "<strong>Fazenda Regular! 👍</strong><br>Você conseguiu terminar o ano sem falir e sem destruir o ecossistema, mas ainda pode melhorar o equilíbrio para alcançar a máxima eficiência produtiva e ecológica. Tente novamente!";
    }
}

/* ==========================================================================
   REINICIAR O JOGO
   ========================================================================== */
function reiniciarJogo() {
    // Reseta todas as variáveis para o padrão
    sustentabilidade = 50;
    producao = 50;
    orcamento = 10000;
    faseAtual = 1;
    
    atualizarPainel();
    btnReiniciar.style.display = "none"; // Esconde o botão de reiniciar novamente
    
    // Restaura o texto e os botões da Fase 1
    txtTitulo.innerText = "Fase 1: Preparo do Solo e Sistema";
    txtDescricao.innerText = "Você acabou de herdar uma área para plantar café.