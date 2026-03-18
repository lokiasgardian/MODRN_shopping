import { useMemo, useState } from "react";

function PromoBanner() {
  const [claimMessage, setClaimMessage] = useState("");

  const offers = [
    { title: "Flat 40% off on all accessories", code: "STYLE40" },
    { title: "Buy 2 shirts and get 1 free", code: "SHIRTBUNDLE" },
    { title: "Extra 15% off on prepaid orders", code: "PAY15" },
    { title: "Weekend special: 25% off on shoes", code: "WALK25" }
  ];

  const owners = [
    {
      name: "Aarav Mehta",
      role: "Founder & Curator",
      detail: "Started in 2021, focusing on practical and premium daily wear."
    },
    {
      name: "Naina Shah",
      role: "Co-Founder",
      detail: "Built the brand around small-batch drops and customer-first design."
    },
    {
      name: "Rohan Kapoor",
      role: "Operations Lead",
      detail: "Handles sourcing and ensures every collection passes quality checks."
    }
  ];

  const randomOffer = useMemo(
    () => offers[Math.floor(Math.random() * offers.length)],
    []
  );

  const randomOwner = useMemo(
    () => owners[Math.floor(Math.random() * owners.length)],
    []
  );

  const handleClaimOffer = async () => {
    const code = randomOffer.code;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      }
      setClaimMessage(`Offer code ${code} copied.`);
    } catch (error) {
      setClaimMessage(`Use code ${code} at checkout.`);
    }
  };

  return (
    <div className="promo">
      <div className="promo-offer">
        <p className="promo-tag">Limited offer</p>
        <h2>{randomOffer.title}</h2>
        <p className="promo-code">Use code: {randomOffer.code}</p>
      </div>
      <div className="promo-owner">
        <p className="promo-tag">Owner spotlight</p>
        <h3>{randomOwner.name}</h3>
        <p>{randomOwner.role}</p>
        <p>{randomOwner.detail}</p>
      </div>
      <div className="promo-actions">
        <button onClick={handleClaimOffer}>Claim Offer</button>
        {claimMessage ? <p className="promo-claim-msg">{claimMessage}</p> : null}
      </div>
    </div>
  );
}

export default PromoBanner;
