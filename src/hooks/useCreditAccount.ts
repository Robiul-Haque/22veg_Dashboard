import { useEffect, useState } from "react";

export default function useCreditAccount() {

  const [loading, setLoading] = useState(false);

  const [creditStatus, setCreditStatus] = useState<
    "pending" | "approved"
  >("pending");


  const [formData, setFormData] = useState<any>({
    reference1: {
      companyName: "",
      email: "",
      address: "",
      phone: "",
      years: "2",
    },

    reference2: {
      companyName: "",
      email: "",
      address: "",
      phone: "",
      years: "2",
    },
  });



  // Fetch credit account status
  const fetchCreditAccount = async () => {

    try {

      setLoading(true);


      // TODO API CALL

      /*
      const response = await api.get(
        "/credit-account"
      );

      setCreditStatus(
        response.data.status
      );
      */


      // mock response
      setTimeout(() => {
        setCreditStatus("pending");
      }, 300);


    } catch {
      // Fetch error handled silently
    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchCreditAccount();

  }, []);




  // Input change handler
  const handleChange = (
    reference: string,
    e: any
  ) => {

    const {
      name,
      value,
    } = e.target;


    setFormData((prev: any) => ({

      ...prev,

      [reference]: {

        ...prev[reference],

        [name]: value,

      },

    }));

  };




  // Submit application
  const submitApplication = async () => {
    try {
      setLoading(true);

      setCreditStatus(
        "approved"
      );
    } catch {
      // Submit error handled silently
    } finally {

      setLoading(false);

    }

  };




  return {

    loading,

    creditStatus,

    setCreditStatus,

    formData,

    handleChange,

    fetchCreditAccount,

    submitApplication,

  };

}