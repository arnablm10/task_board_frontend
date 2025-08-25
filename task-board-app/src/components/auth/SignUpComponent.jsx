import * as yup from 'yup';
import { signupUser } from '../../redux/auth/AuthThunks';
import { FormComponent } from '../FormComponent';

const schema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
});

export const SignUpComponent = () => {

  return (
    <FormComponent
    heading={"Register"}
    schema={schema}
    fields={[
      ['email', 'text', 'Email'],
      ['password', 'password', 'Password'],
      ['confirmPassword', 'password', 'Confirm Password']
    ]}
    thunk={signupUser}
    buttonText={'Sign Up'}
    />
   
);
}

