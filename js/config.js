// Pengaturan GemsCell. Isi 2 baris Supabase di bawah (lihat panduan).
window.GEMS_CONFIG = {
  storeName: 'GemsCell',
  maxStamps: 10,
  // Supabase > Project Settings > API (atau tombol "Connect")
  supabaseUrl: 'https://muonfvewljmwlypmajfa.supabase.co',
  supabaseKey: 'sb_publishable_ZVseomWf4rp9i88OVNWzTQ_xK90WWvM', // key "publishable" (sb_publishable_...) atau "anon"
  // Password kasir TIDAK ada di sini; disimpan ter-hash di database (setup.sql).
};
