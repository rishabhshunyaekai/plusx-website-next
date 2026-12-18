"use clients";

import Image                from "next/image";
import { useRouter }        from "next/navigation";
import { useState }         from "react";
import { getInTouchForm }   from "@/service/getInTouchForm";
import { PhoneInput }       from "react-international-phone";
import styles               from "./multipleImage.module.css";
import Modal                from "@/sharedComponents/modal/modal";
import Animated             from "@/sharedComponents/animatedComponent/animated";
import Icon1                from "@/assets/images/ev-charger-installation-page/product-page/plusx_electric_compatible.svg";
import Icon2                from "@/assets/images/ev-charger-installation-page/product-page/plusx_electric_output_power.svg";
import Icon3                from "@/assets/images/ev-charger-installation-page/product-page/plusx_electric_warranty.svg";
import "react-international-phone/style.css";
import "@/assets/css/ReactInputPhone.css";
import "@/assets/css/SweetAlert.css";

function MultipleImage({product, type }) {
  const router                  = useRouter();
  const [formData, setFormData] = useState({
    name        : "",
    phone       : "",
    email       : "",
    address     : "",
    product_name: product.name,
    looking_for : "Charger",
    to_be_used  : "personal",
  });
  const [isModalOpen, setIsModalOpen]                     = useState(false);
  const [error, setError]                                 = useState({});
  const [isDisplayPhoneError, setIsDisplayPhoneError]     = useState(false);
  const [loading, setLoading]                             = useState(false);
  // const [errorMessage, setErrorMessage]                   = useState("");

  // useEffect(() => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     product_name: product?.name ?? ""
  //   }));
  // }, [product]);
  // const isDisabledProduct = product?.id === "evc-004";
  // const buttonText = isDisabledProduct ? "Out of Stock" : "Get a Quote";

  function handleInputChange(event) {
    const { name, value, type, checked } = event.target;
    const finalValue = type === "radio" ? (checked ? value : formData.radio) : value;
    if (name === "charges" && !/^\d*$/.test(value)) {
        return;
    }
    setFormData((prev) => ({ ...prev, [name]: finalValue }));
    setError((prev) => ({ ...prev, [name]: "" }));
  }

  function handlePhone(value) {
    setFormData((prev) => ({ ...prev, phone: value }));
    if (!/^(\+?\d{1,4})\d{6,}$/.test(value)) {
      setError((prev) => ({ ...prev, phone: "Invalid Phone number." }));
    } else {
      setError((prev) => ({ ...prev, phone: "" }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsDisplayPhoneError(true);
    setLoading(true);

    const validationErrors = validateForm();
    if (validationErrors) {
      setError(validationErrors);
      setLoading(false);
      return;
    }
    submitForm();
  }
  async function submitForm() {
    const result = await getInTouchForm(`${type === "chargers"? "/get-product": "/get-accessories"}`, formData);
    if (result.success) {
    //   showSwal(result.message);
      resetForm();
      setError({});
      setIsDisplayPhoneError(false);
      setTimeout(()=> router.push('/thank-you-ev-chargers') ,500);
    } else {
      // setErrorMessage(result.message);
      // setTimeout(() => setErrorMessage(""), 5000);
    }
    setLoading(false);
  }

  function handleModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setError({});
    setIsDisplayPhoneError(false);
    resetForm();
    setIsModalOpen(false);
  }

  function resetForm() {
    setFormData({
      name        : "",
      phone       : "",
      email       : "",
      address     : "",
      // product_name: product.name,
      product_name: product?.name ?? "",
      looking_for : "Charger",
      to_be_used  : "personal",
    });
  }

//   function showSwal(message) {
//     withReactContent(Swal).fire({
//         icon              : "success",
//         title             : message,
//         showConfirmButton : true,
//         timer             : 5000,
//         customClass       : { title: "sweetalert-text" },
//     });
//   }

  function validateForm() {
    const errors = {};
    if (!formData.name) errors.name = "Name is required";
    if (!formData.phone || !/^(\+?\d{1,4})\d{6,}$/.test(formData.phone)) {
      errors.phone = "Invalid Phone number";
    }
    if (!formData.email) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      errors.email = "Email address is invalid";
    if (!formData.address) errors.address = "Address is required";

    return Object.keys(errors).length ? errors : null;
  }
return (
    <article className={styles.article}>
      <div className={`container ${styles.container}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={styles.productImage}>
            <Image src={product.image} alt={product.altTag || "PlusX Electric"} width={470} height={470} />
          </div>

          <Animated className={`${styles.productText}`} animation="fade" easing="ease-in" duration={1000}>
            <h2 className={styles.productTitle}>{product.name}</h2>
            <p className={styles.price}>
              Price : <span className={styles.oldPrice}>{product.previousPrice}</span><span className={styles.newPrice}>{product.price}</span>
            </p>
            <p className={styles.description}>{product.description}</p>

            {type === "chargers" && (
              <div className={styles.features}>
                <div className={styles.featureCard}><h6>Compatible</h6><p>{product.compatible}</p><Image src={Icon1} alt="Compatible" width={20} height={20} /></div>
                <div className={styles.featureCard}><h6>Output Power</h6><p>{product.output}<br /></p><Image src={Icon2} alt="Output Power" width={20} height={20} /></div>
                <div className={styles.featureCard}><h6>Warranty</h6><p>{product.warrenty}</p><Image src={Icon3} alt="Warranty" width={20} height={20} /></div>
              </div>
            )}

            {/* <button className={styles.buyBtn} onClick={handleModal} type="button" disabled={isDisabledProduct}>{buttonText}</button> */}
            <button className={styles.buyBtn} onClick={handleModal} type="button" disabled={!product.inStock}>{!product.inStock ? "Out of Stock" : "Get a Quote"}</button>
          </Animated>
        </div>
      </div>

      <Modal isOpen={isModalOpen} heading= "Get a Quote" onClose={handleCloseModal} onSubmit={handleSubmit} loading={loading} id={formData.product_name}>
          <div className={styles.modalContainer}>
            <div className={styles.formInner}>
                    <form id="charging-form" method="post" onSubmit={handleSubmit}>
                        <div className={`flex flex-col gap-6`}>
                          <div className={`grid grid-cols-1 gap-6`}>
                              <div className={styles.formGroup}>
                                  <div className={styles.wrapper}>
                                      <input disabled type="text" className={styles.formControl} placeholder="Product Name*" name="product_name" value={formData.product_name} style={{ cursor: "not-allowed" }} />
                                  </div>
                              </div>
                            </div>
                            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6`}>
                              <div className={styles.formGroup}>
                                  <input type="text" className={styles.formControl} placeholder="Name*" name="name" autoComplete="off" value={formData.name} onChange={handleInputChange} />
                                  {error.name && ( <span className={styles.errorMessage}>{error.name}</span> )}
                              </div>
                              <div className={styles.formGroup}>
                                  <PhoneInput defaultCountry="ae" value={formData.phone} onChange={handlePhone} />
                                  {isDisplayPhoneError && error.phone && ( <span className={styles.errorMessage}> {error.phone} </span> )}
                              </div>
                            </div>
                            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6`}>
                              <div className={styles.formGroup}>
                                  <div className={styles.wrapper}>
                                      <input type="email" className={styles.formControl} placeholder="Email*" name="email" autoComplete="off" value={formData.email} onChange={handleInputChange} />
                                  </div>
                                  {error.email && ( <span className={styles.errorMessage}> {error.email} </span>)}
                              </div>
                              <div className={styles.formGroup}>
                                  <div className={styles.wrapper}>
                                      <input type="text" className={styles.addressInput} placeholder="Address*" name="address" autoComplete="off" value={formData.address} onChange={handleInputChange} />
                                  </div>
                                  {error.address && ( <span className={styles.errorMessage}> {error.address} </span> )}
                              </div>
                            </div>
                            {type === "chargers" && (
                              <div className={`grid grid-cols-1 md:grid-cols-2 gap-6`}>
                                  <div className={``}>
                                      Looking For
                                      <div className={`${styles.radioButtonContainer}`}>
                                          <div className={`${styles.formGroup} ${styles.checkboxInput}`}>
                                              <input type="radio" id="charger" name="looking_for" value="Charger" 
                                                checked={formData.looking_for === "Charger"} onChange={handleInputChange} />
                                              <label className={styles.checkBox} htmlFor="charger">
                                                  <span></span> Charger
                                              </label>
                                          </div>
                                          <div className={`${styles.formGroup} ${styles.checkboxInput}`}>
                                              <input type="radio" id="charger_&_installation" name="looking_for" value="Charger and installation" onChange={handleInputChange}
                                                  checked={formData.looking_for === "Charger and installation"} />
                                              <label className={styles.checkBox} htmlFor="charger_&_installation">
                                                  <span></span> Charger & Installation
                                              </label>
                                          </div>
                                      </div>
                                  </div>
                                  <div className={``}>
                                      To Be Used for
                                      <div className={`${styles.radioButtonContainer}`}>
                                          <div className={`${styles.formGroup} ${styles.checkboxInput}`}>
                                              <input type="radio" id="personal" name="to_be_used" value="personal" checked={formData.to_be_used === "personal"} onChange={handleInputChange} />
                                              <label className={styles.checkBox} htmlFor="personal">
                                                  <span></span> Personal
                                              </label>
                                          </div>
                                          <div className={`${styles.formGroup} ${styles.checkboxInput}`}>
                                              <input type="radio" id="business" name="to_be_used" value="business" onChange={handleInputChange} checked={formData.to_be_used === "business"} />
                                              <label className={styles.checkBox} htmlFor="business">
                                                  <span></span> Business
                                              </label>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                            )}
                        </div>
                    </form>
                </div>
          </div>
      </Modal>

    </article>
  );
}

export default MultipleImage;
