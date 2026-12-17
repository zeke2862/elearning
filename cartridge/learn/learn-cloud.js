(function (w) {
  'use strict';
  const state = { configured: false, provider: null };
  const adapter = {
    status: () => ({ configured: state.configured, provider: state.provider, mode: 'local-only' }),
    configure(provider, client) {
      if (!provider || !client || typeof client.pull !== 'function' || typeof client.push !== 'function') return { ok: false, error: '雲端服務必須提供 pull/push 介面。' };
      state.configured = true; state.provider = String(provider); state.client = client; return { ok: true };
    },
    async sync() {
      if (!state.configured) return { ok: false, error: '目前是本機模式；尚未設定安全的雲端服務。' };
      const local = w.LEARN_STORE.get();
      try { const remote = await state.client.pull(local.profileId); const merged = state.client.merge ? state.client.merge(local, remote) : local; const pushed = await state.client.push(local.profileId, merged); return { ok: !!pushed, data: pushed }; }
      catch (error) { return { ok: false, error: error.message || '同步失敗' }; }
    }
  };
  w.LEARN_CLOUD = Object.freeze(adapter);
})(window);
