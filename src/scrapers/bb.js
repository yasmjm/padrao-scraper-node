const puppeteer = require('puppeteer');
const fs = require('fs');

async function scraperBB(numeroLicitacao = '1064141') {
  const browser = await puppeteer.launch({ headless: false, defaultViewport: null });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36');

  try {
    console.log(`🚀 [BB] Acessando licitação: ${numeroLicitacao}`);
    await page.goto(`https://licitacoes-e2.bb.com.br/aop-inter-estatico/pesquisar-processo-publico/${numeroLicitacao}/lotes/0`, { 
      timeout: 40000, waitUntil: 'networkidle2' 
    });

    const selectorMensagens = 'button[aria-label="Histórico de Mensagens"]';
    await page.waitForSelector(selectorMensagens, { visible: true, timeout: 15000 });
    await page.evaluate((sel) => document.querySelector(sel).click(), selectorMensagens);

    await page.waitForSelector('table.bb-table tbody tr', { visible: true, timeout: 15000 });

    const data = await page.evaluate(() => {
      const rows = Array.from(document.querySelectorAll('table.bb-table tbody tr'));
      return rows.map(row => {
        const columns = row.querySelectorAll('td');
        return {
          data_hora: `${columns[0]?.innerText.trim()} ${columns[1]?.innerText.trim()}`,
          participante: columns[2]?.innerText.trim() || '',
          mensagem: columns[3]?.innerText.trim() || '',
        };
      });
    });

    await browser.close();
    return data;
  } catch (error) {
    console.error("❌ [BB] Erro:", error.message);
    await browser.close();
    return null;
  }
}

module.exports = { scraperBB };