import AmountField from './AmountField.jsx';
import QuickButtons from './QuickButtons.jsx';
import TextField from './TextField.jsx';
import PaymentButtons from './PaymentButtons.jsx';
import styles from './DonationCard.module.css';

// Props:
//   amount, name, comment         — значення полів (string)
//   onAmountChange, onNameChange,
//   onCommentChange               — callback-и оновлення (string → void)
//   onPay                         — callback платежу (method: string → void)
export default function DonationCard({
  amount,
  name,
  comment,
  onAmountChange,
  onNameChange,
  onCommentChange,
  onPay,
}) {
  // Додавання суми до поточного значення (кнопки +100/+500/+1000)
  const handleAddAmount = (addValue) => {
    const current = parseFloat(amount) || 0;
    onAmountChange(String(Math.round(current + addValue)));
  };

  return (
    <section className={styles.card} aria-label="Форма поповнення банки">
      <h2 className={styles.sectionTitle}>Поповнити банку</h2>

      {/* Поле суми */}
      <AmountField value={amount} onChange={onAmountChange} />

      {/* Кнопки швидкого вибору суми */}
      <QuickButtons onAdd={handleAddAmount} />

      {/* Поле імені (необов'язкове) */}
      <TextField
        id="name-input"
        label="ІМ'Я (необов'язково)"
        value={name}
        onChange={onNameChange}
        placeholder="Ваше ім'я або нікнейм"
      />

      {/* Поле коментаря (необов'язкове) */}
      <TextField
        id="comment-input"
        label="КОМЕНТАР (необов'язково)"
        value={comment}
        onChange={onCommentChange}
        placeholder="Ваш коментар для отримувача"
      />

      {/* Кнопки оплати */}
      <PaymentButtons onPay={onPay} />

      <p className={styles.footnote}>
        Захищено monobank · Деталі виводяться у консоль браузера
      </p>
    </section>
  );
}
