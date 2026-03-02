export default function Chip({ title }: { title: string }) {
  return (
    <span className="py-0.5 font-black block bg-primary/40 px-2 rounded-full text-primary">
      {title}
    </span>
  );
}
