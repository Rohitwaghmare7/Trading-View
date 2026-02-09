import { MainLayout } from './components/Layout/MainLayout';
import { Header } from './components/Layout/Header';
import { Toolbar } from './components/Toolbar/Toolbar';
import { ChartContainer } from './components/Chart/ChartContainer';

function App() {
  return (
    <MainLayout
      header={<Header />}
      toolbar={<Toolbar />}
    >
      <ChartContainer />
    </MainLayout>
  );
}

export default App;
