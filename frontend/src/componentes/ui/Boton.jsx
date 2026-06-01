function Boton({ children, className = '', ...props }) {
return (
    <button
    className={`rounded-full bg-[#3B2416] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#6B4A2D] ${className}`}
    {...props}
    >
    {children}
    </button>
);
}

export default Boton;
