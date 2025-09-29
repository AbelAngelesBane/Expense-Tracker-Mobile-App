
 const getErrorMessage = (err) => {
  if (err && err.errors && err.errors.length > 0) {
    // Clerk errors often have a 'longMessage' propertyq
    return err.errors[0].longMessage || err.errors[0].message || "An unknown error occurred.";
  } else if (err && err.message) {
    // General JavaScript errors might have a 'message' property
    return err.message;
  }
  return "An unexpected error occurred. Please try again.";
};

export default getErrorMessage