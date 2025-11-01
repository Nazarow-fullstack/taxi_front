import { MailCheck } from 'lucide-react';

export default function AuthPendingPage() {
  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center bg-white p-10 rounded-2xl shadow-lg">
        <MailCheck className="mx-auto h-16 w-16 text-green-500" />
        <h1 className="text-3xl font-bold text-slate-900 mt-6">Подтвердите вашу почту</h1>
        <p className="text-slate-500 mt-3">
          Мы отправили ссылку для подтверждения на ваш email. Пожалуйста, проверьте почту, чтобы завершить регистрацию.
        </p>
      </div>
    </div>
  );
}