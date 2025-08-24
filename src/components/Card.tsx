
interface ICard {
  title: string;
  onDelete: () => void;
  onCheck: () => void;
  checked: boolean;
}

export default function Card({ title, onDelete, onCheck, checked }: ICard) {
  return (
    <section className="w-5/6 flex bg-zinc-400 h-14 justify-between items-center px-4 rounded border">
      <div className="flex items-center gap-2">
        <button onClick={onCheck} className={`w-4 h-4 border rounded-full cursor-pointer ${checked ? "bg-black " : "bg-transparent"}`}></button>
        <p className={`${checked ? "line-through" : ""}`}>{title}</p>
      </div>
      <button onClick={onDelete} className="border px-2 py-1 cursor-pointer rounded hover:bg-red-500 hover:text-white hover:font-medium transition">
        Deletar
      </button>
    </section>
  );
}
