import LegalLayout, {
  LegalSection,
  LegalList,
} from "../../components/LegalLayout/LegalLayout";
import { useSeo } from "../../hooks/useSeo";

const PHONE = "+974 5019 4704";

const RefundPolicy = () => {
  useSeo({
    title: "Refund & Exchange Policy",
    description:
      "1309 Studios refund and exchange policy for pre-made and custom-made items.",
  });
  return (
    <LegalLayout
      title="Refund & Exchange Policy"
      intro="Thank you for choosing 1309 Studios! Whether you're dealing with pre-made items or custom creations, here is everything you need to know about our refund and exchange policies."
    >
      <LegalSection heading="Pre-Made Items">
        <LegalList
          items={[
            <>
              <strong className="font-medium text-neutral-900">Returns:</strong>{" "}
              You can return pre-made items within 7 calendar days from the day
              you received them. Items must be unused, in their original
              condition, and include proof of purchase or a receipt.
            </>,
            <>
              <strong className="font-medium text-neutral-900">Refunds:</strong>{" "}
              Once we receive and inspect your item, we'll notify you about the
              status of your refund. Approved refunds will be processed to your
              original payment method. Timing may vary based on your bank.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection heading="Custom-Made Items">
        <LegalList
          items={[
            <>
              <strong className="font-medium text-neutral-900">
                No Refunds:
              </strong>{" "}
              Since custom items are tailored to your specifications, all sales
              are final and are not subject to refunds nor exchanges.
            </>,
            <>
              <strong className="font-medium text-neutral-900">
                Alterations and Exchanges:
              </strong>{" "}
              Need adjustments? Contact our customer service team within 7 days
              of receiving your product for free alterations.
            </>,
            <>
              <strong className="font-medium text-neutral-900">
                Defective Items:
              </strong>{" "}
              If there's an issue with your custom piece, contact us at {PHONE}{" "}
              with photos and details. We'll work on a repair or replacement.
            </>,
            <>
              <strong className="font-medium text-neutral-900">
                Custom Orders:
              </strong>{" "}
              Accuracy is key! Please ensure measurements and design details are
              correct when placing your order.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection heading="Important Notes">
        <LegalList
          items={[
            "By placing a custom order, you agree to our no-refund policy.",
            "Estimated production time is 6–8 weeks upon availability of fabric. Pre-order products could take from 40–60 working days.",
            "The client is responsible for all the shipping costs related to returns and alterations.",
            "If a customer fails to accept delivery or pick up the order within 90 days of the shipping date, 1309 Studios will consider the order abandoned and has the right to sell, dispose of, or use any such orders in any way it chooses, and the deposit or full payment paid by the customer will not be subject to refund.",
          ]}
        />
      </LegalSection>

      <LegalSection heading="Need Help?">
        <p>
          We're here to ensure you have an amazing experience with 1309 Studios.
          For any questions or support, reach out to us at{" "}
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="font-medium text-neutral-900 underline underline-offset-2 hover:text-neutral-500"
          >
            {PHONE}
          </a>
          .
        </p>
        <p>Thank you for being part of the 1309 journey!</p>
      </LegalSection>
    </LegalLayout>
  );
};

export default RefundPolicy;
