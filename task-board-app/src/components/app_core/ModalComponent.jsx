import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  Flex,
} from '@chakra-ui/react';
import { useEffect } from 'react';

export const ModalComponent = ({isOpen, onOpen, onClose, modalTitle, modalBody}) => {
//   const { isOpen, onOpen, onClose } = useDisclosure();

// useEffect(() => {
//     console.log("Modal Comp ", isOpen);
// }, [isOpen])

  return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{modalTitle || "Modal Title"}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Flex>
            {modalBody || "Modal Body"}
            </Flex>
          </ModalBody>
          <ModalFooter>
            <Button onClick={onClose}>Close</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
  );
}
