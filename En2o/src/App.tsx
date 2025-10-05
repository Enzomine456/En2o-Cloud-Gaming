import React, { useState } from 'react';
import './App.css';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [showVirtualController, setShowVirtualController] = useState(false);

  const startGame = () => {
    setGameStarted(true);
  };

  const toggleVirtualController = () => {
    setShowVirtualController(!showVirtualController);
  };

  // Fallback icons
  const PlayIcon = () => <span>▶</span>;
  const PauseIcon = () => <span>⏸</span>;
  const ExpandIcon = () => <span>⛶</span>;
  const VolumeIcon = () => <span>🔊</span>;
  const SettingsIcon = () => <span>⚙</span>;
  const UserIcon = () => <span>👤</span>;
  const GamepadIcon = () => <span>🎮</span>;
  const CloudIcon = () => <span>☁️</span>;
  const RedoIcon = () => <span>↻</span>;

  return (
    <div className="cloud-gaming-app">
      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <div className="logo-icon">
            <CloudIcon />
          </div>
          <h1>En2o Cloud Gaming</h1>
        </div>
        <div className="user-controls">
          <div className="user-icon">
            <UserIcon />
          </div>
          <span className="username">Jogador</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {!gameStarted ? (
          // Game Selection Screen
          <div className="game-selection">
            <div className="game-card">
              <div className="game-cover">
                <img 
                  src="https://cdn.akamai.steamstatic.com/steam/apps/367520/header.jpg" 
                  alt="Hollow Knight" 
                  className="cover-image"
                />
              </div>
              <div className="game-info">
                <h2>Hollow Knight</h2>
                <p className="game-description">
                  Explore um vasto mundo interconectado cheio de segredos, perigos e aventuras. 
                  Domine novas habilidades e armas para derrotar inimigos e descobrir mistérios antigos.
                </p>
                <div className="game-meta">
                  <span className="genre">Metroidvania</span>
                  <span className="rating">⭐ 9.0/10</span>
                </div>
                <div className="performance-info">
                  <div className="perf-item">
                    <span>Plataforma:</span>
                    <span className="perf-value">WebGL</span>
                  </div>
                  <div className="perf-item">
                    <span>Tipo:</span>
                    <span className="perf-value">Navegador</span>
                  </div>
                </div>
                <button 
                  className="play-button" 
                  onClick={startGame}
                >
                  JOGAR AGORA
                </button>
              </div>
            </div>
            
            {/* Controller Selection */}
            <div className="controller-section">
              <h2>Controles do Jogo</h2>
              <p>Escolha como você deseja controlar o jogo:</p>
              
              <div className="controller-options">
                <div className="controller-option" onClick={toggleVirtualController}>
                  <div className="controller-icon">🎮</div>
                  <h3>Controle Virtual</h3>
                  <p>Use os controles virtuais na tela com toque sensível</p>
                </div>
                
                <div className="controller-option" onClick={() => setShowVirtualController(false)}>
                  <div className="controller-icon">🕹️</div>
                  <h3>Controle Físico</h3>
                  <p>Conecte seu controle Xbox/PlayStation via USB, Bluetooth ou 2.4GHz</p>
                </div>
              </div>
              
              {showVirtualController && (
                <div className="virtual-controller">
                  <h3>Controle Virtual - Xbox Series X|S</h3>
                  <div className="controller-layout">
                    <div className="dpad">
                      <div className="dpad-btn dpad-up">↑</div>
                      <div className="dpad-btn dpad-left">←</div>
                      <div className="dpad-btn dpad-center"></div>
                      <div className="dpad-btn dpad-right">→</div>
                      <div className="dpad-btn dpad-down">↓</div>
                    </div>
                    
                    <div className="center-controls">
                      <div className="menu-buttons">
                        <div className="menu-btn">View</div>
                        <div className="menu-btn">Menu</div>
                      </div>
                      
                      <div className="joysticks">
                        <div className="joystick">
                          <div className="joystick-handle"></div>
                        </div>
                        <div className="joystick">
                          <div className="joystick-handle"></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="action-buttons">
                      <div className="action-btn btn-y">Y</div>
                      <div className="action-btn btn-x">X</div>
                      <div className="action-btn btn-b">B</div>
                      <div className="action-btn btn-a">A</div>
                    </div>
                    
                    <div className="triggers">
                      <div className="trigger">LT</div>
                      <div className="trigger">RT</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          // Game Embed Screen
          <div className="game-stream">
            <div className="game-container">
              <iframe 
                src="/hollow-knight-main/index.html" 
                className="game-iframe"
                title="Hollow Knight"
                allowFullScreen
              />
              
              {/* Game Controls Overlay */}
              <div className="controls-overlay">
                <button className="control-button" onClick={() => setGameStarted(false)}>
                  ⏹ STOP
                </button>
                <button className="control-button" onClick={() => {
                  const iframe = document.querySelector('.game-iframe') as HTMLIFrameElement;
                  if (iframe) {
                    iframe.requestFullscreen();
                  }
                }}>
                  <ExpandIcon />
                </button>
                <button className="control-button">
                  <VolumeIcon />
                </button>
                <button className="control-button" onClick={toggleVirtualController}>
                  <GamepadIcon />
                </button>
              </div>
            </div>
            
            {/* Game Info Bar */}
            <div className="game-info-bar">
              <div className="game-title">
                <div className="game-icon">
                  <GamepadIcon />
                </div>
                <span>Hollow Knight</span>
              </div>
              <div className="connection-info">
                <div className="connection-status-indicator">
                  <div className="status-dot connected"></div>
                  <span>CARREGADO</span>
                </div>
                <div className="performance-stats">
                  <span>Plataforma: WebGL</span>
                  <span>Tipo: Navegador</span>
                </div>
              </div>
            </div>
            
            {/* Virtual Controller for Game */}
            {showVirtualController && (
              <div className="virtual-controller streaming-controller">
                <div className="controller-layout">
                  <div className="dpad">
                    <div className="dpad-btn dpad-up">↑</div>
                    <div className="dpad-btn dpad-left">←</div>
                    <div className="dpad-btn dpad-center"></div>
                    <div className="dpad-btn dpad-right">→</div>
                    <div className="dpad-btn dpad-down">↓</div>
                  </div>
                  
                  <div className="center-controls">
                    <div className="menu-buttons">
                      <div className="menu-btn">View</div>
                      <div className="menu-btn">Menu</div>
                    </div>
                    
                    <div className="joysticks">
                      <div className="joystick">
                        <div className="joystick-handle"></div>
                      </div>
                      <div className="joystick">
                        <div className="joystick-handle"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="action-buttons">
                    <div className="action-btn btn-y">Y</div>
                    <div className="action-btn btn-x">X</div>
                    <div className="action-btn btn-b">B</div>
                    <div className="action-btn btn-a">A</div>
                  </div>
                  
                  <div className="triggers">
                    <div className="trigger">LT</div>
                    <div className="trigger">RT</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Plataforma En2o Cloud Gaming - Jogue em Qualquer Lugar, A Qualquer Momento</p>
      </footer>
    </div>
  );
}

export default App;