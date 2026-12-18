# Per-Screen Workspaces — Kurulum (GNOME 46–51, Wayland/X11)

Her monitörün kendi çalışma alanlarına sahip olduğu, macOS Spaces benzeri GNOME eklentisi.
Orijinal proje: https://github.com/slim8/per-screen-workspaces (GPL-2.0-or-later).
Bu kopya GNOME 49–51 (Fedora 45 / GNOME 51.2) için uyumlu hâle getirilmiş ve geliştirilmiştir.

## 1. Kurulum (GitHub'dan)

```bash
git clone https://github.com/Omer-KISAKOL/per-screen-workspaces.git \
  ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin
glib-compile-schemas ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin/schemas
```

Sonra **oturumu kapatıp yeniden açın** (Wayland'de zorunlu; X11'de `Alt+F2` → `r` → Enter da olur). Ardından:

```bash
gnome-extensions enable per-screen-workspaces@odin
```

Durum kontrolü (`State: ACTIVE` görmelisiniz, `ERROR` değil):

```bash
gnome-extensions info per-screen-workspaces@odin
```

`glib-compile-schemas` için Fedora'da `glib2-devel`, Ubuntu/Debian'da `libglib2.0-dev-bin` paketi gerekebilir.

## 2. Güncelleme

Eklenti `git clone` ile kurulduysa güncellemek için:

```bash
cd ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin

# (isteğe bağlı) önce neler değişmiş bak
git fetch
git log --oneline HEAD..origin/main

# güncelle
git pull

# şema değişmiş olabilir; derlenmiş şema git'te tutulmadığı için her güncellemeden sonra çalıştırın
glib-compile-schemas schemas
```

Sonra **oturumu kapatıp yeniden açın**. Wayland'de çalışan GNOME Shell eklenti kodunu bellekte tuttuğu için yeniden giriş yapılmadan yeni sürüm yüklenmez.

Kontrol: oturum açıldıktan sonra `gnome-extensions info per-screen-workspaces@odin` komutu `State: ACTIVE` göstermeli. Ayrıntılı log açıksa `~/.local/state/per-screen-workspaces/extension.log` dosyasında `enabled v...` satırı çalışan sürümü gösterir.

`git pull` "local changes would be overwritten" hatası verirse eklenti dosyalarında elle yaptığınız değişiklikler var demektir:

```bash
git stash          # değişikliklerinizi kenara al
git pull
git stash pop      # geri getir (çakışma çıkarsa elle çözün)
```

Elle değişiklik yapmadıysanız ve sadece güncel hâle dönmek istiyorsanız `git reset --hard origin/main` kullanabilirsiniz (**yerel değişiklikleri siler**).

Ayarlarınız (`gsettings`) güncellemeden etkilenmez, eklenti klasöründe tutulmaz.

## 3. Kurulum (kaynak koddan)

Klasörü indirdiyseniz (git olmadan):

```bash
mkdir -p ~/.local/share/gnome-shell/extensions
cp -r per-screen-workspaces@odin ~/.local/share/gnome-shell/extensions/
glib-compile-schemas ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin/schemas
# oturumu kapat/aç, sonra:
gnome-extensions enable per-screen-workspaces@odin
```

Bu yöntemle kurulduysa güncellemek için yeni klasörü aynı yere kopyalayıp şemayı yeniden derleyin ve oturumu yeniden açın.

## 4. Önemli notlar

- extensions.gnome.org'dan aynı eklentiyi (eski sürüm) kurduysanız önce kaldırın:
  `gnome-extensions uninstall per-screen-workspaces@odin`
- V-Shell gibi Overview/Dash'i değiştiren eklentilerle çakışabilir.
- Eklenti açıkken GNOME'un `dynamic-workspaces`, `workspaces-only-on-primary` ve `num-workspaces` ayarlarını değiştirir; kapatınca eski değerlere döndürür.

## 5. Kısayollar

| Kısayol | İşlev |
|---|---|
| `Ctrl+Alt+Sol/Sağ`, `Super+PgUp/PgDn`, 3 parmak kaydırma | İmlecin olduğu monitörde alan değiştir |
| `Super+Shift+PgUp/PgDn` | Pencereyi komşu alana taşı |
| `Super` + fare tekerleği (varsayılan kapalı) | İmlecin olduğu monitörde alan değiştir; ayar penceresinden veya `scroll-modifier` ile açılır |
| `Ctrl+Alt+=` / `Ctrl+Alt+-` | İmlecin olduğu monitöre alan ekle / sil |

## 6. Ayarlar (isteğe bağlı)

En kolayı: **Uzantılar (Extensions)** uygulaması → Per-Screen Workspaces → Ayarlar. Oradan fare tekerleği kısayolu ve yönü, her monitörde üst bar, yeni monitördeki alan sayısı, maximize davranışı ve log açılıp kapatılabilir. (Eklenti ilk kurulumda oturum yeniden açılana kadar ayar penceresi görünmez.) Komut satırından:

```bash
S="gsettings --schemadir ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin/schemas set org.gnome.shell.extensions.per-screen-workspaces"

# İkincil monitördeki üst barı kapat (göstergeler ana monitörün barında birleşir)
$S panel-on-all-monitors false

# Super + fare tekerleği ile alan değiştirme: 'super' (aç) veya 'none' (kapalı, varsayılan)
$S scroll-modifier 'super'

# Tekerlek yönünü ters çevir (varsayılan: aşağı = sonraki alan; üst bardaki göstergede de geçerli)
$S scroll-reverse true

# Maximize/tam ekran alanında başka pencere kalabilsin mi? true (varsayılan) = kalır,
# false = macOS gibi: pencere normal alana atılır ve ekran peşinden gider
$S windows-in-owned-spaces false

# Detaylı log (~/.local/state/per-screen-workspaces/extension.log)
$S debug-log true
```

## 7. Sorun giderme

```bash
journalctl -f -o cat /usr/bin/gnome-shell
tail -f ~/.local/state/per-screen-workspaces/extension.log
```

Ayarlar bozuk kalırsa GNOME varsayılanlarına dönmek için:

```bash
gnome-extensions disable per-screen-workspaces@odin
gsettings reset org.gnome.mutter dynamic-workspaces
gsettings reset org.gnome.mutter workspaces-only-on-primary
gsettings reset org.gnome.desktop.wm.preferences num-workspaces
```

## 8. Kaldırma

```bash
gnome-extensions disable per-screen-workspaces@odin
gnome-extensions uninstall per-screen-workspaces@odin
```
