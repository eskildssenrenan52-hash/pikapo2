import { GameProvider, useGame } from './store/gameStore';
import TitleScreen from './components/TitleScreen/PixelArtBackground';
import GameScreen from './components/GameScreen/GameScreen';

function GameContent() {
  const { state } = useGame();

  if (state.screen === 'title') {
    return <TitleScreen />;
  }

  return <GameScreen />;
}

function App() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}

export default App;
