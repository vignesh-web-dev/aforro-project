function CardLayout({ title, children }) {
  return (
    <div className="bg-white rounded-2xl py-6 px-8">
      <p className="text-[20px] font-bold">{title}</p>
      {children}
    </div>
  );
}

export default CardLayout;
