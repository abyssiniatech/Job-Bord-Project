import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  name: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
});

export default function JobForm() {
  return (
    <Formik
      initialValues={{ name: "", email: "" }}
      validationSchema={validationSchema}
      onSubmit={(values) => alert(JSON.stringify(values, null, 2))}
    >
      <Form className="space-y-4 p-4">
        <div>
          <Field
            name="name"
            placeholder="Your Name"
            className="border p-2 rounded w-full"
          />
          <ErrorMessage name="name" component="div" className="text-red-500" />
        </div>
        <div>
          <Field
            name="email"
            placeholder="Your Email"
            className="border p-2 rounded w-full"
          />
          <ErrorMessage name="email" component="div" className="text-red-500" />
        </div>
        <button type="submit" className="btn btn-success">
          Submit
        </button>
      </Form>
    </Formik>
  );
}
