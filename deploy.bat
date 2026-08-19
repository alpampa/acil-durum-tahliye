@echo off
chcp 65001 >nul
setlocal

echo ============================================
echo   ACİL DURUM TAHLİYE SİSTEMİ - FIREBASE DEPLOY
echo ============================================
echo.

cd /d "%~dp0"

echo [1/5] Firebase CLI kuruluyor...
echo.
call npm install -g firebase-tools
echo.

echo [2/5] Firebase hesabına giriş yapılıyor...
echo Tarayıcıda giriş onayı bekleniyor...
echo.
call firebase login
echo.

echo [3/5] Firebase Hosting yapılandırması başlatılıyor...
echo Public directory olarak "dist" yazın.
echo "Single-page app (SPA)" sorusuna Yes (Evet) deyin.
echo.
call firebase init hosting
echo.

echo [4/5] Proje derleniyor (npm run build)...
echo.
call npm run build
echo.

echo [5/5] Firebase Hosting'e yükleniyor...
echo.
call firebase deploy --only hosting
echo.

echo ============================================
echo   İşlem tamamlandı.
echo ============================================
echo.
pause
endlocal
