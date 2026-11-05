import { useState } from "react";
import mockRequestCreditAccount from "../data/mockRequestCreditAccount";

export default function useRequestCreditAccount() {
    const [loading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [step, setStep] = useState(
        mockRequestCreditAccount.step
    );

    const [formData, setFormData] = useState(
        mockRequestCreditAccount
    );

    const [completed, setCompleted] = useState(false);


    const handleChange = (e: any) => {
        const {
            name,
            value,
            group,
            section,
        } = e.target;


        if (section && group) {
            setFormData((prev: any) => ({
                ...prev,
                [section]: {
                    ...prev[section],
                    [group]: {
                        ...prev[section][group],
                        [name]: value,
                    },
                },
            }));

            return;
        }


        if (section) {
            setFormData((prev: any) => ({
                ...prev,
                [section]: {
                    ...prev[section],
                    [name]: value,
                },
            }));

            return;
        }


        setFormData((prev: any) => ({
            ...prev,
            [name]: value,
        }));
    };


    const nextStep = () => {
        if (step < 4) {
            setStep((prev) => prev + 1);
        }
    };


    const previousStep = () => {
        if (step > 1) {
            setStep((prev) => prev - 1);
        }
    };


    const goToStep = (value: any) => {
        setStep(value);
    };


    const handleSubmit = async () => {
        try {
            setSaving(true);


            // API integration later
            console.log(
                "Request Credit Account Data:",
                formData
            );


            if (step === 4) {
                setCompleted(true);
            } else {
                nextStep();
            }


        } catch (error) {
            console.log(error);

        } finally {
            setSaving(false);
        }
    };


    const resetForm = () => {
        setFormData(mockRequestCreditAccount);
        setStep(1);
        setCompleted(false);
    };


    return {
        loading,
        saving,

        step,
        formData,

        completed,

        handleChange,
        handleSubmit,

        nextStep,
        previousStep,
        goToStep,

        resetForm,
    };
}