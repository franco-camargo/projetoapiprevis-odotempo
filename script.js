// LINHA 1: Definição dos elementos da DOM capturados pelo ID
const selectCountry = document.getElementById('select-country'); // LINHA 2: Seleciona o elemento select de País
const selectState = document.getElementById('select-state'); // LINHA 3: Seleciona o elemento select de Estado
const selectCity = document.getElementById('select-city'); // LINHA 4: Seleciona o elemento select de Cidade
const btnSearch = document.getElementById('btn-search'); // LINHA 5: Seleciona o botão de disparo de consulta
const weatherCard = document.getElementById('weather-card'); // LINHA 6: Seleciona o container do card onde os dados aparecem
const cityNameEl = document.getElementById('city-name'); // LINHA 7: Seleciona o campo textual do nome da cidade
const weatherDescEl = document.getElementById('weather-description'); // LINHA 8: Seleciona o campo textual de descrição do clima
const currentTempEl = document.getElementById('current-temp'); // LINHA 9: Seleciona o elemento para exibir a temperatura em graus Celsius
const weatherIconEl = document.getElementById('weather-icon'); // LINHA 10: Seleciona o elemento de imagem para ícone climático
const bgAnimation = document.getElementById('background-animation'); // LINHA 11: Seleciona o container de fundo para injeção de animações
let chartInstance = null; // LINHA 12: Variável global que armazenará a instância ativa do gráfico Chart.js

// LINHA 14: Estrutura de dados contendo Estados/Regiões e Cidades vinculadas a cada país
const countryData = { // LINHA 15: Mapeamento hierárquico por Código ISO de país
  IT: { // LINHA 16: Itália
    states: { // LINHA 17: Regiões da Itália
      'Lazio': ['Roma'], // LINHA 18: Cidade de Roma
      'Lombardia': ['Milão'], // LINHA 19: Cidade de Milão
      'Campania': ['Napoli'], // LINHA 20: Cidade de Nápoles
      'Piemonte': ['Turim'], // LINHA 21: Cidade de Turim
      'Toscana': ['Florença'], // LINHA 22: Cidade de Florença
      'Veneto': ['Veneza'] // LINHA 23: Cidade de Veneza
    } // LINHA 24: Fim das regiões da Itália
  }, // LINHA 25: Fim Itália
  FR: { // LINHA 26: França
    states: { // LINHA 27: Regiões da França
      'Île-de-France': ['Paris'], // LINHA 28: Cidade de Paris
      'Provence-Alpes-Côte d\'Azur': ['Marseille', 'Nice'], // LINHA 29: Cidades de Marselha e Nice
      'Auvergne-Rhône-Alpes': ['Lyon'], // LINHA 30: Cidade de Lyon
      'Occitanie': ['Toulouse'] // LINHA 31: Cidade de Toulouse
    } // LINHA 32: Fim das regiões da França
  }, // LINHA 33: Fim França
  PT: { // LINHA 34: Portugal
    states: { // LINHA 35: Distritos de Portugal
      'Lisboa': ['Lisboa', 'Amadora'], // LINHA 36: Cidades do distrito de Lisboa
      'Porto': ['Porto', 'Vila Nova de Gaia'], // LINHA 37: Cidades do distrito do Porto
      'Braga': ['Braga'], // LINHA 38: Cidade de Braga
      'Coimbra': ['Coimbra'] // LINHA 39: Cidade de Coimbra
    } // LINHA 40: Fim dos distritos de Portugal
  }, // LINHA 41: Fim Portugal
  EG: { // LINHA 42: Egito
    states: { // LINHA 43: Províncias do Egito
      'Cairo': ['Cairo'], // LINHA 44: Cidade de Cairo
      'Alexandria': ['Alexandria'], // LINHA 45: Cidade de Alexandria
      'Giza': ['Giza'], // LINHA 46: Cidade de Giza
      'Luxor': ['Luxor'] // LINHA 47: Cidade de Luxor
    } // LINHA 48: Fim das províncias do Egito
  }, // LINHA 49: Fim Egito
  SN: { // LINHA 50: Senegal
    states: { // LINHA 51: Regiões do Senegal
      'Dakar': ['Dakar', 'Pikine', 'Rufisque'], // LINHA 52: Cidades de Dakar
      'Thiès': ['Thiès', 'Touba'], // LINHA 53: Cidades de Thiès
      'Saint-Louis': ['Saint-Louis'] // LINHA 54: Cidade de Saint-Louis
    } // LINHA 55: Fim das regiões do Senegal
  }, // LINHA 56: Fim Senegal
  IR: { // LINHA 57: Irã
    states: { // LINHA 58: Províncias do Irã
      'Teerã': ['Teerã'], // LINHA 59: Cidade de Teerã
      'Razavi Khorasan': ['Mashhad'], // LINHA 60: Cidade de Mashhad
      'Isfahan': ['Isfahan'], // LINHA 61: Cidade de Isfahan
      'Fars': ['Shiraz'] // LINHA 62: Cidade de Shiraz
    } // LINHA 63: Fim das províncias do Irã
  }, // LINHA 64: Fim Irã
  ZA: { // LINHA 65: África do Sul
    states: { // LINHA 66: Províncias da África do Sul
      'Gauteng': ['Joanesburgo', 'Pretória'], // LINHA 67: Cidades de Gauteng
      'Cabo Ocidental': ['Cidade do Cabo'], // LINHA 68: Cidade do Cabo
      'KwaZulu-Natal': ['Durban'] // LINHA 69: Cidade de Durban
    } // LINHA 70: Fim das províncias da África do Sul
  }, // LINHA 71: Fim África do Sul
  NG: { states: { 'Lagos': ['Lagos'], 'FCT': ['Abuja'] } }, // LINHA 72: Nigéria
  AO: { states: { 'Luanda': ['Luanda'], 'Huambo': ['Huambo'] } }, // LINHA 73: Angola
  MZ: { states: { 'Maputo': ['Maputo'], 'Sofala': ['Beira'] } }, // LINHA 74: Moçambique
  MA: { states: { 'Casablanca-Settat': ['Casablanca'], 'Rabat-Salé-Kénitra': ['Rabat'] } }, // LINHA 75: Marrocos
  KE: { states: { 'Nairobi': ['Nairóbi'], 'Mombasa': ['Mombaça'] } } // LINHA 76: Quênia
}; // LINHA 77: Fim do mapeamento internacional

