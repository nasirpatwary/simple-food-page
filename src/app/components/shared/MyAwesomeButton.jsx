import Link from "next/link";

const MyAwesomeButton = ({ children, href = "#", variant = "primary" }) => {
  // ভ্যারিয়েন্ট অনুযায়ী স্টাইল নির্ধারণ
  const variantStyles = {
    primary: "bg-primary text-white",
    secondary: "bg-secondary text-black",
  };

  const selected = variantStyles[variant] || variantStyles.primary;

  return (
    <Link
      href={href}
      className="group w-full md:w-fit relative inline-block cursor-pointer outline-none active:outline-none"
    >
      {/* ১. নিচের শ্যাডো (Shadow layer) */}
      <span className="absolute inset-0 translate-y-2 rounded-xl bg-black/10 blur-sm transition-all group-hover:translate-y-3 group-active:translate-y-0"></span>
      
      {/* ২. থ্রিডি ডেপথ লেয়ার (Depth layer - একটু ডার্ক হবে) */}
      <span className={`absolute inset-0 translate-y-1 rounded-xl brightness-75 transition-all group-hover:translate-y-2 group-active:translate-y-0 ${selected}`}></span>
      
      {/* ৩. মেইন বাটন সারফেস (Top layer) */}
      <span className={`relative block font-bold -translate-y-1 rounded-xl px-8 py-3 tracking-widest shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] transition-all duration-75 group-hover:-translate-y-2 group-active:translate-y-0 ${selected}`}>
        <span className="flex items-center justify-center gap-2 uppercase text-sm">
          {children}
        </span>
      </span>
    </Link>
  );
};

export default MyAwesomeButton;