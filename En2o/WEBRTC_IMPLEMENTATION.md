# Implementação WebRTC para En2o Cloud Gaming

## Visão Geral

Esta implementação demonstra como o streaming de jogos em nuvem pode ser realizado usando a tecnologia WebRTC. O WebRTC (Web Real-Time Communication) permite comunicação peer-to-peer em tempo real diretamente no navegador, tornando-o ideal para streaming de baixa latência.

## Estrutura da Implementação

### 1. Arquivos Principais

- `public/webrtc-streaming.js` - Biblioteca cliente WebRTC reutilizável
- `public/webrtc-demo.html` - Demonstração interativa do streaming WebRTC
- `index.html` e `public/index.html` - Interface principal com integração WebRTC
- `server.js` - Servidor Express (modificado para suportar arquivos estáticos)

### 2. Componentes WebRTC

#### Conexão Peer-to-Peer
```javascript
const configuration = {
    iceServers: [
        { urls: 'stun:stun.l.google.com:19302' }
    ]
};

const peerConnection = new RTCPeerConnection(configuration);
```

#### Canal de Dados
```javascript
const dataChannel = peerConnection.createDataChannel('gameControls');
dataChannel.onopen = () => {
    // Enviar controles do jogo
};
```

## Como Funciona

1. **Estabelecimento da Conexão**
   - O cliente cria uma conexão RTCPeerConnection
   - Configura servidores STUN para descoberta de NAT
   - Cria um canal de dados para controles do jogo

2. **Negociação de Oferta/Resposta**
   - O cliente cria uma oferta WebRTC
   - A oferta é enviada para o servidor de sinalização
   - O servidor responde com uma resposta
   - As credenciais ICE são trocadas

3. **Streaming de Mídia**
   - O servidor captura o vídeo do jogo
   - O vídeo é codificado e transmitido via WebRTC
   - O cliente recebe e exibe o stream de vídeo

4. **Controles em Tempo Real**
   - Inputs do usuário são capturados (teclado, mouse, controle)
   - Os inputs são enviados via canal de dados WebRTC
   - O servidor processa os inputs e atualiza o jogo

## Demonstração

A implementação inclui duas experiências:

1. **Integração Principal** - Clique em "JOGAR AGORA" na página principal
2. **Demonstração Interativa** - Acesse "/webrtc-demo.html" para ver detalhes técnicos

## Limitações da Demonstração

Esta é uma implementação de demonstração que mostra os conceitos principais. Em uma implementação completa, seria necessário:

1. **Servidor de Sinalização** - Para troca de ofertas/respostas
2. **Servidor de Jogo** - Para executar o Hollow Knight e capturar vídeo
3. **Codificação de Vídeo** - Para transmitir o jogo em tempo real
4. **Tratamento de Inputs** - Para enviar controles ao servidor

## Tecnologias Utilizadas

- **WebRTC** - Para streaming peer-to-peer de baixa latência
- **STUN/TURN** - Para descoberta de NAT e relay de mídia
- **Data Channels** - Para comunicação bidirecional de controles
- **Express.js** - Para servir os arquivos estáticos

## Próximos Passos

Para uma implementação completa, considere:

1. Implementar um servidor de sinalização WebSocket
2. Configurar um servidor de jogo com captura de vídeo
3. Adicionar suporte a TURN para redes restritivas
4. Implementar compressão de vídeo e otimização de latência
5. Adicionar suporte a múltiplos jogadores

## Benefícios do WebRTC

- **Baixa Latência** - Ideal para jogos em tempo real
- **Peer-to-Peer** - Reduz a carga nos servidores
- **Nativo no Navegador** - Sem plugins necessários
- **Adaptativo** - Ajusta qualidade conforme a rede