// LINHA 79: Lista de países estáticos
const customCountries = [ // LINHA 80: Array de países exibidos no botão/select
  { name: 'Brasil', code: 'BR' }, // LINHA 81: Brasil
  { name: 'Itália', code: 'IT' }, // LINHA 82: Itália
  { name: 'França', code: 'FR' }, // LINHA 83: França
  { name: 'Portugal', code: 'PT' }, // LINHA 84: Portugal
  { name: 'Egito', code: 'EG' }, // LINHA 85: Egito
  { name: 'Senegal', code: 'SN' }, // LINHA 86: Senegal
  { name: 'Irã', code: 'IR' }, // LINHA 87: Irã
  { name: 'África do Sul', code: 'ZA' }, // LINHA 88: África do Sul
  { name: 'Nigéria (África)', code: 'NG' }, // LINHA 89: Nigéria
  { name: 'Angola (África)', code: 'AO' }, // LINHA 90: Angola
  { name: 'Moçambique (África)', code: 'MZ' }, // LINHA 91: Moçambique
  { name: 'Marrocos (África)', code: 'MA' }, // LINHA 92: Marrocos
  { name: 'Quênia (África)', code: 'KE' } // LINHA 93: Quênia
]; // LINHA 94: Fim da lista de países

// LINHA 96: Evento acionado ao carregar o HTML
document.addEventListener('DOMContentLoaded', () => { // LINHA 97: Escutador DOMContentLoaded
  loadCountries(); // LINHA 98: Preenche a lista de países no menu
}); // LINHA 99: Fim do evento

// LINHA 101: Preenche o botão/select de países
function loadCountries() { // LINHA 102: Função de preenchimento dos países
  selectCountry.innerHTML = '<option value="">Selecione um País...</option>'; // LINHA 103: Opção neutra
  customCountries.forEach(country => { // LINHA 104: Percorre os países
    const option = document.createElement('option'); // LINHA 105: Cria tag option
    option.value = country.code; // LINHA 106: Código ISO
    option.textContent = country.name; // LINHA 107: Nome visível
    selectCountry.appendChild(option); // LINHA 108: Insere no HTML
  }); // LINHA 109: Fim do loop
} // LINHA 110: Fim da função loadCountries

