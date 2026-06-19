import React, { useEffect, useState } from 'react';
import { RARITIES } from '../constants';

// Renders the active NPC dialog, with service actions depending on NPC type.
// Closes on Space (handled by engine globally) or via OK button.
export default function NPCModal({ engine, modal }) {
  const [view, setView] = useState('dialog'); // dialog | shop | storage | smith
  const npc = modal?.npc;

  useEffect(() => { setView('dialog'); }, [npc?.id]);

  if (!modal || modal.type !== 'npc' || !npc) return null;
  const player = engine.getPlayer();

  return (
    <div className="absolute inset-0 z-40 flex items-end justify-center pointer-events-auto" style={{ paddingBottom: 100 }}>
      <div className="pixel-window w-full max-w-xl">
        <div className="pixel-window-header">
          <span className="text-sm">{npc.sprite} {npc.name}</span>
          <button className="pixel-btn-x" onClick={() => engine.closeModal()}>X</button>
        </div>
        <div className="pixel-window-body min-h-[140px]">
          {view === 'dialog' && (
            <div className="text-white text-sm space-y-3">
              <div className="bg-[#1d6cf3] border-2 border-white text-white px-3 py-2" style={{ fontFamily: 'monospace' }}>
                "{npc.dialog}"
              </div>
              <div className="flex flex-wrap gap-2">
                {npc.type === 'merchant' && <PixelButton onClick={() => setView('shop')}>🛒 Comprar</PixelButton>}
                {npc.type === 'alchemist' && <PixelButton onClick={() => setView('shop')}>⚗️ Poções</PixelButton>}
                {npc.type === 'smith' && <PixelButton onClick={() => setView('smith')}>🔨 Aprimorar</PixelButton>}
                {npc.type === 'storage' && <PixelButton onClick={() => setView('storage')}>📦 Armazém</PixelButton>}
                {npc.type === 'trainer' && (
                  <PixelButton onClick={() => { engine.trainSkillPoint(); }}>
                    🌟 Treinar ({250 + player.level * 100}g)
                  </PixelButton>
                )}
              </div>
              <div className="text-center text-yellow-300 text-xs mt-2 animate-pulse">
                [ESPAÇO] OK
              </div>
            </div>
          )}
          {view === 'shop' && <ShopView engine={engine} npc={npc} onBack={() => setView('dialog')} />}
          {view === 'storage' && <StorageView engine={engine} onBack={() => setView('dialog')} />}
          {view === 'smith' && <SmithView engine={engine} onBack={() => setView('dialog')} />}
        </div>
        <div className="pixel-window-footer flex justify-between text-xs text-white">
          <span>💰 {player.gold.toLocaleString()}</span>
          <button onClick={() => engine.closeModal()} className="pixel-btn">OK [Espaço]</button>
        </div>
      </div>
    </div>
  );
}

function PixelButton({ children, onClick }) {
  return (
    <button onClick={onClick} className="pixel-btn">{children}</button>
  );
}

function ShopView({ engine, npc, onBack }) {
  const isAlchemist = npc.type === 'alchemist';
  let stock = engine.getMerchantStock();
  if (isAlchemist) stock = stock.filter(i => i.type === 'consumable');
  return (
    <div className="space-y-2 text-white text-xs">
      <div className="grid grid-cols-3 gap-2 max-h-60 overflow-y-auto">
        {stock.map((item, i) => (
          <div key={i} className="pixel-slot p-2 text-center">
            <div className="text-2xl">{item.icon}</div>
            <div className="truncate" style={{ color: RARITIES[item.rarity]?.color }}>{item.name}</div>
            <div className="text-yellow-300">{item.shopPrice}g</div>
            <button onClick={() => engine.buyItem(item)} className="pixel-btn-sm mt-1 w-full">Comprar</button>
          </div>
        ))}
      </div>
      <button onClick={onBack} className="pixel-btn-sm">← Voltar</button>
    </div>
  );
}

function StorageView({ engine, onBack }) {
  const player = engine.getPlayer();
  const inv = player.inventory;
  const storage = player.storage || [];
  return (
    <div className="text-white text-xs space-y-2">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="font-bold mb-1">Inventário ({inv.length})</div>
          <div className="grid grid-cols-4 gap-1 max-h-48 overflow-y-auto">
            {inv.map(it => (
              <button key={it.id} onClick={() => engine.depositItem(it.id)} className="pixel-slot aspect-square text-lg" title={`Depositar ${it.name}`}>
                {it.icon}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="font-bold mb-1">Armazém ({storage.length})</div>
          <div className="grid grid-cols-4 gap-1 max-h-48 overflow-y-auto">
            {storage.map(it => (
              <button key={it.id} onClick={() => engine.withdrawItem(it.id)} className="pixel-slot aspect-square text-lg" title={`Retirar ${it.name}`}>
                {it.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="text-white/60">Clique para mover entre inventário e armazém.</div>
      <button onClick={onBack} className="pixel-btn-sm">← Voltar</button>
    </div>
  );
}

function SmithView({ engine, onBack }) {
  const player = engine.getPlayer();
  const slots = Object.entries(player.equipment).filter(([, it]) => it);
  return (
    <div className="text-white text-xs space-y-2">
      <div className="text-white/70">Selecione um equipamento para aprimorar (custa ouro + 1 material):</div>
      <div className="grid grid-cols-2 gap-2">
        {slots.length === 0 && <div className="text-white/40 col-span-2 text-center py-4">Nenhum item equipado.</div>}
        {slots.map(([slot, it]) => (
          <button key={slot} onClick={() => engine.upgradeEquippedItem(slot)} className="pixel-slot p-2 text-left">
            <div className="text-lg">{it.icon} <span style={{ color: RARITIES[it.rarity]?.color }}>{it.name}</span></div>
            <div className="text-yellow-300">Custo: {(it.level || 1) * 50}g + 1 material</div>
          </button>
        ))}
      </div>
      <button onClick={onBack} className="pixel-btn-sm">← Voltar</button>
    </div>
  );
}
