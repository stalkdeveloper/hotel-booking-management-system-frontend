const Toast = ({ toast }) => {
  if (!toast) return null;
  const color = toast.type === 'success'
    ? 'bg-emerald-800 border-emerald-600 text-white'
    : 'bg-rose-900 border-rose-700 text-white';
  return (
    <div className={`fixed bottom-6 right-6 z-50 ${color} border px-5 py-3 rounded-xl shadow-xl text-sm animate-slide-up`}>
      {toast.message}
    </div>
  );
};

export default Toast;
