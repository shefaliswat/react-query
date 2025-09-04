import {
  createBrowserRouter,
  Link,
  Outlet,
  RouterProvider,
} from "react-router-dom";
import { ClassComponentA } from "./ClassComponentA";
import { Todos } from "./Todos";
import { FormValidationUsingHTML } from "./FormValidationUsingHTML";
import { FormValidationReact } from "./FormValidationReact";

export const MainPage = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div>
          <h1>Main Page</h1>
          <Link to="/todos">Go to Todos</Link> |{" "}
          <Link to="/form-validation-html">Go to HTML Form Validation</Link> |{" "}
          <Link to="/form-validation-react">Go to React Form Validation</Link> |{" "}
          <Link to="/class">Go to Class Component A</Link>
          <Outlet />
        </div>
      ),
      children: [
        {
          path: "/",
          element: <Todos />,
        },
      ],
    },
    {
      path: "/form-validation-html",
      element: <FormValidationUsingHTML />,
    },
    {
      path: "/form-validation-react",
      element: <FormValidationReact />,
    },
    {
      path: "/class",
      element: <ClassComponentA />,
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
};
