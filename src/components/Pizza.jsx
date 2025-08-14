function Pizza(props) {
  console.log(props, "props received");
  if (props.pizzaObj.name === "Focaccia") {
    return;
  }
  if (props.pizzaObj.price > 10) {
    return;
  }
  return (
    <li className="pizza">
      <img src={`src/assets/${props.pizzaObj.photoName}`} alt="focaccia" />
      <div>
        <h3>{props.pizzaObj.name}</h3>
        <p>{props.pizzaObj.ingredients}</p>
        <span>{props.pizzaObj.price}</span>
      </div>
    </li>
  );
}
export default Pizza;
