const fs = require('fs');
const path = require('path');
const { scraperBB } = require('./src/scrapers/bb');
// const { scraperPortal } = require('./src/scrapers/portalCompras'); // Próximo passo

async function run() {
    const resultados = {
        ultima_atualizacao: new Date().toISOString(),
        dados: []
    };

    console.log("🛠️  Iniciando Orquestrador de Scrapers...");

    // Executando BB
    const dadosBB = await scraperBB('1064141');
    if (dadosBB) {
        console.log(`✅ BB finalizado com ${dadosBB.length} mensagens.`);
        resultados.dados.push({ portal: 'Banco do Brasil', itens: dadosBB });
    }

    // Salvar em JSON
    const outputPath = path.join(__dirname, 'resultados_licitacoes.json');
    fs.writeFileSync(outputPath, JSON.stringify(resultados, null, 2));

    console.log(`\n💾 Processo concluído! Dados salvos em: ${outputPath}`);
}

run();