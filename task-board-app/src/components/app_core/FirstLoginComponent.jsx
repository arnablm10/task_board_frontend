import * as yup from 'yup';
import { FormComponent } from '../FormComponent';
import { loginUser, updatePartialAccountInfo } from '../../redux/auth/AuthThunks';
import store from '../../redux/store';
import ROUTES from '../../constants/Routes';
import { useNavigate } from 'react-router-dom';

const schema = yup.object().shape({
  name: yup.string().required('Email is required'),
});

export const FirstLoginComponent = () => {
    const navigate = useNavigate();
  return (
    <FormComponent
    heading={"Enter Details"}
    schema={schema}
    fields={[
      ['name', 'text', 'Name'],
    ]}
    thunk={updatePartialAccountInfo}
    buttonText={"Update"}
    idDict={{accountId: store.getState().auth.id}}
    onSuccess={() => { navigate(ROUTES.DASHBOARD);}}
    />
   
);
}

