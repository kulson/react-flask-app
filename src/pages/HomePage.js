import Button from "react-bootstrap/Button";
import { usePayment } from "../contexts/PaymentProvider";

export default function HomePage() {
  const { payment } = usePayment();
  const handlePayment = async (ev) => {
    ev.preventDefault();
    const result = await payment();
    const paymentLink = result.body["sessionUrl"];
    window.location.href = paymentLink;
  };
  return (
    <section>
      <p> Kup Teraz </p>
      <form>
        <Button variant="outline-success" onClick={handlePayment}>
          124 PLN
        </Button>{" "}
      </form>
    </section>
  );
}