// LINHA 112: Listener acionado quando um país é selecionado
selectCountry.addEventListener('change', () => { // LINHA 113: Escuta alteração do País
  const selectedCode = selectCountry.value; // LINHA 114: Obtém o código do país escolhido
  
  selectState.innerHTML = '<option value="">Selecione um Estado / Região...</option>'; // LINHA 115: Limpa os estados
  selectCity.innerHTML = '<option value="">Selecione primeiro o Estado / Região</option>'; // LINHA 116: Reseta as cidades
  selectCity.disabled = true; // LINHA 117: Bloqueia a seleção de cidades

  if (!selectedCode) { // LINHA 118: Se nenhum país estiver selecionado
    selectState.disabled = true; // LINHA 119: Desabilita o combo de estados
    return; // LINHA 120: Aborta a execução
  } // LINHA 121: Fim da validação

  selectState.disabled = false; // LINHA 123: Habilita o botão/select de estados

  if (selectedCode === 'BR') { // LINHA 125: Se o país selecionado for o Brasil
    loadBrazilianStates(); // LINHA 126: Busca os estados do Brasil via API do IBGE
  } else { // LINHA 127: Se for qualquer outro país
    const states = countryData[selectedCode]?.states || {}; // LINHA 128: Obtém as províncias/regiões cadastradas
    Object.keys(states).forEach(stateName => { // LINHA 129: Itera pelas províncias/regiões
      const option = document.createElement('option'); // LINHA 130: Cria tag option
      option.value = stateName; // LINHA 131: Atribui o nome da região ao valor
      option.textContent = stateName; // LINHA 132: Exibe o nome da região
      selectState.appendChild(option); // LINHA 133: Adiciona a opção no select de estados
    }); // LINHA 134: Fim da iteração de estados internacionais
  } // LINHA 135: Fim da condicional de países
}); // LINHA 136: Fim do listener do país

// LINHA 138: Carrega os estados do Brasil utilizando a API do IBGE
async function loadBrazilianStates() { // LINHA 139: Função assíncrona
  try { // LINHA 140: Captura de exceções
    // LINHA 141 [REQUISIÇÃO UTILIZADA]: API publica do IBGE para buscar a lista de estados do Brasil
    const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome'); // LINHA 141
    const states = await response.json(); // LINHA 142: Converte resposta para JSON
    states.forEach(state => { // LINHA 143: Percorre os estados do IBGE
      const option = document.createElement('option'); // LINHA 144: Cria elemento de opção
      option.value = state.sigla; // LINHA 145: Define a sigla (ex: SP, RJ)
      option.textContent = state.nome; // LINHA 146: Define o nome visível do estado
      selectState.appendChild(option); // LINHA 147: Adiciona ao combo de estados
    }); // LINHA 148: Fim do loop do IBGE
  } catch (error) { // LINHA 149: Tratamento de erro de conexão
    console.error('Erro ao carregar estados do IBGE:', error); // LINHA 150: Imprime o erro no console
  } // LINHA 151: Fim do bloco try/catch
} // LINHA 152: Fim da função loadBrazilianStates

