import { useRef } from "react";

function UncontrolledPhoneForm() {
  const phoneRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const phone = phoneRef.current.value;

    if (phone === "") {
      alert("Phone number is required");
    } else if (phone.length !== 10) {
      alert("Phone number must be 10 digits");
    } else {
      alert("Phone number submitted: " + phone);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Uncontrolled Phone Form</h3>

      <input
        type="tel"
        ref={phoneRef}
        placeholder="Enter phone number"
      />
      <br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}

export default UncontrolledPhoneForm;
