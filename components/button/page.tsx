type ButtonColor = "blue" | "red" | "green";


export default function Button({children,onClick,color}: {children: React.ReactNode, onClick?: () => void , color?: ButtonColor}) {

 
  const buttonColors = {
    blue: "bg-blue-500 hover:bg-blue-600",
    red: "bg-neutral-500 hover:bg-neutral-600",
    green: "bg-green-700 hover:bg-green-800",
  }

  
  return (
    <button className={`${buttonColors[color ?? "blue"]} text-white px-5 py-2.5 rounded-lg text-base font-medium shadow-md shadow-blue-500/20 transition-colors`}
    onClick={onClick}
    >
      {children} 
    </button>
  );  
}
