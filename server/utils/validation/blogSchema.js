const yup = require("yup");

const blogSchema = yup.object({
  title: yup
    .string()
    .min(1, "Title should be at least 1 characters")
    .max(120, "Title should be at most 120 characters")
    .required("Title is required"),
  desc: yup
    .string("Invalid Description")
    .min(20, "Description should be at least 20 characters")
    .max(300, "Description should be at most 300 characters")
    .required("Description is not provided"),
  img: yup
    .string()
    .trim()
    .transform(value => (value === "" ? undefined : value))
    .url("Invalid Url")
    .max(500, "Image url too long"),
  body: yup.string().required("Blog body cannot be empty"),
  tags: yup.array().of(yup.string()).max(5, "Maximum 5 tags allowed"),
});

module.exports = blogSchema;
