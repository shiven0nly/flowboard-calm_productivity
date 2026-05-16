export const registerSchema = {
  // Add validation logic here if using a library like Joi
  validate: (data) => {
    if (!data.email || !data.password || !data.name) {
      return { error: { details: [{ message: 'All fields are required' }] } };
    }
    return { value: data };
  }
};