// LINHA 154: Listener acionado quando um Estado/Região é escolhido
selectState.addEventListener('change', async () => { // LINHA 155: Escuta alteração do seletor de estados
  const selectedCountryCode = selectCountry.value; // LINHA 156: Pega o país atual
  const selectedStateValue = selectState.value; // LINHA 157: Pega o estado/região atual

  selectCity.innerHTML = '<option value="">Selecione uma Cidade...</option>'; // LINHA 158: Limpa e abre o combo de cidades

  if (!selectedStateValue) { // LINHA 159: Se o estado estiver em branco
    selectCity.disabled = true; // LINHA 160: Bloqueia o seletor de cidades
    return; // LINHA 161: Aborta a função
  } // LINHA 162: Fim do teste

  selectCity.disabled = false; // LINHA 164: Libera o campo de cidade

  if (selectedCountryCode === 'BR') { // LINHA 166: Se for o Brasil
    try { // LINHA 167: Início do bloco assíncrono para buscar cidades do estado no IBGE
      // LINHA 168 [REQUISIÇÃO UTILIZADA]: API publica do IBGE para buscar cidades vinculadas à sigla do estado
      const response = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${selectedStateValue}/municipios`); // LINHA 168
      const cities = await response.json(); // LINHA 169: Converte para JSON
      cities.forEach(city => { // LINHA 170: Itera pelas cidades brasileiras
        const option = document.createElement('option'); // LINHA 171: Cria opção HTML
        option.value = city.nome; // LINHA 172: Define valor do município
        option.textContent = city.nome; // LINHA 173: Define o nome do município
        selectCity.appendChild(option); // LINHA 174: Insere no campo de cidades
      }); // LINHA 175: Fim do loop de cidades do IBGE
    } catch (error) { // LINHA 176: Captura erros da consulta de cidades brasileiras
      console.error('Erro ao carregar cidades brasileiras:', error); // LINHA 177: Loga erro no console
    } // LINHA 178: Fim do bloco try/catch
  } else { // LINHA 179: Para os demais países internacionais
    const cities = countryData[selectedCountryCode]?.states[selectedStateValue] || []; // LINHA 180: Obtém as cidades da região
    cities.forEach(cityName => { // LINHA 181: Percorre as cidades cadastradas
      const option = document.createElement('option'); // LINHA 182: Cria tag option
      option.value = cityName; // LINHA 183: Atribui nome da cidade
      option.textContent = cityName; // LINHA 184: Exibe o nome da cidade
      selectCity.appendChild(option); // LINHA 185: Adiciona no combo de cidades
    }); // LINHA 186: Fim do loop de cidades internacionais
  } // LINHA 187: Fim do tratamento por país
}); // LINHA 188: Fim do listener de estados

// LINHA 190: Manipulador do clique no botão de consulta do clima
btnSearch.addEventListener('click', async () => { // LINHA 191: Listener assíncrono do botão de consulta
  const cityName = selectCity.value; // LINHA 192: Pega o nome da cidade selecionada no combo

  if (!cityName) { // LINHA 193: Verifica se nenhuma cidade foi escolhida
    alert('Por favor, selecione uma cidade.'); // LINHA 194: Alerta o usuário do preenchimento obrigatório
    return; // LINHA 195: Interrompe a consulta
  } // LINHA 196: Fim da verificação

  // LINHA 198: Geocodificação - Transforma o Nome da Cidade em Latitude e Longitude
  try { // LINHA 199: Inicia fluxo assíncrono para obtenção de coordenadas
    // LINHA 200 [REQUISIÇÃO UTILIZADA]: API da Open-Meteo para transformar nomes de cidades em coordenadas Geográficas
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=pt&format=json`); // LINHA 200
    const geoData = await geoResponse.json(); // LINHA 201: Converte o resultado de geocodificação para formato JSON

    if (!geoData.results || geoData.results.length === 0) { // LINHA 202: Valida se a API retornou alguma coordenada válida
      alert('Cidade não encontrada na base meteorológica.'); // LINHA 203: Exibe alerta de erro
      return; // LINHA 204: Aborta a função
    } // LINHA 205: Fim da verificação de resultados de geolocalização

    const { latitude, longitude, name, country } = geoData.results[0]; // LINHA 206: Extrai as coordenadas e dados do primeiro resultado
    getWeatherData(latitude, longitude, `${name}, ${country}`); // LINHA 207: Invoca a função de busca do clima passando coordenadas e rótulo
  } catch (error) { // LINHA 208: Captura de falhas no processo de Geocodificação
    console.error('Erro na Geocodificação:', error); // LINHA 209: Registra o erro no console
  } // LINHA 210: Fim do tratamento do Geocoding
}); // LINHA 211: Fim da ação do botão de pesquisa

