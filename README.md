# Monojar — Клон банки monobank
**Студент:** Бойко Владислав, КТ-23  
**Завдання 1** — React-клон сторінки банки monobank

---

## Структура компонентів

```
src/
├── main.jsx                        # Точка входу React
├── index.css                       # Глобальні стилі (reset)
├── App.jsx                         # Головний компонент, весь стан
├── App.module.css
├── utils.js                        # formatUAH, pluralDonors
└── components/
    ├── Header/
    │   ├── Header.jsx              # Шапка з логотипом monobank
    │   └── Header.module.css
    ├── JarCard/
    │   ├── JarCard.jsx             # Картка банки (власник + прогрес)
    │   ├── JarCard.module.css
    │   ├── JarSvg.jsx              # SVG-анімація банки
    │   ├── ProgressBar.jsx         # Прогрес-бар
    │   └── ProgressBar.module.css
    ├── DonationCard/
    │   ├── DonationCard.jsx        # Контейнер форми поповнення
    │   ├── DonationCard.module.css # Стилі для всіх підкомпонентів форми
    │   ├── AmountField.jsx         # Поле суми зі знаком ₴ і кнопкою очищення
    │   ├── QuickButtons.jsx        # Кнопки +100 / +500 / +1000
    │   ├── TextField.jsx           # Поле тексту (ім'я / коментар)
    │   └── PaymentButtons.jsx      # Apple Pay / Google Pay / Картка
    └── Toast/
        ├── Toast.jsx               # Сповіщення після платежу
        └── Toast.module.css
```

## Як запустити

```bash
npm install
npm run dev
```

## Реалізований функціонал

- **Введення суми** — текстове поле з символом ₴ і кнопкою очищення
- **Швидкі суми** — кнопки +100, +500, +1000 додають до поточного значення
- **Ім'я та коментар** — необов'язкові поля форми
- **Підтвердження платежу** — будь-яка з трьох кнопок виводить деталі у `console.log` та очищує поля
- **Оновлення суми** — після кожного платежу банка поповнюється і прогрес-бар оновлюється
- **Збереження** — зібрана сума та кількість донатерів зберігаються у `localStorage` і не зникають після перезавантаження

## Концепції React з лекцій

| Концепція | Лекція | Де використовується |
|-----------|--------|---------------------|
| Функціональні компоненти | 1 | Всі компоненти |
| JSX | 1 | Всі компоненти |
| Props | 1 | Передача даних між компонентами |
| useState | 2 | App.jsx — amount, name, comment, collected, donorsCount, toast |
| useEffect | 2 | Збереження в localStorage, таймер toast |
| Cleanup функція | 2 | useEffect у App.jsx (clearTimeout) |
| CSS Modules | 3 | *.module.css для кожного компонента |
| Умовний рендеринг | 1 | Toast (рендериться тільки якщо toast !== null) |
