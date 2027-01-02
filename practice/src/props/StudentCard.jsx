export default function StudentCard({ name, age, formation, isActive }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age : {age} </p>
      <p>Formation : {formation} $</p>
      <p>Etat : {isActive ? "Actif" : "Inactif"}</p>
    </div>
  );
}
