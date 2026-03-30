import { useState } from "react";
import "./App.css";
import headerAlpaca from "./assets/Alpaca.png";
import thankYouAlpaca from "./assets/images.jpg";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    streetAddress: "",
    stateProvince: "",
    country: "",
    favoriteColors: [],
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const alpacaColorOptions = [
    "White",
    "Cream",
    "Brown",
    "Black",
    "Gray",
    "Golden",
  ];

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  function handleCheckboxChange(event) {
    const { value, checked } = event.target;

    setFormData((prevData) => {
      let updatedColors;

      if (checked) {
        updatedColors = [...prevData.favoriteColors, value];
      } else {
        updatedColors = prevData.favoriteColors.filter((color) => color !== value);
      }

      return {
        ...prevData,
        favoriteColors: updatedColors,
      };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  if (isSubmitted) {
    return (
      <div className="thank-you-page">
        <div className="thank-you-card">
          <h1 className="thank-you-heading">
            Thank you for submitting your registration!
          </h1>
          <img
            src={thankYouAlpaca}
            alt="Alpaca thank you"
            className="thank-you-image"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="page-header">
        <img
          src={headerAlpaca}
          alt="Alpaca fan club header"
          className="header-image"
        />
      </header>

      <main className="content-wrapper">
        <form className="alpaca-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="streetAddress">Street Address</label>
            <input
              id="streetAddress"
              name="streetAddress"
              type="text"
              value={formData.streetAddress}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="stateProvince">State/Province</label>
            <select
              id="stateProvince"
              name="stateProvince"
              value={formData.stateProvince}
              onChange={handleChange}
            >
              <option value="">Select one</option>
              <option value="North Carolina">North Carolina</option>
              <option value="South Carolina">South Carolina</option>
              <option value="Georgia">Georgia</option>
              <option value="Tennessee">Tennessee</option>
              <option value="Virginia">Virginia</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="country">Country</label>
            <input
              id="country"
              name="country"
              type="text"
              value={formData.country}
              onChange={handleChange}
            />
          </div>

          <fieldset className="form-group checkbox-group">
            <legend>Favorite Alpaca Colors</legend>

            {alpacaColorOptions.map((color) => (
              <label key={color} className="checkbox-label">
                <input
                  type="checkbox"
                  value={color}
                  checked={formData.favoriteColors.includes(color)}
                  onChange={handleCheckboxChange}
                />
                {color}
              </label>
            ))}
          </fieldset>

          <button type="submit" className="submit-button">
            Submit Registration
          </button>
        </form>

        <div className="output-box">
          <h2>Registration Preview</h2>
          <p>
            <strong>First Name:</strong> {formData.firstName || " "}
          </p>
          <p>
            <strong>Last Name:</strong> {formData.lastName || " "}
          </p>
          <p>
            <strong>Street Address:</strong> {formData.streetAddress || " "}
          </p>
          <p>
            <strong>State/Province:</strong> {formData.stateProvince || " "}
          </p>
          <p>
            <strong>Country:</strong> {formData.country || " "}
          </p>
          <p>
            <strong>Favorite Alpaca Colors:</strong>{" "}
            {formData.favoriteColors.length > 0
              ? formData.favoriteColors.join(", ")
              : "None selected"}
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;