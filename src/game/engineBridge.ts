/**
 * engineBridge — singleton que permite ao gameStore chamar funções do engine
 * sem precisar passar props por toda a árvore de componentes.
 *
 * Home.jsx registra o callback após o engine estar pronto.
 * gameStore.tsx usa o callback quando teleportToBiome é chamado.
 */

type TeleportFn = (biomeId: string) => void;

let _teleportFn: TeleportFn | null = null;

export function registerEngineTeleport(fn: TeleportFn) {
  _teleportFn = fn;
}

export function unregisterEngineTeleport() {
  _teleportFn = null;
}

export function engineTeleportToBiome(biomeId: string) {
  if (_teleportFn) {
    _teleportFn(biomeId);
  }
}
