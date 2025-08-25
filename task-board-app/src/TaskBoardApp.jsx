import { BrowserRouter } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
// import theme from "./constants/Theme.jsx";
import MainRouter from './routers/MainRouter.jsx';
// import '@fontsource/bai-jamjuree';
// import '@fontsource/pt-sans';
// import '@fontsource/open-sans';

function TaskBoardApp() {

  return (
    <BrowserRouter>
      <ChakraProvider>
        <MainRouter />
      </ChakraProvider>
    </BrowserRouter>
  )
}

export default TaskBoardApp;
