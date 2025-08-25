import { Table, Thead, Tbody, Tr, Th, Td, Button } from '@chakra-ui/react';
import { useEffect } from 'react';

export const TableComponent = ({ columnKeys, columnNames, rows = [], onView }) => {
    useEffect(() => {
        console.log("Data", rows);
    }, [rows])
  return (
    <Table variant="simple" width={"80%"}>
  <Thead>
    <Tr>
        <Th border="2px" borderColor="gray.300">#</Th>
        {columnNames.map((col, index) => (
            <Th border="2px" borderColor="gray.300">{col}</Th>
        ))}
      {/* <Th border="2px" borderColor="gray.300">Project Name</Th> */}
      <Th border="2px" borderColor="gray.300">Action</Th>
    </Tr>
  </Thead>
  <Tbody>


    {rows.map((row, index) => (
      <Tr key={row.id}>
        <Td border="1px" borderColor="gray.250">{index + 1}</Td>
        {columnKeys.map((key, index) => (
            <Td border="1px" borderColor="gray.250">{row[key]}</Td> 
        ))}
        <Td border="1px" borderColor="gray.250">
          <Button size="sm" colorScheme="blue" onClick={() => onView(row)} width={"80%"}>
            View
          </Button>
        </Td>
      </Tr>
    ))}
  </Tbody>
</Table>

  );
};

