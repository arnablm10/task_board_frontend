import * as yup from 'yup';
import { FormComponent } from '../FormComponent';
import { loginUser } from '../../redux/auth/AuthThunks';

const schema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export const LogInComponent = () => {

  return (
    <FormComponent
    heading={"Log In"}
    schema={schema}
    fields={[
      ['email', 'text', 'Email'],
      ['password', 'password', 'Password'],
    ]}
    thunk={loginUser}
    buttonText={"Log In"}
    />
   
);
}

