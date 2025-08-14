function Footer() {
  const hour = new Date().getHours();
  const openingHour = 12;
  const closingHour = 22;
  const isOpen = hour >= openingHour && hour <= closingHour;
  return (
    <footer className="footer">
      {isOpen && (
        <p>
          We are open from {openingHour}: 00. Come visit us or order online{" "}
        </p>
      )}
      {!isOpen && (
        <p>We are close for the day, come tommorow at {openingHour}: 00 </p>
      )}
    </footer>
  );
}
export default Footer;
