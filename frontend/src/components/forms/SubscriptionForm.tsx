import React from 'react';

const SubscriptionForm = () => {
  return (
    <form>
      {/* Formik with email validation */}
      <input type="email" placeholder="Enter your email" />
      <button type="submit">Subscribe</button>
    </form>
  );
};

export default SubscriptionForm;
