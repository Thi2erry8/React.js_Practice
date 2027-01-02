export default function StudentCard({ name, age, formation }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age} $</p>
      <p>{formation} $</p>
    </div>
  );
}
