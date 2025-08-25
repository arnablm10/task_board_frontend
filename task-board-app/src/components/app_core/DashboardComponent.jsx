
import { Button, Heading, HStack, useDisclosure } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { Text, ChakraProvider } from '@chakra-ui/react';
import { TableComponent } from './TableComponent';
import { useEffect, useState } from 'react';
import { createProject, getAllProjects, joinProject } from '../../redux/app_core/AppCoreThunks';
import { ModalComponent } from './ModalComponent';
import { FormComponent } from '../FormComponent';
import * as yup from 'yup';

const schema1 = yup.object().shape({
    invite_code: yup.string().required('Code is required'),
});

const schema2 = yup.object().shape({
    name: yup.string().required('Name is required'),
    description: yup.string().required('Description is required'),
    deadline:  yup.date()
    .transform((value, originalValue) =>
      originalValue === '' ? undefined : value
    )
    .nullable()
    .notRequired(),
});
export const DashboardComponent = () => {
    const [name, email] = useSelector(state => [state.auth.name, state.auth.email])
    const [rows, setRows] = useState(null);
    const columnNames = ['Name', 'Description', 'Deadline', 'Invite Code'];
    const column_keys = ['name', 'description', 'deadline', 'invite_code'];
    const dispatch = useDispatch();
    useEffect(() => {
        const initializeProjects = async () => {
            try {
                
                const response = await dispatch(getAllProjects()).unwrap();
                console.log("Response ", response);
                setRows(response);
            } catch {
                console.log("ERRROR !!!");
            }
        }

        initializeProjects();
    }, []);

    const { isOpen: isOpen1, onOpen: onOpen1, onClose: onClose1 } = useDisclosure();
  const { isOpen: isOpen2, onOpen: onOpen2, onClose: onClose2 } = useDisclosure();


    // const projects = [
    //     { id: 1, name: 'Project Alpha' },
    //     { id: 2, name: 'Project Beta' },
    //     { id: 3, name: 'Project Gamma' },
    //     ];
    

  return (
    <>
    <HStack marginBottom={4}>
    <Heading>Projects</Heading>
    <Button onClick={onOpen1}>Join Project</Button>
    <Button onClick={onOpen2}>Create Project</Button>
    </HStack>
    
    {rows && (
    <ChakraProvider>
      <TableComponent columnKeys={column_keys} columnNames={columnNames} rows={rows} onView={() => {}} />
    </ChakraProvider>
    )}

    <ModalComponent
    onClose={onClose1}
    isOpen={isOpen1}
    modalTitle={"Enter Invite Code"}
    modalBody={<FormComponent
        schema={schema1}
        fields={[
            ["invite_code", "text", "Invite Code"]
        ]}
        buttonText={"Join Project"}
        thunk={joinProject}
        // onSuccess={onClose}
        />}
    />

    <ModalComponent
    onClose={onClose2}
    isOpen={isOpen2}
    modalTitle={"Create Project"}
    modalBody={<FormComponent
        schema={schema2}
        fields={[
            ["name", "text", "Name"],
            ["description", "text", "Description"],
            ["deadline", "date", "Deadline"]
        ]}
        buttonText={"Submit"}
        thunk={createProject}
        // onSuccess={onClose}
        />}
    />

    </>
   
);
}

