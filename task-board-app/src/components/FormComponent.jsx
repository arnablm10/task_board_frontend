import React, { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { Button, FormLabel, Heading, useBoolean } from '@chakra-ui/react';
import { useState } from 'react';
import { isThunkLoading } from '../utils/thunkUtils';



export const FormComponent = ({
    heading,
    schema,
    fields, // is a list of list [name, type]
    thunk,
    idDict = null,
    buttonText,
    onSuccess = () => {}
}) => {

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
    control
  } = useForm({
    resolver: yupResolver(schema),
  });

  const dispatch = useDispatch();
  const [msg, setMsg] = useState(null);
  const [isError, ieState] = useBoolean(false);

  const allVal = useWatch({ control });

  useEffect(() => {
    if ((isError && msg) || (msg && allVal[fields[0][0]])) {
      setMsg(null);
    }
  }, [allVal])

  const handleSignUp = async (formData) => {
    try {
      let response = null;
      if (!idDict) {
        response = await dispatch(thunk(formData)).unwrap();
      } else {
        response = await dispatch(thunk({
          payload: formData,
          ...idDict
        }))
      }
      onSuccess();
      console.log("Success ", response.detail);
      ieState.off();
      setMsg(response.detail);
      reset();
    } catch (err) {
        ieState.on();
        setMsg(err.detail || 'ERRRRRRRRRRRRRRRRRR!!!!')

    }
  }

  const [showPassword, spState] = useBoolean(false);
  const [showConfirmPassword, scpState] = useBoolean(false);
  const isSubmitting = useSelector(state => isThunkLoading(thunk, state.auth.loading || []));


  const getTextFieldComponent = (key, name) => (
    <div style={styles.inputGroup}>
    <FormLabel>{name}</FormLabel>
    <input type={'text'} {...register(key)} style={styles.input} />
    {errors[key] && <p style={styles.error}>{errors[key].message}</p>}
    </div>
)

  const getDateFieldComponent = (key, name) => (
    <div style={styles.inputGroup}>
    <FormLabel>{name}</FormLabel>
    <input type={'date'} {...register(key)} style={styles.input} />
    {errors[key] && <p style={styles.error}>{errors[key].message}</p>}
    </div>
)


  const getPasswordFieldComponent = (key, name) => {
    const [show, showState] = key === 'password'
            ? [showPassword, spState]
            : [showConfirmPassword, scpState];

    return (
        <div style={{ ...styles.inputGroup, position: 'relative' }}>
        <FormLabel>{name}</FormLabel>
          <input
            type={showPassword ? 'text' : 'password'}
            {...register(key)}
            style={styles.input}
          />
          <button
            type="button"
            onClick={() => showState.toggle()}
            style={{
              position: 'absolute',
              right: '10px',
              top: '35px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              padding: 0,
              color: '#666',
              userSelect: 'none',
            }}
            aria-label={show ? 'Hide password' : 'Show password'}
          >
            {show ? '🙈' : '👁️'}
          </button>
          {errors[key] && <p style={styles.error}>{errors[key].message}</p>}
        </div>
    )
    
  }
    



const getFieldMap = {
    text: getTextFieldComponent,
    password: getPasswordFieldComponent,
    date: getDateFieldComponent
}


  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit(handleSignUp)} style={styles.formBox} noValidate autoComplete='off'>
        <Heading style={styles.heading}>{heading}</Heading>

        
            {fields.map((item, index) => (
                getFieldMap[item[1]](item[0], item[2]) 
            ))}

        
          

        {msg && <p style={isError ? styles.error : styles.success}>{msg}</p>}

        <Button type="submit" style={styles.button} isLoading={isSubmitting} _hover={{opacity: 0.8}}>{buttonText || "Submit"}</Button>
      </form>
    </div>
   
);
}


// ✅ Simple CSS-in-JS styles
const styles = {
  container: {
    display: 'flex',
    padding: '16px',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f0f2f5',
  },
  formBox: {
    width: '350px',
    padding: '30px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    backgroundColor: '#fff',
    boxShadow: '0 0 15px rgba(0,0,0,0.1)',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  inputGroup: {
    marginBottom: '15px',
  },
  input: {
    width: '100%',
    padding: '10px',
    marginTop: '5px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '14px',
  },
  error: {
    color: 'red',
    fontSize: '12px',
    marginTop: '5px',
  },
  success: {
    color: 'green',
    fontSize: '13px',
    marginTop: '5px',
    textAlign: 'center',
  },
  button: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
  },
};

