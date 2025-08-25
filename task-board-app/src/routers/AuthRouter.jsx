import { LogInComponent } from '../components/auth/LogInComponent';
import { SignUpComponent } from '../components/auth/SignUpComponent';
import ROUTES from '../constants/Routes';
// import { RegistrationComponent } from '../features/auth/components/RegistrationComponent';
// import { LogInComponent } from "../features/auth/components/LogInComponent";
// import { ForgotPasswordComponent } from "../features/auth/components/ForgotPasswordComponent";
import { TestComponent } from "../TestComponent";

const AuthRouter = [
  {
    route: ROUTES.ROOT_SCREEN,
    element: <TestComponent />
  },
  {
    route: ROUTES.SIGNUP,
    element: <SignUpComponent />
  },
  {
    route: ROUTES.LOGIN,
    element: <LogInComponent />
  },
// {
//   route: ROUTES.SIGNUP,
//   element: <RegistrationComponent />
// },
// {
//   route: ROUTES.LOGIN,
//   element: <LogInComponent />
// },
// {
//   route: ROUTES.FORGOT_PASSWORD,
//   element: <ForgotPasswordComponent />
// }
];

export default AuthRouter;
