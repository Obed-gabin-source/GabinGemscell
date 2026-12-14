// Penyimpanan data lewat Supabase (memanggil fungsi SQL dari setup.sql).
window.Store = (() => {
  const C = window.GEMS_CONFIG;

  async function rpc(fn, args) {
    if (!C.supabaseUrl || C.supabaseUrl.includes('ISI_') || !C.supabaseKey || C.supabaseKey.includes('ISI_')) {
      throw new Error('Supabase belum diatur. Isi supabaseUrl dan supabaseKey di config.js');
    }
    let r;
    try {
      r = await fetch(C.supabaseUrl.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: C.supabaseKey },
        body: JSON.stringify(args || {}),
      });
    } catch (e) {
      throw new Error('Tidak bisa terhubung ke server. Cek internet.');
    }
    const d = await r.json().catch(() => null);
    if (!r.ok) {
      const m = (d && d.message) || '';
      throw new Error(m || 'Terjadi kesalahan (' + r.status + ').');
    }
    return d;
  }

  function normPhone(p) {
    let s = String(p || '').replace(/[^\d+]/g, '');
    if (s.startsWith('+62')) s = '0' + s.slice(3);
    else if (s.startsWith('62')) s = '0' + s.slice(2);
    return s;
  }
  const validPhone = (p) => /^08\d{8,12}$/.test(p);

  return {
    normPhone, validPhone,
    async get(phone) {                       // publik
      const d = await rpc('get_card', { p_phone: normPhone(phone) });
      return d.found ? d.card : null;
    },
    login: (pw) => rpc('kasir_login', { p_password: pw }),
    list: (pw) => rpc('kasir_list', { p_password: pw }),
    async register(name, phone) {           // publik: pembeli daftar sendiri
      const d = await rpc('daftar_pembeli', { p_name: name, p_phone: normPhone(phone) });
      return d.card;
    },
    stamp: (pw, phone, variant) =>
      rpc('kasir_stamp', { p_password: pw, p_phone: normPhone(phone), p_variant: variant }),
    removeStamp: (pw, phone) => rpc('kasir_remove_stamp', { p_password: pw, p_phone: phone }),
    redeem: (pw, phone) => rpc('kasir_redeem', { p_password: pw, p_phone: phone }),
    remove: (pw, phone) => rpc('kasir_delete_customer', { p_password: pw, p_phone: phone }),
    removeInactive: (pw, days) => rpc('kasir_delete_inactive', { p_password: pw, p_days: days }),
  };
})();