// LINHA 213: Função principal de consumo de dados climáticos da API Open-Meteo
async function getWeatherData(lat, lon, locationLabel) { // LINHA 214: Aceita latitude, longitude e o nome formatado da localização
  try { // LINHA 215: Início do bloco protegido para consulta meteorológica
    // LINHA 216 [REQUISIÇÃO UTILIZADA]: API da Open-Meteo requisitando temperatura atual, código do tempo e previsão de 7 dias
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`); // LINHA 216
    const data = await weatherResponse.json(); // LINHA 217: Converte a payload de dados do clima para objeto JSON

    displayWeather(data, locationLabel); // LINHA 218: Atualiza os dados visuais textuais do clima na tela
    updateBackgroundAnimation(data.current_weather.weathercode); // LINHA 219: Atualiza os efeitos visuais do fundo conforme a condição climática
    renderChart(data.daily); // LINHA 220: Gera ou redesenha o gráfico de temperaturas de uma semana
  } catch (error) { // LINHA 221: Captura erros na consulta da previsão do tempo
    console.error('Erro ao obter dados do clima:', error); // LINHA 222: Imprime mensagem de erro no console
  } // LINHA 223: Fim do bloco try/catch do clima
} // LINHA 224: Fim da função getWeatherData

// LINHA 226: Mapeador de códigos WMO da Open-Meteo para textos legíveis e imagens
function getWeatherDescription(code) { // LINHA 227: Recebe o código numérico fornecido pela Open-Meteo
  const weatherCodes = { // LINHA 228: Dicionário contendo mapeamentos do código climático
    0: { desc: 'Céu Limpo', icon: 'https://cdn-icons-png.flaticon.com/512/869/869869.png' }, // LINHA 229: Limpo / Ensolarado
    1: { desc: 'Predominantemente Limpo', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163661.png' }, // LINHA 230: Poucas nuvens
    2: { desc: 'Parcialmente Nublado', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163661.png' }, // LINHA 231: Parcialmente nublado
    3: { desc: 'Encoberto', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163624.png' }, // LINHA 232: Céu coberto
    45: { desc: 'Névoa', icon: 'https://cdn-icons-png.flaticon.com/512/4005/4005901.png' }, // LINHA 233: Névoa úmida
    51: { desc: 'Garoa Leve', icon: 'https://cdn-icons-png.flaticon.com/512/3351/3351558.png' }, // LINHA 234: Garoa fina
    61: { desc: 'Chuva Leve', icon: 'https://cdn-icons-png.flaticon.com/512/3351/3351558.png' }, // LINHA 235: Chuva fraca
    63: { desc: 'Chuva Moderada', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163657.png' }, // LINHA 236: Chuva regular
    65: { desc: 'Chuva Forte', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163657.png' }, // LINHA 237: Chuva intensa
    80: { desc: 'Pancadas de Chuva', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163657.png' }, // LINHA 238: Tempestade transitória
    95: { desc: 'Trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146860.png' } // LINHA 239: Tempestades elétricas
  }; // LINHA 240: Fim do mapeamento
  return weatherCodes[code] || { desc: 'Condição Desconhecida', icon: 'https://cdn-icons-png.flaticon.com/512/869/869869.png' }; // LINHA 241: Retorna a condição mapeada ou um objeto genérico padrão
} // LINHA 242: Fim da função getWeatherDescription

// LINHA 244: Atualiza os elementos visuais na página
function displayWeather(data, locationLabel) { // LINHA 245: Recebe objeto de dados e o texto do local
  const current = data.current_weather; // LINHA 246: Extrai o objeto de clima atual da payload
  const info = getWeatherDescription(current.weathercode); // LINHA 247: Obtém descrição e ícone correspondentes ao código obtido

  cityNameEl.textContent = locationLabel; // LINHA 248: Escreve o nome do município/país na interface
  weatherDescEl.textContent = info.desc; // LINHA 249: Exibe a descrição traduzida do tempo
  currentTempEl.textContent = `${Math.round(current.temperature)}°C`; // LINHA 250: Arredonda e exibe a temperatura atual
  weatherIconEl.src = info.icon; // LINHA 251: Atualiza o atributo src do campo da imagem com o ícone do clima
  
  weatherCard.style.display = 'block'; // LINHA 252: Altera a propriedade display para tornar o card visível
} // LINHA 253: Fim da função displayWeather

// LINHA 255: Gera animações no fundo em conformidade com as condições meteorológicas
function updateBackgroundAnimation(code) { // LINHA 256: Aceita o código numérico meteorológico
  bgAnimation.innerHTML = ''; // LINHA 257: Remove animações anteriores da tela limpando a div container

  if ([51, 61, 63, 65, 80].includes(code)) { // LINHA 258: Verifica se o código atual é referente à chuva
    for (let i = 0; i < 60; i++) { // LINHA 259: Cria um laço de repetição para gerar 60 gotas soltas de chuva
      const drop = document.createElement('div'); // LINHA 260: Instancia um elemento div para ser a gota
      drop.classList.add('rain-drop'); // LINHA 261: Adiciona a classe estilizada 'rain-drop'
      drop.style.left = `${Math.random() * 100}%`; // LINHA 262: Define uma posição horizontal randômica na tela
      drop.style.animationDuration = `${0.5 + Math.random() * 0.5}s`; // LINHA 263: Aplica velocidades variadas de queda para cada gota
      drop.style.animationDelay = `${Math.random() * 2}s`; // LINHA 264: Aplica atrasos para tornar a animação fluida
      bgAnimation.appendChild(drop); // LINHA 265: Adiciona a gota gerada à div principal de background
    } // LINHA 266: Fim do loop de criação de gotas de chuva
  } else if ([0, 1].includes(code)) { // LINHA 267: Se o tempo for ensolarado ou limpo
    const sun = document.createElement('div'); // LINHA 268: Cria a div representativa da iluminação do Sol
    sun.classList.add('sun-glow'); // LINHA 269: Vincula a classe CSS 'sun-glow' para os raios
    bgAnimation.appendChild(sun); // LINHA 270: Adiciona o elemento de Sol na div animada
  } // LINHA 271: Fim das validações condicionais de animação
} // LINHA 272: Fim da função updateBackgroundAnimation

// LINHA 274: Renderização do Gráfico Semanal via biblioteca Chart.js
function renderChart(dailyData) { // LINHA 275: Recebe os dados de previsão diários para os próximos 7 dias
  const ctx = document.getElementById('weekly-chart').getContext('2d'); // LINHA 276: Obtém o contexto 2D do Canvas HTML

  if (chartInstance) { // LINHA 277: Testa se já existe uma instância do gráfico criada anteriormente
    chartInstance.destroy(); // LINHA 278: Destrói o gráfico antigo para liberar recursos e permitir que o novo seja desenhado sem sobreposição
  } // LINHA 279: Fim da destruição da instância anterior

  const labels = dailyData.time.map(date => { // LINHA 280: Mapeia as datas brutas recebidas
    const d = new Date(date + 'T00:00:00'); // LINHA 281: Cria um objeto de data tratando fusos horários
    return d.toLocaleDateString('pt-BR', { weekday: 'short' }); // LINHA 282: Formata a data retornando a abreviação do dia da semana (ex: seg, ter)
  }); // LINHA 283: Fim do mapeamento das datas

  chartInstance = new Chart(ctx, { // LINHA 284: Instancia o novo gráfico do Chart.js
    type: 'line', // LINHA 285: Define o tipo do gráfico como Gráfico de Linhas
    data: { // LINHA 286: Objeto de dados do gráfico
      labels: labels, // LINHA 287: Atribui os dias da semana formatados para o eixo X
      datasets: [ // LINHA 288: Conjunto de dados contendo os dados das linhas
        { // LINHA 289: Dataset de Temperaturas Máximas
          label: 'Máxima (°C)', // LINHA 290: Legenda exibida na caixa explicativa
          data: dailyData.temperature_2m_max, // LINHA 291: Array de temperaturas máximas lidas da API
          borderColor: '#ff4b4b', // LINHA 292: Cor vermelha para indicar a linha de máximas
          backgroundColor: 'rgba(255, 75, 75, 0.2)', // LINHA 293: Preenchimento translúcido sob a linha
          tension: 0.4 // LINHA 294: Suavização da curva da linha
        }, // LINHA 295: Fim da série das temperaturas máximas
        { // LINHA 296: Dataset de Temperaturas Mínimas
          label: 'Mínima (°C)', // LINHA 297: Legenda da série de mínimas
          data: dailyData.temperature_2m_min, // LINHA 298: Array com as menores temperaturas diárias da API
          borderColor: '#00d2ff', // LINHA 299: Cor azul para indicar a linha de temperaturas baixas
          backgroundColor: 'rgba(0, 210, 255, 0.2)', // LINHA 300: Preenchimento translúcido sob a linha de mínimas
          tension: 0.4 // LINHA 301: Suavização das curvas do gráfico
        } // LINHA 302: Fim da série das temperaturas mínimas
      ] // LINHA 303: Fim dos datasets
    }, // LINHA 304: Fim da estrutura de dados
    options: { // LINHA 305: Configurações de exibição do gráfico
      responsive: true, // LINHA 306: Garante redimensionamento automático de acordo com a tela
      plugins: { // LINHA 307: Plugins visuais do gráfico
        legend: { labels: { color: '#ffffff' } } // LINHA 308: Altera a cor do texto das legendas superiores para branco
      }, // LINHA 309: Fim dos plugins
      scales: { // LINHA 310: Eixos do gráfico
        x: { ticks: { color: '#ffffff' } }, // LINHA 311: Define os textos dos dias da semana (Eixo X) em cor branca
        y: { ticks: { color: '#ffffff' } } // LINHA 312: Define os valores do eixo vertical de graus (Eixo Y) em cor branca
      } // LINHA 313: Fim das escalas
    } // LINHA 314: Fim das opções do gráfico
  }); // LINHA 315: Fim da instanciação do Chart.js
} // LINHA 316: Fim da função renderChart