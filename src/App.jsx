import { useState, useEffect } from 'react';

import Header from './components/Header/Header.jsx';
import JarCard from './components/JarCard/JarCard.jsx';
import DonationCard from './components/DonationCard/DonationCard.jsx';
import Toast from './components/Toast/Toast.jsx';

import styles from './App.module.css';

// Ціль збору (у гривнях)
const GOAL = 50_000;

// Ключі для localStorage (Lecture 2 — useEffect + persistence)
const LS_COLLECTED = 'kt23_bv_jar_collected';
const LS_COUNT = 'kt23_bv_jar_count';

export default function App() {
  // --- Стан (Lecture 2 — useState) ---

  // Ініціалізація з localStorage — зберігається після перезавантаження
  const [collected, setCollected] = useState(() => {
    const saved = localStorage.getItem(LS_COLLECTED);
    return saved ? parseFloat(saved) : 0;
  });

  const [donorsCount, setDonorsCount] = useState(() => {
    const saved = localStorage.getItem(LS_COUNT);
    return saved ? parseInt(saved, 10) : 0;
  });

  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [toast, setToast] = useState(null); // { amount, method } або null

  // --- Сайд-ефекти (Lecture 2 — useEffect) ---

  // Зберігаємо зібрану суму при кожній зміні
  useEffect(() => {
    localStorage.setItem(LS_COLLECTED, String(collected));
  }, [collected]);

  // Зберігаємо кількість донатерів при кожній зміні
  useEffect(() => {
    localStorage.setItem(LS_COUNT, String(donorsCount));
  }, [donorsCount]);

  // Автоматично ховаємо toast через 4 секунди
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer); // cleanup (Lecture 2 — cleanup function)
  }, [toast]);

  // --- Обробник платежу ---
  const handlePay = (method) => {
    const numAmount = parseFloat(amount);

    if (!numAmount || numAmount <= 0) {
      alert('Будь ласка, введіть суму поповнення');
      return;
    }

    // Виводимо деталі в консоль (вимога завдання)
    const paymentDetails = {
      paymentMethod: method,
      amount: numAmount,
      currency: 'UAH',
      name: name.trim() || 'Анонім',
      comment: comment.trim(),
      timestamp: new Date().toISOString(),
    };
    console.log('💳 Деталі платежу:', paymentDetails);

    // Оновлюємо загальну суму та лічильник
    setCollected((prev) => prev + numAmount);
    setDonorsCount((prev) => prev + 1);

    // Очищаємо поля (вимога завдання)
    setAmount('');
    setName('');
    setComment('');

    // Показуємо toast-сповіщення
    setToast({ amount: numAmount, method });
  };

  return (
    <div className={styles.app}>
      {/* Шапка з логотипом monobank */}
      <Header />

      {/* Основний контент */}
      <main className={styles.main}>
        {/* Картка банки: прогрес, аватар, опис */}
        <JarCard
          collected={collected}
          goal={GOAL}
          donorsCount={donorsCount}
        />

        {/* Форма поповнення */}
        <DonationCard
          amount={amount}
          name={name}
          comment={comment}
          onAmountChange={setAmount}
          onNameChange={setName}
          onCommentChange={setComment}
          onPay={handlePay}
        />
      </main>

      {/* Toast-сповіщення після успішного платежу */}
      {toast && <Toast amount={toast.amount} method={toast.method} />}
    </div>
  );
}
