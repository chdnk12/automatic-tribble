# Zna litery, ale nie czyta?

Otwórz dist/index.html w przeglądarce. Strona działa bez instalacji i kompilacji.

## Uruchomienie sprzedaży

1. W Naffy lub Easycart utwórz produkt cyfrowy, ustaw cenę w PLN i skonfiguruj udostępnienie pliku dopiero po płatności. Pełny PDF prześlij wyłącznie do platformy sprzedażowej. Nie zapisuj go w repozytorium ani na hostingu strony.
2. W dist/oferta.js wklej adres HTTPS do koszyka pomiędzy cudzysłowami w polu koszyk. Zastąp null w polu cena liczbą bez cudzysłowów i symbolu waluty. Dla groszy użyj kropki.
3. W polu dostawa wpisz potwierdzony sposób odbioru pliku pełnym zdaniem. Podaj dane sprzedawcy, e-mail oraz adresy HTTPS do regulaminu, polityki prywatności i informacji o prawach konsumenta. Wpisane wartości są publiczne. Nie wpisuj kluczy ani haseł.
4. Dopiero po wypełnieniu wszystkich pól przycisk w ofercie przekieruje do koszyka. Sprawdź cenę, adres docelowy i odbiór pliku w trybie testowym operatora przed startem sprzedaży.

## Publikacja

Po rozpakowaniu prześlij folder dist do Netlify Drop lub wgraj zawartość projektu do wybranego repozytorium GitHub i połącz je z Netlify. Plik netlify.toml ustawia katalog publikacji dist. Pole komendy budowania zostaw puste. Po każdej zmianie konfiguracji opublikuj aktualną wersję.

W katalogu img znajdują się okładka, podglądy stron 4, 11, 20 i 23 oraz trzy ilustracje. Nazwa „Czytamy razem” jest propozycją oznaczenia strony. Zmienisz ją w dist/index.html.
