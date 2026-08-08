import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";
import DeliveryDetails from "../../components/venueDashboard/Confirm/DeliveryDetails";
import OrderSummary from "../../components/venueDashboard/Confirm/OrderSummary";




export const Confirm: React.FC = () => {

    const navigate = useNavigate();


    const [items, setItems] = useState<any[]>([
        {
            id: "1",
            product: "Beetroot (Cooked)",
            unit: "1 Kg",
            quantity: 4,
            unitPrice: 3.50,
        },
        {
            id: "2",
            product: "Parsnips",
            unit: "1 Kg",
            quantity: 4,
            unitPrice: 3.50,
        },
        {
            id: "3",
            product: "Parsnips",
            unit: "2 Boxes",
            quantity: 4,
            unitPrice: 3.50,
        },
        {
            id: "4",
            product: "Beetroot (Cooked)",
            unit: "1 Kg",
            quantity: 4,
            unitPrice: 3.50,
        },
    ]);



    const increaseQuantity = (id: string) => {

        setItems(prev =>
            prev.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            )
        );

    };



    const decreaseQuantity = (id: string) => {

        setItems(prev =>
            prev.map(item =>
                item.id === id && item.quantity > 0
                    ? {
                        ...item,
                        quantity: item.quantity - 1
                    }
                    : item
            )
        );

    };



    const subtotal =
        items.reduce(
            (acc, item) =>
                acc + item.quantity * item.unitPrice,
            0
        );


    const delivery = 69.23;


    const total = subtotal + delivery;



    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">

            <WelcomeHeader
                userName="Sarah"
                onNotification={() => { }}
            />

            <PageSectionHeader
                title="Create New Order"
                current="Confirm Order"
                onBack={() => navigate(-1)}
            />

            <OrderStepper current={4} />

            <div className=" grid  grid-cols-1  xl:grid-cols-[7fr_3fr] gap-6  items-start ">
                {/* LEFT */}
                <DeliveryDetails />

                {/* RIGHT */}

                <div className="xl:sticky xl:top-6">

                    <OrderSummary

                        items={items}

                        onIncrease={increaseQuantity}

                        onDecrease={decreaseQuantity}

                        subtotal={subtotal}

                        delivery={delivery}

                        total={total}


                        onAddProduct={() => {
                            navigate("/search-products")
                        }}


                        onPayAccount={() => {
                            console.log(
                                "Pay on account"
                            );
                        }}


                        onPayCard={() => {
                            console.log(
                                "Pay by card"
                            );
                        }}


                        onBack={() => {
                            navigate(-1)
                        }}

                    />

                </div>


            </div>


        </div>
    );
};

export default Confirm;