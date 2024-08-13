"use client";

import { useRouter } from "next/navigation";
import {
  forwardRef,
  useEffect,
  useState,
  type ComponentProps,
  type ElementRef,
} from "react";
import { toast } from "sonner";
import {  Check, LoaderCircle } from "lucide-react";
import { NewProduct, } from "@/db/schema";
import { getCheckoutURL, getOneTimePaymentURL } from "@/lib/lemonsqueezy";
import { ButtonLoading } from "@/components/ui/loader";
import { Button } from "@/components/ui/button";

type ButtonElement = ElementRef<typeof Button>;
type ButtonProps = ComponentProps<typeof Button> & {
  embed?: boolean;
  product: NewProduct;
};

export const BuyProductButton = forwardRef<ButtonElement, ButtonProps>(
  (props, ref) => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const {
      embed = true,
      product,
      ...otherProps
    } = props;

    const label = "Choose this product"

    // Make sure Lemon.js is loaded
    useEffect(() => {
      if (typeof window.createLemonSqueezy === "function") {
        window.createLemonSqueezy();
      }
    }, []);

    // eslint-disable-next-line no-nested-ternary -- disabled
    const before = loading ? (
      <LoaderCircle  />
    ) :  <Check />

    return (
      <Button
        ref={ref}
        disabled={loading  || props.disabled}
        onClick={async () => {
          // Otherwise, create a checkout and open the Lemon.js modal.
          let checkoutUrl: string | undefined = "";
          try {
            setLoading(true);
            checkoutUrl = await getOneTimePaymentURL(product.productId, embed);
          } catch (error) {
            setLoading(false);
            toast("Error creating a checkout.", {
              description:
                "Please check the server console for more information.",
            });
          } finally {
            embed && setLoading(false);
          }

          embed
            ? checkoutUrl && window.LemonSqueezy.Url.Open(checkoutUrl)
            : router.push(checkoutUrl ?? "/");
        }}
        {...otherProps}
      >
        {before} {!loading ? label  : 'Chargement...'}
      </Button>
    );
  },
);
