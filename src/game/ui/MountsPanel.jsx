import React, { useState } from 'react';
import { MOUNTS, MOUNT_CATEGORIES, MOUNT_PASSIVE_ABILITIES, getMountsByCategory, getMountSkins } from '../data/mounts';
import { RARITIES } from '../constants';

export default function MountsPanel({ player, engine }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMount, setSelectedMount] = useState(null);
  const [activeTab, setActiveTab] = useState('collection'); // collection, active, stats

  const { mounts } = player;
  const ownedMounts = mounts.owned || [];
  const activeMount = mounts.active ? MOUNTS[mounts.active] : null;

  const filteredMounts = selectedCategory === 'all' 
    ? Object.values(MOUNTS) 
    : getMountsByCategory(selectedCategory);

  const ownedFiltered = filteredMounts.filter(m => ownedMounts.includes(m.name));
  const unownedFiltered = filteredMounts.filter(m => !ownedMounts.includes(m.name));

  const summonMount = (mountId) => {
    if (engine) {
      engine.setActiveMount(mountId);
    }
  };

  const dismissMount = () => {
    if (engine) {
      engine.setActiveMount(null);
    }
  };

  const changeSkin = (mountId, skin) => {
    if (engine) {
      engine.setMountSkin(mountId, skin);
    }
  };

  return (
    <div className="text-white text-xs space-y-3" style={{ fontFamily: 'monospace' }}>
      {/* Tab Navigation */}
      <div className="flex gap-2 mb-3">
        <button 
          onClick={() => setActiveTab('collection')}
          className={`flex-1 py-2 px-3 rounded-lg transition-colors ${activeTab === 'collection' ? 'bg-purple-600 border border-purple-400' : 'bg-white/10 hover:bg-white/20'}`}
        >
          🐴 Coleção
        </button>
        <button 
          onClick={() => setActiveTab('active')}
          className={`flex-1 py-2 px-3 rounded-lg transition-colors ${activeTab === 'active' ? 'bg-purple-600 border border-purple-400' : 'bg-white/10 hover:bg-white/20'}`}
        >
          ⚡ Ativo
        </button>
        <button 
          onClick={() => setActiveTab('stats')}
          className={`flex-1 py-2 px-3 rounded-lg transition-colors ${activeTab === 'stats' ? 'bg-purple-600 border border-purple-400' : 'bg-white/10 hover:bg-white/20'}`}
        >
          📊 Estatísticas
        </button>
      </div>

      {/* Collection Tab */}
      {activeTab === 'collection' && (
        <>
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-3">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-2 py-1 rounded ${selectedCategory === 'all' ? 'bg-yellow-600' : 'bg-white/10 hover:bg-white/20'}`}
            >
              Todos
            </button>
            {Object.entries(MOUNT_CATEGORIES).map(([key, cat]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-2 py-1 rounded ${selectedCategory === key ? 'bg-yellow-600' : 'bg-white/10 hover:bg-white/20'}`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Stats */}
          <div className="bg-white/5 rounded-lg p-2 mb-3">
            <div className="grid grid-cols-2 gap-2 text-center">
              <div>
                <div className="text-lg font-bold text-yellow-400">{ownedMounts.length}</div>
                <div className="text-white/60 text-[10px]">Possuídas</div>
              </div>
              <div>
                <div className="text-lg font-bold text-blue-400">{Object.keys(MOUNTS).length}</div>
                <div className="text-white/60 text-[10px]">Total</div>
              </div>
            </div>
          </div>

          {/* Owned Mounts */}
          {ownedFiltered.length > 0 && (
            <div className="space-y-2">
              <div className="text-green-400 font-bold text-xs mb-2">✨ Suas Montarias</div>
              <div className="grid grid-cols-6 gap-2">
                {ownedFiltered.map(mount => (
                  <div
                    key={mount.name}
                    onClick={() => setSelectedMount(mount)}
                    className={`aspect-square bg-white/5 rounded-lg flex items-center justify-center text-2xl cursor-pointer hover:bg-white/10 transition-all border-2 ${
                      selectedMount?.name === mount.name ? 'border-yellow-400' : 'border-transparent'
                    } ${mounts.active === mount.name ? 'ring-2 ring-green-400' : ''}`}
                    title={mount.name}
                  >
                    {mount.icon}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Unowned Mounts */}
          {unownedFiltered.length > 0 && (
            <div className="space-y-2 mt-3">
              <div className="text-white/40 font-bold text-xs mb-2">🔒 Para Desbloquear</div>
              <div className="grid grid-cols-6 gap-2">
                {unownedFiltered.map(mount => (
                  <div
                    key={mount.name}
                    onClick={() => setSelectedMount(mount)}
                    className={`aspect-square bg-white/5 rounded-lg flex items-center justify-center text-2xl cursor-pointer hover:bg-white/10 transition-all border-2 grayscale opacity-50 ${
                      selectedMount?.name === mount.name ? 'grayscale-0 opacity-100 border-yellow-400' : 'border-transparent'
                    }`}
                    title={`${mount.name} (Nv. ${mount.level})`}
                  >
                    {mount.icon}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mount Details */}
          {selectedMount && (
            <div className="bg-black/40 rounded-lg p-3 mt-3 border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-4xl">{selectedMount.icon}</div>
                <div className="flex-1">
                  <div className="font-bold text-sm" style={{ color: RARITIES[selectedMount.rarity]?.color }}>
                    {selectedMount.name}
                  </div>
                  <div className="text-white/60 text-[10px]">
                    {MOUNT_CATEGORIES[selectedMount.category]?.name} · Nível {selectedMount.level}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/60">Velocidade:</span>
                  <span className="font-bold">x{selectedMount.speed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Aceleração:</span>
                  <span className="font-bold">x{selectedMount.acceleration}</span>
                </div>
              </div>

              {selectedMount.passiveAbility && (
                <div className="bg-purple-500/20 rounded-lg p-2 mb-3">
                  <div className="text-purple-300 text-[10px] mb-1">Habilidade Passiva</div>
                  <div className="font-bold text-xs">{MOUNT_PASSIVE_ABILITIES[selectedMount.passiveAbility]?.name}</div>
                  <div className="text-white/60 text-[10px]">{MOUNT_PASSIVE_ABILITIES[selectedMount.passiveAbility]?.description}</div>
                </div>
              )}

              {ownedMounts.includes(selectedMount.name) && (
                <div className="space-y-2">
                  <button
                    onClick={() => summonMount(selectedMount.name)}
                    disabled={mounts.active === selectedMount.name}
                    className="w-full py-2 bg-green-600 hover:bg-green-500 disabled:bg-white/10 disabled:cursor-not-allowed rounded-lg font-bold transition-colors"
                  >
                    {mounts.active === selectedMount.name ? '✅ Já Ativo' : '🚀 Invocar'}
                  </button>
                  
                  {selectedMount.skins && selectedMount.skins.length > 1 && (
                    <div>
                      <div className="text-white/60 text-[10px] mb-1">Skins Disponíveis</div>
                      <div className="flex gap-2">
                        {selectedMount.skins.map(skin => (
                          <button
                            key={skin}
                            onClick={() => changeSkin(selectedMount.name, skin)}
                            className={`px-2 py-1 rounded text-[10px] ${
                              mounts.skins[selectedMount.name] === skin ? 'bg-blue-600' : 'bg-white/10 hover:bg-white/20'
                            }`}
                          >
                            {skin}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {!ownedMounts.includes(selectedMount.name) && (
                <div className="text-white/40 text-center text-xs">
                  Requer nível {selectedMount.level}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Active Mount Tab */}
      {activeTab === 'active' && (
        <div className="space-y-3">
          {activeMount ? (
            <div className="bg-black/40 rounded-lg p-4 border border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-6xl">{activeMount.icon}</div>
                <div className="flex-1">
                  <div className="font-bold text-lg" style={{ color: RARITIES[activeMount.rarity]?.color }}>
                    {activeMount.name}
                  </div>
                  <div className="text-white/60 text-xs">
                    {MOUNT_CATEGORIES[activeMount.category]?.name}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-yellow-400">x{activeMount.speed}</div>
                  <div className="text-white/60 text-[10px]">Velocidade</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-blue-400">x{activeMount.acceleration}</div>
                  <div className="text-white/60 text-[10px]">Aceleração</div>
                </div>
              </div>

              {activeMount.passiveAbility && (
                <div className="bg-purple-500/20 rounded-lg p-3 mb-4">
                  <div className="text-purple-300 text-xs mb-1">⚡ Habilidade Ativa</div>
                  <div className="font-bold text-sm">{MOUNT_PASSIVE_ABILITIES[activeMount.passiveAbility]?.name}</div>
                  <div className="text-white/60 text-xs">{MOUNT_PASSIVE_ABILITIES[activeMount.passiveAbility]?.description}</div>
                </div>
              )}

              {/* Affinity Level */}
              <div className="bg-white/5 rounded-lg p-3 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white/60 text-xs">Nível de Afinidade</span>
                  <span className="font-bold text-yellow-400">Lv. {mounts.affinity[activeMount.name] || 0}/10</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-500 to-amber-400" 
                    style={{ width: `${((mounts.affinity[activeMount.name] || 0) / 10) * 100}%` }}
                  />
                </div>
              </div>

              <button
                onClick={dismissMount}
                className="w-full py-3 bg-red-600 hover:bg-red-500 rounded-lg font-bold transition-colors"
              >
                🛑 Desmontar
              </button>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">🐴</div>
              <div className="text-white/60 text-sm">Nenhuma montaria ativa</div>
              <div className="text-white/40 text-xs mt-1">Selecione uma montaria na coleção</div>
            </div>
          )}
        </div>
      )}

      {/* Stats Tab */}
      {activeTab === 'stats' && (
        <div className="space-y-3">
          <div className="bg-black/40 rounded-lg p-3 border border-white/10">
            <div className="text-yellow-400 font-bold text-sm mb-3">📊 Estatísticas Gerais</div>
            
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-white/60">Total Montarias:</span>
                <span className="font-bold">{ownedMounts.length} / {Object.keys(MOUNTS).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Montarias Lendárias:</span>
                <span className="font-bold text-yellow-400">
                  {ownedMounts.filter(id => MOUNTS[id]?.rarity === 'legendary').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Montarias Míticas:</span>
                <span className="font-bold text-red-400">
                  {ownedMounts.filter(id => MOUNTS[id]?.rarity === 'mythic').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Afinidade Total:</span>
                <span className="font-bold">
                  {Object.values(mounts.affinity || {}).reduce((sum, level) => sum + level, 0)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-black/40 rounded-lg p-3 border border-white/10">
            <div className="text-green-400 font-bold text-sm mb-3">🏆 Conquistas de Montaria</div>
            
            <div className="space-y-2">
              {ownedMounts.length >= 5 && (
                <div className="flex items-center gap-2 text-green-300 text-xs">
                  <span>✅</span>
                  <span>Colecionador (5 montarias)</span>
                </div>
              )}
              {ownedMounts.length >= 20 && (
                <div className="flex items-center gap-2 text-green-300 text-xs">
                  <span>✅</span>
                  <span>Estabulador (20 montarias)</span>
                </div>
              )}
              {ownedMounts.length >= 50 && (
                <div className="flex items-center gap-2 text-green-300 text-xs">
                  <span>✅</span>
                  <span>Mestre das Montarias (50 montarias)</span>
                </div>
              )}
              {ownedMounts.some(id => MOUNTS[id]?.category === 'legendary') && (
                <div className="flex items-center gap-2 text-green-300 text-xs">
                  <span>✅</span>
                  <span>Lendário (possui montaria lendária)</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}